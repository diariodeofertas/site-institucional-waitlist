/* pnpm testar:api — testa a API da lista de espera contra um Postgres de
   verdade em memória (PGlite falando o protocolo do Postgres, pela mesma
   biblioteca postgres.js da produção): migração, inscrição, respostas do
   quiz, repetido, limpeza de fórmula, validação, limite por IP, CSV com
   senha e as regras do banco. Não precisa de nada rodando. */
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { conectar, migrar } from "../api/src/banco.js";
import { criarApp } from "../api/src/app.js";
import { RESPOSTAS } from "../api/src/validar.js";
import { CARGOS, DIVULGACAO, LOJAS, SEGMENTOS } from "../src/conteudo/lista-espera.js";

const PORTA = 54329;
const db = await PGlite.create();
const servidor = new PGLiteSocketServer({ db, port: PORTA, host: "127.0.0.1" });
await servidor.start();
const sql = conectar(`postgres://postgres:postgres@127.0.0.1:${PORTA}/postgres`, 1);

let falhas = 0;
async function caso(nome: string, fn: () => Promise<void>) {
  try {
    await fn();
    console.log("ok  ", nome);
  } catch (e) {
    falhas++;
    console.log("FALHOU", nome, "\n     ", e instanceof Error ? e.message : e);
  }
}
function esperar(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

await caso("migração roda e é idempotente", async () => {
  await migrar(sql);
  const arquivos = await migrar(sql);
  esperar(arquivos.join() === "001_lista_espera.sql,002_divulgacao_google_outros.sql,003_segmentos_novos.sql", `migrações: ${arquivos}`);
});

await caso("as opções do quiz (site) são as que a API aceita", async () => {
  const ids = (opcoes: readonly { id: string }[]) => opcoes.map((o) => o.id).join();
  for (const [nome, site, api] of [
    ["segmento", SEGMENTOS, RESPOSTAS.segmento],
    ["lojas", LOJAS, RESPOSTAS.lojas],
    ["divulgacao", DIVULGACAO, RESPOSTAS.divulgacao],
    ["cargo", CARGOS, RESPOSTAS.cargo],
  ] as const) {
    esperar(ids(site) === api.join(), `${nome}: site ${ids(site)} · API ${api.join()}`);
  }
});

const app = criarApp(sql, { admin: { usuario: "admin", senha: "segredo" }, limitePorIp: 50 });
const inscrever = (corpo: unknown, ip = "200.1.1.1") =>
  app.request("/api/lista-espera", { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: typeof corpo === "string" ? corpo : JSON.stringify(corpo) });
const linhas = async (email: string) => sql`select * from lista_espera where email = ${email}`;

/** uma inscrição completa e válida; cada caso troca o que quer testar */
const base = { segmento: "supermercado", rede: "Supermercado Bom Preço", lojas: "2-5", cidade: "Uberlândia", nome: "Carlos Menezes", cargo: "dono", whatsapp: "(34) 99876-5432" };

await caso("os segmentos novos (açougue, hortifrúti, bebidas, congelados) entram", async () => {
  for (const segmento of ["acougue", "hortifruti", "bebidas", "congelados"]) {
    const email = `${segmento}@exemplo.com`;
    const r = await inscrever({ ...base, segmento, email });
    esperar(r.status === 204, `${segmento}: status ${r.status}`);
    const [l] = await linhas(email);
    esperar(l?.segmento === segmento, `${segmento}: ${JSON.stringify(l)}`);
  }
});

await caso("GET /api/saude responde 200", async () => {
  const r = await app.request("/api/saude");
  esperar(r.status === 200, `status ${r.status}`);
});

await caso("loja válida: 204 e linha gravada, com e-mail em minúsculas e UTM", async () => {
  const r = await inscrever({ ...base, email: "Carlos@BomPreco.com.br", divulgacao: ["whatsapp", "encarte", "whatsapp"], utm_source: "instagram", utm_campaign: "lancamento" });
  esperar(r.status === 204, `status ${r.status}`);
  const [l] = await linhas("carlos@bompreco.com.br");
  esperar(!!l && l.rede === "Supermercado Bom Preço" && l.segmento === "supermercado" && l.lojas === "2-5" && l.cidade === "Uberlândia", JSON.stringify(l));
  esperar(l.cargo === "dono" && l.whatsapp === "(34) 99876-5432" && l.utm_source === "instagram" && l.utm_campaign === "lancamento", JSON.stringify(l));
  /* sem repetir, na ordem das opções */
  esperar(JSON.stringify(l.divulgacao) === '["encarte","whatsapp"]', `divulgacao ${JSON.stringify(l.divulgacao)}`);
});

await caso("divulgação: google e outros entram, na ordem das opções", async () => {
  const r = await inscrever({ ...base, email: "google@exemplo.com", divulgacao: ["nao-divulga", "outros", "google", "encarte", "whatsapp", "redes-sociais", "radio-tv", "site-app"] });
  esperar(r.status === 204, `status ${r.status}`);
  const [l] = await linhas("google@exemplo.com");
  esperar(JSON.stringify(l?.divulgacao) === '["encarte","whatsapp","redes-sociais","google","radio-tv","site-app","outros","nao-divulga"]', `divulgacao ${JSON.stringify(l?.divulgacao)}`);
});

await caso("só o obrigatório: lojas, cargo e divulgação ficam vazios", async () => {
  const r = await inscrever({ segmento: "farmacia", rede: "Drogaria Vida", cidade: "Uberaba", nome: "Marina Toledo", email: "marina@drogariavida.com.br", whatsapp: "34 3255-4040" });
  esperar(r.status === 204, `status ${r.status}`);
  const [l] = await linhas("marina@drogariavida.com.br");
  esperar(l?.segmento === "farmacia" && l.lojas === null && l.cargo === null && l.divulgacao === null, JSON.stringify(l));
});

await caso("repetido (outra caixa e espaços): mesma resposta 204 e continua 1 linha", async () => {
  const r = await inscrever({ ...base, rede: "Outra Rede", email: "  CARLOS@bompreco.com.br " });
  esperar(r.status === 204, `status ${r.status}`);
  const ls = await linhas("carlos@bompreco.com.br");
  esperar(ls.length === 1 && ls[0].rede === "Supermercado Bom Preço", `${ls.length} linha(s), rede ${ls[0]?.rede}`);
});

await caso("= + - @ no começo são tirados antes de gravar", async () => {
  const r = await inscrever({ ...base, rede: '=HYPERLINK("x") Mercado', nome: "+Ana Teste", cidade: "-Araguari", email: "ana@exemplo.com", utm_source: "@ig" });
  esperar(r.status === 204, `status ${r.status}`);
  const [l] = await linhas("ana@exemplo.com");
  esperar(l?.rede === 'HYPERLINK("x") Mercado' && l.nome === "Ana Teste" && l.cidade === "Araguari" && l.utm_source === "ig", JSON.stringify(l));
});

for (const [nome, corpo, esperado] of [
  ["sem segmento", { ...base, segmento: undefined, email: "t1@exemplo.com" }, 400],
  ["segmento fora da lista", { ...base, segmento: "padaria", email: "t2@exemplo.com" }, 400],
  ["sem o nome da rede", { ...base, rede: " ", email: "t3@exemplo.com" }, 400],
  ["sem cidade", { ...base, cidade: "", email: "t4@exemplo.com" }, 400],
  ["e-mail inválido", { ...base, email: "sem-arroba.com" }, 400],
  ["e-mail começando com fórmula", { ...base, email: "=cmd@exemplo.com" }, 400],
  ["nome só de símbolos", { ...base, nome: "===", email: "t5@exemplo.com" }, 400],
  ["sem WhatsApp", { ...base, whatsapp: undefined, email: "t6@exemplo.com" }, 400],
  ["WhatsApp curto", { ...base, whatsapp: "3498", email: "t7@exemplo.com" }, 400],
  ["lojas fora da lista", { ...base, lojas: "999", email: "t8@exemplo.com" }, 400],
  ["cargo fora da lista", { ...base, cargo: "hacker", email: "t9@exemplo.com" }, 400],
  ["divulgação desconhecida", { ...base, divulgacao: ["whatsapp", "outdoor"], email: "t10@exemplo.com" }, 400],
  ["divulgação que não é lista", { ...base, divulgacao: "whatsapp", email: "t11@exemplo.com" }, 400],
  ["corpo que não é JSON", "isto não é json", 400],
  ["corpo maior que 8 KB", { ...base, nome: "x".repeat(9000), email: "t12@exemplo.com" }, 413],
] as const) {
  await caso(`recusa: ${nome} (${esperado})`, async () => {
    const r = await inscrever(corpo);
    esperar(r.status === esperado, `status ${r.status}`);
  });
}

await caso("limite por IP: a 6ª inscrição em 10 min volta 429", async () => {
  const apertado = criarApp(sql, { limitePorIp: 5 });
  const status: number[] = [];
  for (let i = 0; i < 6; i++) {
    const r = await apertado.request("/api/lista-espera", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.9, 177.10.10.10" },
      body: JSON.stringify({ ...base, email: `robo${i}@exemplo.com` }),
    });
    status.push(r.status);
  }
  esperar(status.join() === "204,204,204,204,204,429", status.join());
});

