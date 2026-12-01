/* ---------------------------------------------------------------------------
   Conteúdo do site do lojista: marca, empresa, seções, motivos, passos,
   recursos do painel, telas do app, preços e dúvidas. Não espalhe esses dados
   pelas seções.

   Os preços e as regras vêm do protótipo (../diario-de-ofertas-prototipo,
   DEFAULT_PRICING em src/shared/data/mock.js). Quando a tabela mudar lá,
   atualize aqui.
--------------------------------------------------------------------------- */

/** nome do produto: nunca escreva direto num texto */
export const MARCA = "Diário de Ofertas";

/** onde o site é publicado */
export const DOMINIO = "lojista.diariodeofertas.com.br";

/** contato e o site do consumidor: confirme com o cliente antes de publicar */
export const EMPRESA = {
  nome: MARCA,
  email: "contato@diariodeofertas.com.br",
  siteConsumidor: "https://diariodeofertas.com.br",
};

/** âncoras do cabeçalho e do rodapé, na ordem da página */
export const SECOES = [
  { id: "como-funciona", label: "Como funciona" },
  { id: "painel", label: "O painel" },
  { id: "app", label: "O app" },
  { id: "precos", label: "Quanto custa" },
  { id: "duvidas", label: "Dúvidas" },
] as const;

/** sugestões da pergunta da cidade (as cidades com lojas no protótipo); vale escrever qualquer outra */
export const CIDADES_SUGERIDAS = ["Uberlândia", "Uberaba", "Araguari"] as const;

/* --------------------------------- motivos --------------------------------- */

export const MOTIVOS = [
  {
    id: "celular",
    titulo: "O cliente decide pelo celular",
    texto: "Ele compara as ofertas da cidade antes de sair de casa. Sua loja precisa estar nessa lista.",
  },
  {
    id: "na-hora",
    titulo: "Mudou o preço, mudou no app",
    texto: "Ajuste a oferta ou desligue o produto que acabou. O app atualiza na hora, sem reimprimir nada.",
  },
  {
    id: "resultado",
    titulo: "Você sabe o que deu resultado",
    texto: "Quantas pessoas viram cada produto, quantas abriram e quantas puseram na lista de compras.",
  },
  {
    id: "loja",
    titulo: "A venda continua no seu caixa",
    texto: "Cada oferta leva o cliente até a loja: como chegar, ligar e WhatsApp. O app não vende online.",
  },
] as const;

/* ------------------------------ como funciona ------------------------------ */

export const PASSOS = [
  {
    n: "1",
    titulo: "Cadastre a rede",
    texto: "CNPJ, lojas, endereço e horário. Nossa equipe confere os dados e libera o painel.",
    print: "painel-rede",
    alt: "Tela Minha rede do painel, com os dados da rede e as lojas",
  },
  {
    n: "2",
    titulo: "Monte a campanha",
    texto: "Escolha os produtos no catálogo, ponha o preço da oferta e marque os dias e as lojas.",
    print: "painel-nova-campanha",
    alt: "Tela Nova campanha do painel, com o catálogo de produtos e os preços da oferta",
  },
  {
    n: "3",
    titulo: "Acompanhe o resultado",
    texto: "A campanha entra no app na data marcada e você vê os números de cada produto.",
    print: "painel-desempenho",
    alt: "Tela Desempenho do painel, com visualizações, cliques e adições em listas",
  },
] as const;

/* ------------------------------- o painel ---------------------------------- */

export type IdRecurso = "campanha" | "precos" | "desempenho" | "destaques" | "lojas";

