/* Teste de ponta a ponta do quiz do pré-cadastro, no navegador.
   node scripts/e2e-lista.mjs [url] [pasta-das-capturas]
   ex.: node scripts/e2e-lista.mjs http://localhost:5212/ .shots/e2e        (modo demonstração: confere o localStorage)
        ADMIN_SENHA=… node scripts/e2e-lista.mjs http://localhost:8788/     (com a API: confere no Postgres, pelo CSV)
   Com a API, o site precisa ter VITE_LISTA_ESPERA_API=/api (o pnpm build já usa; no dev, .env.local). */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const [URL = "http://localhost:5212/", pasta = ".shots/e2e"] = process.argv.slice(2);
const site = new globalThis.URL(URL);
const endereco = (caminho) => new globalThis.URL(caminho, site).href;
mkdirSync(pasta, { recursive: true });
const sufixo = Date.now().toString(36);
const emailLoja = `carlos.${sufixo}@bompreco.com.br`;
const emailFarmacia = `marina.${sufixo}@drogariavida.com.br`;
const emailFormula = `ana.${sufixo}@exemplo.com`;
const emailRobo = `robo.${sufixo}@spam.com`;
const emailUtm = `bruno.${sufixo}@exemplo.com`;
const CHAVE = "diario-ofertas-lojista-lista-espera";

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const erros = [];
const vigiar = (p) => {
  p.on("pageerror", (e) => erros.push(e.message));
  p.on("console", (m) => m.type() === "error" && erros.push(m.text()));
};
vigiar(page);

let falhas = 0;
const falhar = (msg) => {
  falhas++;
  console.log("FALHOU", msg);
};
const passo = async (nome, fn) => {
  try {
    await fn();
    console.log("ok  ", nome);
  } catch (e) {
    falhar(`${nome}\n      ${e.message.split("\n")[0]}`);
  }
};
const esperar = (cond, msg) => {
  if (!cond) throw new Error(msg);
};