await caso("CSV sem senha: 401 pedindo login", async () => {
  const r = await app.request("/api/lista-espera.csv");
  esperar(r.status === 401 && (r.headers.get("www-authenticate") ?? "").startsWith("Basic"), `status ${r.status}`);
});

await caso("CSV com senha: separado por ;, com BOM, sem fórmula", async () => {
  const r = await app.request("/api/lista-espera.csv", { headers: { authorization: `Basic ${btoa("admin:segredo")}` } });
  esperar(r.status === 200 && (r.headers.get("content-type") ?? "").includes("text/csv"), `status ${r.status}`);
  /* o BOM está nos bytes (o .text() do fetch o remove ao decodificar) */
  const bytes = new Uint8Array(await r.arrayBuffer());
  esperar(bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf, "sem BOM");
  const texto = new TextDecoder().decode(bytes);
  esperar(texto.startsWith("criado_em;rede;segmento;lojas;cidade;divulgacao;nome;cargo;email;whatsapp;utm_source;utm_medium;utm_campaign"), texto.slice(0, 140));
  const corpo = texto.split("\r\n").slice(1).filter(Boolean);
  /* 4 inscrições dos casos acima + 4 dos segmentos novos + 5 do limite por IP */
  esperar(corpo.length === 13, `${corpo.length} linhas`);
  esperar(corpo.every((l) => l.split(";").every((cel) => !/^[=+\-@]/.test(cel))), "célula começando com fórmula");
  const carlos = corpo.find((l) => l.includes("carlos@bompreco.com.br")) ?? "";
  esperar(carlos.includes(";Supermercado Bom Preço;supermercado;2-5;Uberlândia;encarte, whatsapp;Carlos Menezes;dono;"), carlos);
});