/** os recursos do painel, cada um com o print da tela (public/prints, gerados por `pnpm prints`) */
export const RECURSOS: Array<{ id: IdRecurso; aba: string; titulo: string; texto: string; itens: string[]; print: string; alt: string }> = [
  {
    id: "campanha",
    aba: "Campanha",
    titulo: "Uma semana de ofertas pronta em minutos",
    texto: "O catálogo já vem com nome, embalagem e foto. Você só escolhe os produtos e põe o preço.",
    itens: ["Catálogo verificado pela nossa equipe, com foto", "Importe a planilha ou cole os códigos de barras", "Comece da campanha da semana passada"],
    print: "painel-nova-campanha",
    alt: "Nova campanha: catálogo de produtos à esquerda e os produtos escolhidos, com preço, à direita",
  },
  {
    id: "precos",
    aba: "Preço e estoque",
    titulo: "Ajuste a oferta com a campanha no ar",
    texto: "Preço, texto e estoque mudam na hora, sem refazer a campanha e sem pagar de novo.",
    itens: ["Clique no preço para ajustar", "Acabou o estoque? Desligue o produto e ele sai do app", "Pause, prorrogue ou inclua produtos quando quiser"],
    print: "painel-campanha",
    alt: "Campanha no ar: lista de produtos com preço normal, preço da oferta, desconto e visualizações",
  },
  {
    id: "desempenho",
    aba: "Desempenho",
    titulo: "Os números de cada produto",
    texto: "Veja o caminho do cliente: quem viu a oferta, quem abriu e quem pôs na lista de compras.",
    itens: ["Visualizações, cliques e adições em listas", "Os produtos mais vistos de cada campanha", "Quanto custou cada visualização"],
    print: "painel-desempenho",
    alt: "Desempenho: visualizações, cliques, adições em listas e os produtos mais vistos",
  },
  {
    id: "destaques",
    aba: "Destaques",
    titulo: "Sua rede no topo do app",
    texto: "O banner e a vitrine ficam na primeira tela que o consumidor da cidade vê.",
    itens: ["Banner com a arte da sua rede", "Vitrine com os produtos que você escolher", "Vagas por dia em cada cidade, reservadas no calendário"],
    print: "painel-destaques",
    alt: "Destaques: calendário com as vagas de banner por dia e a vitrine de produtos",
  },
  {
    id: "lojas",
    aba: "Lojas e equipe",
    titulo: "Uma conta para a rede inteira",
    texto: "Cada campanha vale nas lojas que você marcar, e cada pessoa enxerga só as lojas em que atua.",
    itens: ["Quantas lojas a rede tiver, na mesma conta", "Usuários por loja, do jeito que a franquia precisa", "Endereço, horário e logo de cada loja"],
    print: "painel-usuarios",
    alt: "Usuários da rede: quem acessa o painel e em quais lojas cada pessoa atua",
  },
];

/* --------------------------------- o app ----------------------------------- */

/** o caminho do consumidor, da cidade até o caixa da loja (a seção não mostra telas do app, de propósito) */
export const CAMINHO_CLIENTE = [
  {
    id: "cidade",
    titulo: "Abre o app na cidade dele",
    texto: "Escolhe a cidade e, se quiser, o bairro. Só aparecem as lojas de lá.",
  },
  {
    id: "ofertas",
    titulo: "Encontra as suas ofertas",
    texto: "No encarte da loja, na busca por produto e nos destaques da primeira tela.",
  },
  {
    id: "lista",
    titulo: "Põe na lista de compras",
    texto: "Cada oferta mostra o preço, o desconto e até quando vale.",
  },
  {
    id: "loja",
    titulo: "Vai até a loja comprar",
    texto: "Endereço, horário, como chegar, telefone e WhatsApp em cada oferta.",
  },
] as const;

/* -------------------------------- segmentos -------------------------------- */

export const SEGMENTOS_SITE = [
  { id: "supermercado", titulo: "Supermercados e atacarejos", texto: "Do encarte da semana à oferta relâmpago do hortifruti." },
  { id: "farmacia", titulo: "Farmácias e drogarias", texto: "Higiene, cuidados e as promoções do mês." },
  { id: "cosmeticos", titulo: "Cosméticos e perfumarias", texto: "Lançamentos e kits com o preço de quem está perto." },
] as const;

/* --------------------------------- preços ---------------------------------- */

/**
 * Tabela de lançamento, a mesma do protótipo (DEFAULT_PRICING): tarifa cheia por
 * produto, por dia, por loja, com desconto progressivo pelo número de produtos
 * da campanha. Banner e vitrine são por dia e não multiplicam por loja.
 */
export const PRECOS = {
  produto: 0.33,
  faixas: [
    { de: 1, ate: 29, desconto: 0 },
    { de: 30, ate: 50, desconto: 20 },
    { de: 51, ate: 100, desconto: 30 },
    { de: 101, ate: null, desconto: 50 },
  ],
  vitrine: 5,
  banner: 15,
  pagamento: "Pix ou cartão",
} as const;

const centavos = (v: number) => Math.round(v * 100) / 100;

