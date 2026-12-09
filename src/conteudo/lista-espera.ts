import { semFormula } from "@/lib/validar";
import { OUTROS_SEGMENTOS } from "./site";

/* ---------------------------------------------------------------------------
   Quiz da lista de espera do lojista: as perguntas, na ordem, com textos e
   opções. Uma pergunta por vez, como o /formulario do site da Upside. A tela
   é components/lista/QuizListaEspera.tsx.

   Os ids das opções são o que vai para o banco. A API (RESPOSTAS em
   api/src/validar.ts) e a tabela (api/sql/001_lista_espera.sql) aceitam só
   estes: mudou um id aqui, mude lá também (o pnpm testar:api confere).
--------------------------------------------------------------------------- */

export interface Opcao<T extends string = string> {
  id: T;
  rotulo: string;
  descricao?: string;
}

/** os segmentos que a plataforma atende (SEGMENTS do protótipo), os que o site já anuncia
 *  (OUTROS_SEGMENTOS, com o mesmo texto da seção #lista) e "outro", para medir o interesse */
export const SEGMENTOS = [
  { id: "supermercado", rotulo: "Supermercado ou atacarejo", descricao: "Mercearia, limpeza, padaria e mais" },
  { id: "farmacia", rotulo: "Farmácia ou drogaria", descricao: "Higiene, beleza e cuidados" },
  { id: "cosmeticos", rotulo: "Cosméticos e perfumaria", descricao: "Beleza, cabelo, maquiagem" },
  ...OUTROS_SEGMENTOS.map((s) => ({ id: s.id, rotulo: s.titulo, descricao: s.texto })),
] as const satisfies readonly Opcao[];

export const LOJAS = [
  { id: "1", rotulo: "Uma loja" },
  { id: "2-5", rotulo: "De 2 a 5 lojas" },
  { id: "6-20", rotulo: "De 6 a 20 lojas" },
  { id: "mais-20", rotulo: "Mais de 20 lojas" },
] as const satisfies readonly Opcao[];

export const DIVULGACAO = [
  { id: "encarte", rotulo: "Encarte impresso" },
  { id: "whatsapp", rotulo: "WhatsApp" },
  { id: "redes-sociais", rotulo: "Instagram ou Facebook" },
  { id: "google", rotulo: "Google" },
  { id: "radio-tv", rotulo: "Rádio, TV ou carro de som" },
  { id: "site-app", rotulo: "Site ou app próprio" },
  { id: "outros", rotulo: "Outros" },
  { id: "nao-divulga", rotulo: "Ainda não divulgo" },
] as const satisfies readonly Opcao[];

export const CARGOS = [
  { id: "dono", rotulo: "Sou dono ou sócio" },
  { id: "gerente", rotulo: "Gerente da loja" },
  { id: "marketing", rotulo: "Marketing ou comercial" },
  { id: "outro", rotulo: "Outra função" },
] as const satisfies readonly Opcao[];

export type Segmento = (typeof SEGMENTOS)[number]["id"];
export type Lojas = (typeof LOJAS)[number]["id"];
export type Divulgacao = (typeof DIVULGACAO)[number]["id"];
export type Cargo = (typeof CARGOS)[number]["id"];

/** o que a pessoa respondeu, por id da pergunta */
export interface Respostas {
  segmento?: Segmento;
  rede?: string;
  lojas?: Lojas;
  cidade?: string;
  divulgacao?: Divulgacao[];
  nome?: string;
  cargo?: Cargo;
  email?: string;
  whatsapp?: string;
}

export type IdPergunta = keyof Respostas;

/** texto fixo ou que usa uma resposta anterior ("Carlos, qual é a sua função na loja?") */
type Texto = string | ((r: Respostas) => string);

interface Base {
  id: IdPergunta;
  titulo: Texto;
  descricao?: Texto;
  /** sem resposta, o botão vira "Pular" */
  opcional?: boolean;
}

