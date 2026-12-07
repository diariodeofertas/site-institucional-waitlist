/* ---------------------------------------------------------------------------
   Validação da inscrição, com as mesmas regras do quiz do site
   (src/lib/validar.ts e src/components/lista/QuizListaEspera.tsx). O site já
   valida, mas a API é pública: qualquer um pode chamá-la direto.
--------------------------------------------------------------------------- */

/** Respostas de escolha do quiz: só estes ids. São os das opções em
 *  src/conteudo/lista-espera.ts e os da tabela (api/sql; o 002 traz a lista atual de divulgacao e o 003, a de segmento); o pnpm testar:api confere. */
export const RESPOSTAS = {
  segmento: ["supermercado", "farmacia", "cosmeticos", "acougue", "hortifruti", "bebidas", "congelados", "outro"],
  lojas: ["1", "2-5", "6-20", "mais-20"],
  divulgacao: ["encarte", "whatsapp", "redes-sociais", "google", "radio-tv", "site-app", "outros", "nao-divulga"],
  cargo: ["dono", "gerente", "marketing", "outro"],
} as const;

/** a linha gravada na tabela lista_espera */
export interface Inscricao {
  rede: string;
  segmento: string;
  lojas: string | null;
  cidade: string;
  divulgacao: string[] | null;
  nome: string;
  cargo: string | null;
  email: string;
  whatsapp: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
}

/** Texto livre sem espaços nem os caracteres que fazem a célula virar fórmula numa planilha (= + - @) no começo. */
export function semFormula(valor: unknown, max = 120): string | null {
  return typeof valor === "string" ? valor.trim().replace(/^[\s=+@-]+/, "").slice(0, max) || null : null;
}

/** e-mail comum, que não começa com caractere de fórmula */
const EMAIL = /^[^\s@=+-][^\s@]*@[^\s@]+\.[^\s@]{2,}$/;

/** Resposta de escolha única: vazia vira null; fora da lista, `false` (inválida). */
function escolha(valor: unknown, aceitas: readonly string[]): string | null | false {
  if (valor == null || valor === "") return null;
  return typeof valor === "string" && aceitas.includes(valor) ? valor : false;
}

/** Várias escolhas: lista de ids conhecidos, sem repetir, na ordem das opções. Vazia vira null; algo estranho, `false`. */
function varias(valor: unknown, aceitas: readonly string[]): string[] | null | false {
  if (valor == null) return null;
  if (!Array.isArray(valor) || valor.some((v) => typeof v !== "string" || !aceitas.includes(v))) return false;
  const marcadas = aceitas.filter((i) => valor.includes(i));
  return marcadas.length ? marcadas : null;
}

export function validarInscricao(corpo: unknown): { ok: true; inscricao: Inscricao } | { ok: false; erro: string } {
  if (!corpo || typeof corpo !== "object") return { ok: false, erro: "Envie a inscrição em JSON." };
  const d = corpo as Record<string, unknown>;

  const segmento = escolha(d.segmento, RESPOSTAS.segmento);
  if (!segmento) return { ok: false, erro: `Segmento inválido: use ${RESPOSTAS.segmento.join(", ")}.` };

  const rede = semFormula(d.rede);
  if (!rede || rede.length < 2) return { ok: false, erro: "Informe o nome da rede ou loja." };

  const cidade = semFormula(d.cidade);
  if (!cidade || cidade.length < 2) return { ok: false, erro: "Informe a cidade." };

  const nome = semFormula(d.nome);
  if (!nome || nome.length < 3) return { ok: false, erro: "Informe o nome." };

  const email = typeof d.email === "string" ? d.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) return { ok: false, erro: "E-mail inválido." };

  /* obrigatório: é por ele que o comercial chama a loja */
  const whatsapp = semFormula(d.whatsapp, 20);
  const digitos = whatsapp?.replace(/\D/g, "").length ?? 0;
  if (!whatsapp || (digitos !== 10 && digitos !== 11)) return { ok: false, erro: "WhatsApp inválido: use (99) 99999-9999." };

  /* opcionais, mas, se vierem, têm de ser conhecidas */
  const lojas = escolha(d.lojas, RESPOSTAS.lojas);
  const cargo = escolha(d.cargo, RESPOSTAS.cargo);
  const divulgacao = varias(d.divulgacao, RESPOSTAS.divulgacao);
  if (lojas === false) return { ok: false, erro: "Resposta inválida em lojas." };
  if (cargo === false) return { ok: false, erro: "Resposta inválida em cargo." };
  if (divulgacao === false) return { ok: false, erro: "Resposta inválida em divulgacao." };

  return {
    ok: true,
    inscricao: {
      rede,
      segmento,
      lojas,
      cidade,
      divulgacao,
      nome,
      cargo,
      email,
      whatsapp,
      utm_source: semFormula(d.utm_source, 100),
      utm_medium: semFormula(d.utm_medium, 100),
      utm_campaign: semFormula(d.utm_campaign, 100),
    },
  };
}