/** a faixa da tabela para `produtos` na campanha, com a tarifa já arredondada ao centavo */
export function faixaDe(produtos: number) {
  const indice = Math.max(0, PRECOS.faixas.findIndex((f) => produtos >= f.de && (f.ate === null || produtos <= f.ate)));
  const faixa = PRECOS.faixas[indice];
  return { indice, ...faixa, tarifa: centavos(PRECOS.produto * (1 - faixa.desconto / 100)) };
}

/** custo de uma campanha de produtos: produtos × dias × tarifa da faixa × lojas */
export function custoCampanha(produtos: number, dias: number, lojas: number) {
  const faixa = faixaDe(produtos);
  const total = centavos(produtos * dias * faixa.tarifa * lojas);
  return { faixa, total, porDia: centavos(total / dias), cheio: centavos(produtos * dias * PRECOS.produto * lojas) };
}

/**
 * As etiquetas de gôndola do hero: o preço de anunciar, escrito como a loja
 * escreve o preço dela. Saem de PRECOS; a de produto mostra a tarifa cheia
 * ("de") e a da última faixa da tabela ("por").
 */
export function etiquetasDoHero() {
  const ultima = PRECOS.faixas[PRECOS.faixas.length - 1];
  return [
    { id: "lista", nome: "Entrar na lista de espera", por: 0, nota: "Leva menos de 1 minuto" },
    { id: "mensalidade", nome: "Mensalidade", por: 0, nota: "Você só paga quando anuncia" },
    {
      id: "produto",
      nome: "Cada produto, por dia",
      de: PRECOS.produto,
      por: faixaDe(ultima.de).tarifa,
      nota: `Por loja, com mais de ${ultima.de - 1} produtos na campanha`,
      oferta: true,
    },
  ];
}

/* --------------------------------- dúvidas --------------------------------- */

export const DUVIDAS = [
  {
    id: "custo",
    q: "Quanto custa anunciar?",
    a: "Não tem mensalidade nem contrato. Você paga por campanha: a quantidade de produtos, vezes os dias no ar, vezes a tarifa, vezes as lojas marcadas. Quanto mais produtos na campanha, menor a tarifa de cada um. Banner e vitrine na home do app são cobrados à parte, por dia.",
  },
  {
    id: "online",
    q: "Preciso ter site ou vender online?",
    a: "Não. O app mostra a oferta e leva o cliente até a loja, com endereço, horário, como chegar, telefone e WhatsApp. A compra e o pagamento continuam no seu caixa.",
  },
  {
    id: "produtos",
    q: "Quem cadastra os produtos e as fotos?",
    a: "O catálogo já vem com os produtos mais vendidos, conferidos pela nossa equipe, com foto. Se faltar algum, como um item de marca própria, você cadastra na hora e ele vale só para a sua rede. No começo, nossa equipe também ajuda a montar as primeiras campanhas.",
  },
  {
    id: "redes",
    q: "Tenho várias lojas ou uma franquia. Funciona?",
    a: "Funciona. A rede tem uma conta só, com quantas lojas precisar. Cada campanha vale nas lojas que você marcar, e cada usuário enxerga só as lojas em que atua.",
  },
  {
    id: "segmento",
    q: "Minha loja não é supermercado. Posso anunciar?",
    a: "Farmácias, drogarias e lojas de cosméticos também anunciam, cada uma com as categorias do seu segmento. Se a sua loja é de outro tipo, entre na lista mesmo assim: os pedidos ajudam a decidir os próximos segmentos.",
  },
  {
    id: "cidades",
    q: "Em quais cidades o app vai funcionar?",
    a: "O lançamento é por cidade, porque o consumidor só vê as lojas de onde mora. Diga a sua na lista de espera: as cidades com mais lojas inscritas abrem primeiro.",
  },
  {
    id: "pagamento",
    q: "Como é o pagamento?",
    a: `Por campanha, por ${PRECOS.pagamento}, direto pelo painel. A campanha entra no app assim que o pagamento é confirmado.`,
  },
  {
    id: "depois",
    q: "O que acontece depois que eu entrar na lista?",
    a: "Você recebe o aviso por e-mail, e uma pessoa da nossa equipe chama no WhatsApp quando a sua cidade abrir, para criar a conta da rede e ajudar na primeira campanha.",
  },
] as const;