const quiz = page.locator('[role="dialog"][aria-label="Pré-cadastro"]');
const titulo = quiz.locator("#quiz-titulo");
const naPergunta = (texto) => titulo.filter({ hasText: texto }).waitFor({ timeout: 4000 });
const botao = (nome) => quiz.getByRole("button", { name: nome, exact: true }).click();
const campo = (id) => quiz.locator(`#quiz-${id}`);
const caminho = () => page.evaluate(() => window.location.pathname);
const focado = () => page.evaluate(() => document.activeElement?.id || document.activeElement?.textContent?.trim().slice(0, 40));
/** captura depois da troca de tela (a pergunta entra com uma animação curta) */
const foto = async (nome) => {
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${pasta}/${nome}` });
};
const local = () => page.evaluate((chave) => JSON.parse(localStorage.getItem(chave) ?? "[]"), CHAVE);

/** o quiz inteiro, a partir da pergunta do segmento */
async function loja({ segmento = "Supermercado", rede, lojas = "Uma loja", cidade, nome, cargo = "Sou dono", email, whatsapp = "34998765432" }) {
  await naPergunta("qual é o segmento da sua loja");
  await quiz.getByRole("radio", { name: new RegExp(segmento) }).click();
  await naPergunta("Qual é o nome da rede ou da loja");
  await campo("rede").fill(rede);
  await page.keyboard.press("Enter");
  await naPergunta("Quantas lojas");
  await quiz.getByRole("radio", { name: new RegExp(lojas) }).click();
  await naPergunta("Em que cidade");
  await campo("cidade").fill(cidade);
  /* o nome inteiro: o Enter escolhe a cidade da lista e já segue */
  await quiz.getByRole("option").first().waitFor({ timeout: 4000 });
  await page.keyboard.press("Enter");
  await naPergunta("Como você divulga as ofertas hoje");
  await quiz.getByRole("checkbox", { name: /Ainda não divulgo/ }).click();
  await botao("Continuar");
  await naPergunta("E qual é o seu nome");
  await campo("nome").fill(nome);
  await page.keyboard.press("Enter");
  await naPergunta("qual é a sua função na loja");
  await quiz.getByRole("radio", { name: new RegExp(cargo) }).click();
  await naPergunta("Qual é o seu e-mail");
  await campo("email").fill(email);
  await page.keyboard.press("Enter");
  await naPergunta("E qual é o WhatsApp para a nossa equipe falar com você");
  await campo("whatsapp").fill(whatsapp);
  await botao("Concluir pré-cadastro");
}

await page.goto(URL, { waitUntil: "networkidle" });
await page.evaluate((chave) => localStorage.removeItem(chave), CHAVE);

await passo("botão do cabeçalho abre o quiz em /pre-cadastro, nas boas-vindas", async () => {
  await page.getByRole("banner").getByRole("button", { name: "Fazer pré-cadastro" }).click();
  await quiz.getByRole("button", { name: "Começar" }).waitFor({ timeout: 3000 });
  esperar((await caminho()) === "/pre-cadastro", `endereço ${await caminho()}`);
  esperar((await focado()) === "Começar", `foco em ${await focado()}`);
  esperar((await page.title()).startsWith("Pré-cadastro"), `título ${await page.title()}`);
  await foto("1-boas-vindas.png");
});

await passo("Enter começa; a letra A escolhe Supermercado e avança sozinha", async () => {
  await page.keyboard.press("Enter");
  await naPergunta("qual é o segmento da sua loja");
  await foto("2-segmento.png");
  await page.keyboard.press("a");
  await naPergunta("Qual é o nome da rede ou da loja");
  esperar((await focado()) === "quiz-rede", `foco em ${await focado()}`);
});

await passo("Esc fecha o quiz, devolve o foco e o endereço; abrir de novo continua de onde parou", async () => {
  await page.keyboard.press("Escape");
  await quiz.waitFor({ state: "detached", timeout: 3000 });
  esperar((await caminho()) === "/", `endereço ${await caminho()}`);
  esperar((await focado()) === "Fazer pré-cadastro", `foco em ${await focado()}`);
  await page.getByRole("banner").getByRole("button", { name: "Fazer pré-cadastro" }).click();
  await naPergunta("Qual é o nome da rede ou da loja");
});

await passo("nome da rede vazio é recusado; o título seguinte usa o nome", async () => {
  await page.keyboard.press("Enter");
  await quiz.getByText("Informe o nome da rede ou da loja").waitFor({ timeout: 2000 });
  await campo("rede").fill("Supermercado Bom Preço");
  await page.keyboard.press("Enter");
  await naPergunta("Quantas lojas a Supermercado Bom Preço tem?");
  await foto("3-lojas.png");
});

await passo("escolhas: letra avança; Voltar mostra a resposta marcada", async () => {
  await page.keyboard.press("b");
  await naPergunta("Em que cidade fica a maioria das lojas");
  await botao("Voltar");
  await naPergunta("Quantas lojas");
  esperar((await quiz.getByRole("radio", { name: /De 2 a 5 lojas/ }).getAttribute("aria-checked")) === "true", "resposta perdida ao voltar");
  await botao("Continuar");
  await naPergunta("Em que cidade fica a maioria das lojas");
});

await passo("cidade: vazia é recusada; digitar filtra as cidades e o Enter completa o nome", async () => {
  const opcoes = quiz.getByRole("option");
  await page.keyboard.press("Enter");
  await quiz.getByText("Informe a cidade").waitFor({ timeout: 2000 });
  esperar((await quiz.getByRole("button", { name: "Uberaba", exact: true }).count()) === 0, "os botões de cidade continuam na tela");
  esperar((await quiz.getByText("abrem primeiro").count()) === 0, "a frase das cidades que abrem primeiro continua na tela");
  /* cidade que não existe não passa */
  await campo("cidade").fill("Cidadezinha Inventada");
  await page.keyboard.press("Enter");
  await quiz.getByText("Cidade não encontrada").waitFor({ timeout: 2000 });
  await naPergunta("Em que cidade fica a maioria das lojas");
  await campo("cidade").fill("");
  await campo("cidade").pressSequentially("uberl");
  await opcoes.first().waitFor({ timeout: 4000 });
  const nomes = await opcoes.allTextContents();
  esperar(nomes[0] === "UberlândiaMG", `sugestões: ${nomes}`);
  await foto("4-cidade.png");
  /* texto pela metade: o Enter completa e fica na pergunta */
  await page.keyboard.press("Enter");
  esperar((await campo("cidade").inputValue()) === "Uberlândia - MG", `campo: ${await campo("cidade").inputValue()}`);
  esperar((await opcoes.count()) === 0, "a lista continuou aberta");
  esperar((await focado()) === "quiz-cidade", `foco em ${await focado()}`);
  await naPergunta("Em que cidade fica a maioria das lojas");
});

await passo("cidade: sem acento também acha, o Esc fecha só a lista e o clique escolhe", async () => {
  const opcoes = quiz.getByRole("option");
  await campo("cidade").fill("sao joao del");
  await opcoes.first().waitFor({ timeout: 4000 });
  esperar((await opcoes.first().textContent()) === "São João del ReiMG", `sugestão: ${await opcoes.first().textContent()}`);
  await page.keyboard.press("Escape");
  esperar((await opcoes.count()) === 0, "o Esc não fechou a lista");
  esperar((await quiz.count()) === 1, "o Esc fechou o quiz inteiro");
  await campo("cidade").fill("uber");
  await opcoes.first().waitFor({ timeout: 4000 });
  await opcoes.filter({ hasText: "Uberlândia" }).click();
  esperar((await campo("cidade").inputValue()) === "Uberlândia - MG", `campo: ${await campo("cidade").inputValue()}`);
  esperar((await focado()) === "quiz-cidade", `foco em ${await focado()}`);
  await page.keyboard.press("Enter");
  await naPergunta("Como você divulga as ofertas hoje");
});

await passo("várias escolhas: sem marcar não passa; A e B marcam, Continuar segue", async () => {
  const rotulos = await quiz.getByRole("checkbox").allTextContents();
  esperar(rotulos.length === 8 && rotulos.some((t) => t.includes("Google")) && rotulos.some((t) => t.includes("Outros")), `opções: ${rotulos}`);
  esperar((await quiz.getByText("Opcional").count()) === 0, "a pergunta ainda diz Opcional");
  await botao("Continuar");
  await quiz.getByText("Escolha ao menos uma opção").waitFor({ timeout: 2000 });
  await naPergunta("Como você divulga as ofertas hoje");
  await page.keyboard.press("b");
  await page.keyboard.press("a");
  const marcadas = await quiz.getByRole("checkbox", { checked: true }).allTextContents();
  esperar(marcadas.length === 2, `marcadas: ${marcadas}`);
  await foto("5-divulgacao.png");
  await botao("Continuar");
  await naPergunta("E qual é o seu nome");
});

await passo("nome vazio e e-mail inválido são recusados", async () => {
  await page.keyboard.press("Enter");
  await quiz.getByText("Informe seu nome").waitFor({ timeout: 2000 });
  await campo("nome").fill("Carlos Menezes");
  await page.keyboard.press("Enter");
  await naPergunta("Carlos, qual é a sua função na loja?");
  await page.keyboard.press("a");
  await naPergunta("Qual é o seu e-mail");
  await campo("email").fill("carlos@bompreco");
  await page.keyboard.press("Enter");
  await quiz.getByText("E-mail inválido").waitFor({ timeout: 2000 });
  await foto("6-email-invalido.png");
  await campo("email").fill(emailLoja.toUpperCase());
  await page.keyboard.press("Enter");
  await naPergunta("E qual é o WhatsApp para a nossa equipe falar com você");
});

await passo("WhatsApp é obrigatório e tem máscara; o pré-cadastro é concluído", async () => {
  await botao("Concluir pré-cadastro");
  await quiz.getByText("Informe o WhatsApp").waitFor({ timeout: 2000 });
  await campo("whatsapp").fill("3498");
  await botao("Concluir pré-cadastro");
  await quiz.getByText("WhatsApp inválido").waitFor({ timeout: 2000 });
  await campo("whatsapp").fill("34998765432");
  const mascara = await campo("whatsapp").inputValue();
  esperar(mascara === "(34) 99876-5432", `máscara: ${mascara}`);
  await foto("7-whatsapp.png");
  await botao("Concluir pré-cadastro");
  await quiz.getByText("Supermercado Bom Preço, pré-cadastro realizado com sucesso!").waitFor({ timeout: 15000 });
  await quiz.getByText("Juntos, montamos a sua 1ª campanha.").waitFor({ timeout: 2000 });
  await foto("8-inscrito.png");
});

await passo("o mesmo e-mail de novo recebe a mesma confirmação (não revela quem está na lista)", async () => {
  await botao("Fazer outro pré-cadastro");
  await loja({ rede: "Bom Preço Dois", cidade: "Uberaba", nome: "Carlos M.", email: emailLoja });
  await quiz.getByText("Bom Preço Dois, pré-cadastro realizado com sucesso!").waitFor({ timeout: 15000 });
});

await passo("texto começando com = ou + é limpo antes de gravar (sem fórmula na planilha)", async () => {
  await botao("Fazer outro pré-cadastro");
  await loja({ rede: "=Mercado Teste", cidade: "+Araguari", nome: "Ana Teste", email: emailFormula });
  await quiz.getByText("Mercado Teste, pré-cadastro realizado com sucesso!").waitFor({ timeout: 15000 });
});

await passo("na seção da lista, “Farmácias e drogarias” abre o quiz na 2ª pergunta, com o segmento marcado", async () => {
  await botao("Voltar ao site");
  await quiz.waitFor({ state: "detached", timeout: 3000 });
  await page.locator("#lista").getByRole("button", { name: /Farmácias e drogarias/ }).click();
  await naPergunta("Qual é o nome da rede ou da loja");
  const progresso = await quiz.getByText(/Pergunta \d+ de \d+/).textContent();
  esperar(progresso === "Pergunta 2 de 9", `progresso: ${progresso}`);
  await botao("Voltar");
  await naPergunta("qual é o segmento da sua loja");
  esperar((await quiz.getByRole("radio", { name: /Farmácia ou drogaria/ }).getAttribute("aria-checked")) === "true", "segmento não veio marcado");
  await loja({ segmento: "Farmácia", rede: "Drogaria Vida", lojas: "De 6 a 20", cidade: "Uberaba", nome: "Marina Toledo", cargo: "Marketing", email: emailFarmacia, whatsapp: "3432554040" });
  await quiz.getByText("Drogaria Vida, pré-cadastro realizado com sucesso!").waitFor({ timeout: 15000 });
  await foto("9-farmacia.png");
});

await passo("o Voltar do navegador fecha o quiz", async () => {
  await page.goBack();
  await quiz.waitFor({ state: "detached", timeout: 3000 });
  esperar((await caminho()) === "/", `endereço ${await caminho()}`);
});

await passo("campo-armadilha preenchido: finge sucesso e não envia", async () => {
  const antes = (await local()).length;
  await page.locator("#lista").getByRole("button", { name: /Supermercados e atacarejos/ }).click();
  await naPergunta("Qual é o nome da rede ou da loja");
  await botao("Voltar");
  await quiz.locator('input[tabindex="-1"]').fill("http://spam.example");
  await loja({ rede: "Robô Mercado", cidade: "Uberlândia", nome: "Robô Teste", email: emailRobo });
  await quiz.getByText("Robô Mercado, pré-cadastro realizado com sucesso!").waitFor({ timeout: 5000 });
  esperar((await local()).length === antes, "gravou a inscrição do robô");
});

await passo("link direto com UTM: abre só o quiz, grava a origem e “Voltar ao site” carrega a página", async () => {
  await page.goto(endereco("/lista-de-espera?utm_source=representante&utm_campaign=joao"), { waitUntil: "networkidle" });
  /* o endereço antigo ainda abre o quiz e vira /pre-cadastro, com a origem */
  esperar((await caminho()) === "/pre-cadastro", `endereço ${await caminho()}`);
  await quiz.getByRole("button", { name: "Começar" }).waitFor({ timeout: 3000 });
  esperar((await page.locator("#lista").count()) === 0, "a página carregou por baixo do quiz");
  await botao("Começar");
  await loja({ segmento: "Cosméticos", rede: "Bella Pele", cidade: "Araguari", nome: "Bruno Dias", cargo: "Gerente", email: emailUtm });
  await quiz.getByText("Bella Pele, pré-cadastro realizado com sucesso!").waitFor({ timeout: 15000 });
  await botao("Voltar ao site");
  await page.locator("#lista").waitFor({ timeout: 5000 });
  const url = await page.evaluate(() => window.location.pathname + window.location.search);
  esperar(url === "/?utm_source=representante&utm_campaign=joao", `endereço ${url}`);
});

/* ------------------------------- no celular ------------------------------- */

const celular = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
vigiar(celular);
await passo("celular: sem atalhos de teclado, cursor não vai sozinho para o campo, sem rolagem horizontal", async () => {
  await celular.goto(endereco("/pre-cadastro"), { waitUntil: "networkidle" });
  const q = celular.locator('[role="dialog"][aria-label="Pré-cadastro"]');
  await celular.waitForTimeout(400);
  await celular.screenshot({ path: `${pasta}/10-celular-boas-vindas.png` });
  await q.getByRole("button", { name: "Começar" }).tap();
  await q.locator("#quiz-titulo").filter({ hasText: "segmento" }).waitFor({ timeout: 4000 });
  esperar((await q.locator("kbd").count()) === 0, "mostra atalhos de teclado no celular");
  await celular.waitForTimeout(400);
  await celular.screenshot({ path: `${pasta}/11-celular-segmento.png` });
  await q.getByRole("radio", { name: /Supermercado/ }).tap();
  await q.locator("#quiz-titulo").filter({ hasText: "nome da rede" }).waitFor({ timeout: 4000 });
  const foco = await celular.evaluate(() => document.activeElement?.id);
  esperar(foco === "quiz-titulo", `foco em ${foco}`);
  await celular.waitForTimeout(400);
  await celular.screenshot({ path: `${pasta}/12-celular-rede.png` });
  const doc = await celular.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  esperar(doc.scroll <= doc.client, `rolagem horizontal (${doc.scroll} > ${doc.client})`);
});
await passo("celular: tocar numa cidade da lista preenche o campo, e o Continuar segue com ela", async () => {
  const q = celular.locator('[role="dialog"][aria-label="Pré-cadastro"]');
  const continuar = q.getByRole("button", { name: "Continuar", exact: true });
  await q.locator("#quiz-rede").fill("Mercado do Celular");
  await continuar.tap();
  await q.getByRole("radio", { name: /Uma loja/ }).tap();
  await q.locator("#quiz-titulo").filter({ hasText: "Em que cidade" }).waitFor({ timeout: 4000 });
  await q.locator("#quiz-cidade").tap();
  await q.locator("#quiz-cidade").fill("sao paulo");
  await q.getByRole("option").first().waitFor({ timeout: 4000 });
  await celular.waitForTimeout(400);
  await celular.screenshot({ path: `${pasta}/13-celular-cidade.png` });
  /* não é a primeira da lista (que é São Paulo - SP): vale a que foi tocada */
  await q.getByRole("option").filter({ hasText: "São Paulo de Olivença" }).tap();
  const valor = await q.locator("#quiz-cidade").inputValue();
  esperar(valor === "São Paulo de Olivença - AM", `campo: ${valor}`);
  const foco = await celular.evaluate(() => document.activeElement?.id);
  esperar(foco !== "quiz-cidade", "o teclado continuou aberto depois de escolher");
  await continuar.tap();
  await q.locator("#quiz-titulo").filter({ hasText: "Como você divulga" }).waitFor({ timeout: 4000 });
  await celular.waitForTimeout(400);
  await celular.screenshot({ path: `${pasta}/14-celular-divulgacao.png` });
  await q.getByRole("button", { name: "Voltar", exact: true }).tap();
  const ficou = await q.locator("#quiz-cidade").inputValue();
  esperar(ficou === "São Paulo de Olivença - AM", `ao voltar, campo: ${ficou}`);
});
await celular.close();

/* linha do CSV da API: separada por ;, com aspas quando o texto tem ; ou " */
function dividir(linha) {
  const celulas = [];
  let atual = "";
  let aspas = false;
  for (let i = 0; i < linha.length; i++) {
    const ch = linha[i];
    if (aspas && ch === '"' && linha[i + 1] === '"') {
      atual += '"';
      i++;
    } else if (ch === '"') aspas = !aspas;
    else if (ch === ";" && !aspas) {
      celulas.push(atual);
      atual = "";
    } else atual += ch;
  }
  return [...celulas, atual];
}
async function lerCsvDaApi() {
  const credencial = Buffer.from(`${process.env.ADMIN_USUARIO ?? "admin"}:${process.env.ADMIN_SENHA}`).toString("base64");
  const r = await fetch(endereco("/api/lista-espera.csv"), { headers: { authorization: `Basic ${credencial}` } });
  if (!r.ok) throw new Error(`o CSV da API respondeu ${r.status}`);
  const [cabecalho, ...linhas] = (await r.text()).split("\r\n").filter(Boolean);
  const colunas = dividir(cabecalho);
  return linhas.map((l) => Object.fromEntries(dividir(l).map((v, i) => [colunas[i], v || null])));
}

/* o que ficou gravado: no Postgres (pelo CSV da API) ou no navegador (demonstração) */
const comApi = !!process.env.ADMIN_SENHA;
const gravadas = (comApi ? await lerCsvDaApi() : await local()).filter((g) => g.email?.includes(sufixo));
console.log(`\ngravadas ${comApi ? "no Postgres (CSV da API)" : "no localStorage (demonstração)"}: ${gravadas.length}`);
for (const g of gravadas) console.log("  ", JSON.stringify(g));

const doEmail = (e) => gravadas.filter((g) => g.email === e);
/* no localStorage a divulgação é uma lista; no CSV, texto separado por vírgula */
const lista = (v) => (Array.isArray(v) ? v.join(", ") : v);
const carlos = doEmail(emailLoja);
if (carlos.length !== 1) falhar(`e-mail repetido gravado ${carlos.length} vezes`);
const c = carlos[0] ?? {};
if (c.rede !== "Supermercado Bom Preço" || c.segmento !== "supermercado" || c.lojas !== "2-5" || c.cidade !== "Uberlândia - MG") falhar(`dados da loja: ${JSON.stringify(c)}`);
if (c.nome !== "Carlos Menezes" || c.cargo !== "dono" || c.whatsapp !== "(34) 99876-5432" || lista(c.divulgacao) !== "encarte, whatsapp") falhar(`respostas do Carlos: ${JSON.stringify(c)}`);
const ana = doEmail(emailFormula)[0];
if (!ana || ana.rede !== "Mercado Teste" || ana.cidade !== "Araguari - MG") falhar(`texto com fórmula não foi limpo: ${JSON.stringify(ana)}`);
const marina = doEmail(emailFarmacia)[0];
if (marina?.rede !== "Drogaria Vida" || marina.segmento !== "farmacia" || marina.lojas !== "6-20" || marina.cargo !== "marketing" || lista(marina.divulgacao) !== "nao-divulga") falhar(`farmácia: ${JSON.stringify(marina)}`);
if (doEmail(emailRobo).length) falhar("a armadilha deixou passar o robô");
const bruno = doEmail(emailUtm)[0];
if (bruno?.utm_source !== "representante" || bruno.utm_campaign !== "joao" || bruno.segmento !== "cosmeticos" || bruno.cargo !== "gerente") falhar(`origem (UTM) e respostas do Bruno: ${JSON.stringify(bruno)}`);

if (erros.length) falhar("erros no console:\n" + erros.join("\n"));
await browser.close();
console.log(falhas ? `\n${falhas} falha(s)` : "\ntudo certo");
process.exit(falhas ? 1 : 0);
