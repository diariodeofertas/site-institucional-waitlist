/* ---------------------------------------------------------------------------
   TODAS as imagens do site. Só fotos do Unsplash.

   O site não mostra telas da plataforma em lugar nenhum: nem do app do
   consumidor, nem do painel da rede (decisão do Fred, 01/12/2026). Nada de
   print, de moldura de aparelho ou de tela desenhada.

   Fotos: Unsplash (images.unsplash.com, Licença Unsplash: uso comercial livre,
   sem atribuição obrigatória), validadas (HTTP 200) e conferidas visualmente.
   Nunca use source.unsplash.com (descontinuado).
--------------------------------------------------------------------------- */

const U = "https://images.unsplash.com/photo-";

/** foto recortada; `h` fixa a proporção (senão, mantém a original) */
export const foto = (id: string, w = 1200, h?: number) => `${U}${id}?w=${w}${h ? `&h=${h}` : ""}&q=80&auto=format&fit=crop`;

/** fotos das seções (id do Unsplash), já recortadas na proporção do lugar onde aparecem */
export const IMG = {
  /** hero: funcionário de avental com uma caixa de tomates, no hortifruti do supermercado (faixa larga, centrada no rosto) */
  lojistaLargo: `${foto("1753354868590-81ed82047c4f", 1800, 780)}&crop=faces`,
  /** a mesma foto, mais alta, para o hero no celular */
  lojistaAlto: `${foto("1753354868590-81ed82047c4f", 900, 760)}&crop=faces`,
  /** boas-vindas do quiz: o funcionário arrumando os produtos na gôndola */
  lojistaGondola: `${foto("1753354868577-39c8302a1a2b", 1200, 750)}&crop=faces`,
  /** o painel: lojista montando a campanha no computador */
  computador: foto("1719937206140-c4b208c78aa7", 1100, 1100),
  /** chamada final: corredor comprido de supermercado, com as gôndolas cheias */
  corredor: foto("1578916171728-46686eac8d58", 1600, 900),
  /** por que anunciar: cliente escolhendo produtos com o carrinho, num corredor de supermercado */
  cliente: foto("1739300293398-468ba82fd418", 1000, 1250),
  /** a mesma foto, deitada, para o celular */
  clienteLargo: `${foto("1739300293398-468ba82fd418", 900, 600)}&crop=faces`,
  /** segmento: supermercado (o mesmo corredor, mais fechado) */
  supermercado: foto("1578916171728-46686eac8d58", 900, 700),
  /** segmento: farmacêutica pegando um medicamento na prateleira */
  farmacia: foto("1580281657527-47f249e8f4df", 900, 700),
  /** segmento: loja de cosméticos, com os expositores cheios */
  cosmeticos: foto("1757800946096-b3f14edd6809", 900, 700),
} as const;
