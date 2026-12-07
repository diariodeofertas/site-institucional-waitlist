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

/** o lançamento: a cidade onde o app estreia e os dias de campanha grátis de quem fez o pré-cadastro */
export const LANCAMENTO = { cidade: "Uberlândia", uf: "MG", diasGratis: 30 } as const;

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
    texto: "Ajuste a oferta ou pause o produto que acabou. O app atualiza na hora, sem reimprimir nada.",
  },
  {
    id: "resultado",
    titulo: "Você sabe o que deu resultado",
    texto: "Veja o alcance de cada produto: quantas pessoas viram, quantas abriram e quantas adicionaram à lista de compras.",
  },
  {
    id: "loja",
    titulo: "A venda continua no seu caixa",
    texto: "Cada oferta leva o cliente até a loja: como chegar, ligar e WhatsApp. Ele vê no app e compra na sua loja.",
  },
] as const;

/* ------------------------------ como funciona ------------------------------ */

export const PASSOS = [
  {
    n: "1",
    titulo: "Cadastre a rede",
    texto: "CNPJ, lojas, endereço e horário. Nossa equipe confere os dados e libera o painel.",
  },
  {
    n: "2",
    titulo: "Monte a campanha",
    texto: "Escolha os produtos no catálogo, informe o preço da oferta e defina os dias e as lojas.",
  },
  {
    n: "3",
    titulo: "Acompanhe o resultado",
    texto: "A campanha entra no app na data marcada, e você vê o resultado e o alcance de cada produto.",
  },
] as const;

/* ------------------------------- o painel ---------------------------------- */

export type IdRecurso = "campanha" | "precos" | "desempenho" | "destaques" | "lojas";

/** os recursos do painel, em texto (o site não mostra telas da plataforma) */
export const RECURSOS: Array<{ id: IdRecurso; titulo: string; texto: string; itens: string[] }> = [
  {
    id: "campanha",
    titulo: "Uma semana de ofertas pronta em minutos",
    texto: "O catálogo já vem com nome, embalagem e foto. Você só escolhe os produtos e põe o preço.",
    itens: ["Catálogo verificado pela nossa equipe, com foto", "Importe a planilha ou cole os códigos de barras", "Copie a campanha da semana passada e mude só o que precisar"],
  },
  {
    id: "precos",
    titulo: "Ajuste a oferta com a campanha no ar",
    texto: "Preço, texto e estoque mudam na hora, sem refazer a campanha e sem pagar de novo.",
    itens: ["Clique no preço para ajustar", "Acabou o estoque? Pause o produto e ele sai do app na hora", "Pause, prorrogue ou inclua produtos quando quiser"],
  },
  {
    id: "desempenho",
    titulo: "Os números de cada produto",
    texto: "Veja o caminho do cliente: quem viu a oferta, quem abriu e quem pôs na lista de compras.",
    itens: ["Visualizações, cliques e adições em listas", "Os produtos mais vistos de cada campanha", "Quanto custou cada visualização"],
  },
  {
    id: "destaques",
    titulo: "Sua rede no topo do app",
    texto: "O banner e a vitrine ficam na primeira tela que o consumidor da cidade vê.",
    itens: ["Banner com a arte da sua rede", "Vitrine com os produtos que você escolher", "Vagas por dia em cada cidade, reservadas no calendário"],
  },
  {
    id: "lojas",
    titulo: "Uma conta para a rede inteira",
    texto: "Cada campanha vale nas lojas que você marcar, e cada pessoa enxerga só as lojas em que atua.",
    itens: ["Quantas lojas a rede tiver, na mesma conta", "Usuários por loja, do jeito que a franquia precisa", "Endereço, horário e logo de cada loja"],
  },
];

/* --------------------------------- o app ----------------------------------- */

/** o caminho do consumidor, da cidade até o caixa da loja (a seção não mostra telas do app, de propósito) */
export const CAMINHO_CLIENTE = [
  {
    id: "cidade",
    titulo: "O cliente abre o app",
    texto: "Escolhe a região, e vê as ofertas disponíveis.",
  },
  {
    id: "ofertas",
    titulo: "Encontra as suas ofertas",
    texto: "No encarte da loja, na busca por produto e nos destaques da primeira tela.",
  },
  {
    id: "lista",
    titulo: "Adiciona à lista de compras",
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

/** os outros segmentos, sem foto, em cartões pequenos. Os ids são os do quiz (SEGMENTOS em conteudo/lista-espera.ts) */
export const OUTROS_SEGMENTOS = [
  { id: "acougue", titulo: "Açougues e casas de carne", texto: "Os cortes da semana e o churrasco do fim de semana." },
  { id: "hortifruti", titulo: "Hortifrútis e sacolões", texto: "Frutas, verduras e legumes fresquinhos com o preço do dia." },
  { id: "bebidas", titulo: "Distribuidoras de bebidas", texto: "Cerveja, refrigerante e água para a festa e para o dia a dia." },
  { id: "congelados", titulo: "Congelados e frios", texto: "Pratos prontos, salgados, sorvetes e açaí com preço de oferta." },
  { id: "outro", titulo: "Minha loja é de outro segmento", texto: "Faça o pré-cadastro mesmo assim: os pedidos ajudam a decidir os próximos." },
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
    a: `Pode sim. O ${MARCA} é para o varejo da cidade: supermercados, farmácias, lojas de cosméticos, hortifrútis, açougues, padarias, pet shops, distribuidoras de bebidas, lojas de açaí e outros. Cada segmento tem as suas próprias categorias. Faça o pré-cadastro e escolha o seu ramo.`,
  },
  {
    id: "cidades",
    q: "Em quais cidades o app vai funcionar?",
    a: `O app estreia em ${LANCAMENTO.cidade} (${LANCAMENTO.uf}). Depois vamos abrir outras cidades, uma de cada vez. Se a sua loja fica em outra cidade, faça o pré-cadastro mesmo assim: os pedidos ajudam a decidir para onde vamos depois.`,
  },
  {
    id: "pagamento",
    q: "Como é o pagamento?",
    a: `Para quem fez o pré-cadastro, as campanhas são grátis nos primeiros ${LANCAMENTO.diasGratis} dias a partir do lançamento do app ao consumidor. Depois, o pagamento é por campanha, por ${PRECOS.pagamento}, direto pelo painel. A campanha entra no app assim que o pagamento é confirmado.`,
  },
  {
    id: "depois",
    q: "O que acontece depois do pré-cadastro?",
    a: `Se a sua loja é de ${LANCAMENTO.cidade}, uma pessoa da nossa equipe chama você no WhatsApp antes do lançamento para criar a conta da rede e montar a primeira campanha, que já entra no período grátis. Se é de outra cidade, você recebe o aviso por e-mail e WhatsApp quando o app chegar aí.`,
  },
] as const;