export type Pergunta =
  /** escolha única: avança sozinha ao escolher */
  | (Base & { tipo: "escolha"; opcoes: readonly Opcao[]; erro: string })
  /** várias escolhas, com "Continuar"; `erro` (sem `opcional`) pede ao menos uma */
  | (Base & { tipo: "varias"; opcoes: readonly Opcao[]; erro?: string })
  /** `cidades`: completa com os municípios enquanto a pessoa digita (components/lista/CampoCidade.tsx)
   *  e só aceita uma cidade da lista */
  | (Base & { tipo: "texto"; placeholder: string; autoComplete: string; minimo: number; erro?: string; cidades?: boolean; erroCidade?: string })
  | (Base & { tipo: "email"; placeholder: string })
  | (Base & { tipo: "whatsapp"; placeholder: string; erro: string });

const primeiroNome = (r: Respostas) => (semFormula(r.nome) ?? "").split(/\s+/)[0];
const rede = (r: Respostas) => semFormula(r.rede);
const variasLojas = (r: Respostas) => !!r.lojas && r.lojas !== "1";

export const PERGUNTAS: Pergunta[] = [
  {
    id: "segmento",
    tipo: "escolha",
    titulo: "Para começar, qual é o segmento da sua loja?",
    opcoes: SEGMENTOS,
    erro: "Escolha uma opção para continuar",
  },
  {
    id: "rede",
    tipo: "texto",
    titulo: "Qual é o nome da rede ou da loja?",
    descricao: "O nome que o cliente conhece, como está na fachada.",
    placeholder: "Nome fantasia",
    autoComplete: "organization",
    minimo: 2,
    erro: "Informe o nome da rede ou da loja",
  },
  {
    id: "lojas",
    tipo: "escolha",
    titulo: (r) => (rede(r) ? `Quantas lojas a ${rede(r)} tem?` : "Quantas lojas a rede tem?"),
    descricao: "A campanha vale nas lojas que você escolher.",
    opcoes: LOJAS,
    erro: "Escolha uma opção para continuar",
  },
  {
    id: "cidade",
    tipo: "texto",
    titulo: (r) => (variasLojas(r) ? "Em que cidade fica a maioria das lojas?" : "Em que cidade fica a loja?"),
    placeholder: "Ex.: Uberlândia",
    autoComplete: "address-level2",
    minimo: 2,
    erro: "Informe a cidade",
    erroCidade: "Cidade não encontrada. Confira o nome e escolha uma cidade da lista",
    cidades: true,
  },
  {
    id: "divulgacao",
    tipo: "varias",
    titulo: "Como você divulga as ofertas hoje?",
    descricao: "Escolha quantas quiser.",
    opcoes: DIVULGACAO,
    erro: "Escolha ao menos uma opção para continuar",
  },
  {
    id: "nome",
    tipo: "texto",
    titulo: "E qual é o seu nome?",
    placeholder: "Nome e sobrenome",
    autoComplete: "name",
    minimo: 3,
    erro: "Informe seu nome",
  },
  {
    id: "cargo",
    tipo: "escolha",
    titulo: (r) => (primeiroNome(r) ? `${primeiroNome(r)}, qual é a sua função na loja?` : "Qual é a sua função na loja?"),
    opcoes: CARGOS,
    erro: "Escolha uma opção para continuar",
  },
  {
    id: "email",
    tipo: "email",
    titulo: "Qual é o seu e-mail?",
    placeholder: "voce@sualoja.com.br",
  },
  {
    id: "whatsapp",
    tipo: "whatsapp",
    titulo: "E qual é o WhatsApp para a nossa equipe falar com você?",
    placeholder: "(99) 99999-9999",
    erro: "Informe o WhatsApp",
  },
];

export const texto = (t: Texto | undefined, r: Respostas) => (typeof t === "function" ? t(r) : t);
export const opcional = (p: Pergunta) => !!p.opcional;