await caso("CSV desligado sem ADMIN_SENHA: 404", async () => {
  const r = await criarApp(sql, { limitePorIp: 5 }).request("/api/lista-espera.csv");
  esperar(r.status === 404, `status ${r.status}`);
});

await caso("rota desconhecida em /api: 404 em JSON", async () => {
  const r = await app.request("/api/nada");
  esperar(r.status === 404 && (await r.json()).erro === "Rota não encontrada.", `status ${r.status}`);
});

const direto = (campos: Record<string, unknown>) =>
  sql`insert into lista_espera ${sql({ rede: "Rede Teste", segmento: "supermercado", cidade: "Uberlândia", nome: "Teste", email: "direto@exemplo.com", whatsapp: "(34) 99999-0000", ...campos } as never)}`.then(
    () => null,
    (e: { code?: string }) => e.code ?? "erro",
  );

await caso("o banco recusa fórmula e e-mail com maiúscula mesmo gravando direto", async () => {
  for (const campos of [{ rede: "=1+1" }, { nome: "@cmd" }, { cidade: "+Uberaba" }, { email: "Maiuscula@exemplo.com" }]) {
    const erro = await direto(campos);
    esperar(erro === "23514", `${JSON.stringify(campos)}: ${erro}`);
  }
});

await caso("o banco recusa resposta do quiz fora da lista e campo obrigatório vazio mesmo gravando direto", async () => {
  for (const [campos, codigo] of [
    [{ segmento: "padaria" }, "23514"],
    [{ lojas: "999" }, "23514"],
    [{ cargo: "hacker" }, "23514"],
    [{ divulgacao: sql.array(["whatsapp", "outdoor"]) }, "23514"],
    [{ divulgacao: sql.array([]) }, "23514"],
    [{ whatsapp: null }, "23502"],
    [{ cidade: null }, "23502"],
  ] as const) {
    const erro = await direto(campos);
    esperar(erro === codigo, `${JSON.stringify(Object.keys(campos))}: ${erro}`);
  }
});

await sql.end();
await servidor.stop();
await db.close();
console.log(falhas ? `\n${falhas} falha(s)` : "\ntudo certo");
process.exit(falhas ? 1 : 0);
