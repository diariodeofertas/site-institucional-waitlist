/* ---------------------------------------------------------------------------
   TODAS as imagens do site.

   Fotos: Unsplash (images.unsplash.com, Licença Unsplash: uso comercial livre,
   sem atribuição obrigatória), validadas (HTTP 200) e conferidas visualmente.
   Nunca use source.unsplash.com (descontinuado).

   Prints: telas de verdade do protótipo (painel da rede e app do consumidor),
   em public/prints. Gere de novo com `pnpm prints` (scripts/prints-plataforma.mjs)
   quando uma tela mudar. Cada tela do painel sai em dois tamanhos: computador
   e celular (-cel), e o site mostra o que couber melhor na tela de quem vê.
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
  /** o mesmo funcionário arrumando a gôndola (boas-vindas do quiz) */
  lojistaGondola: `${foto("1753354868577-39c8302a1a2b", 1200, 900)}&crop=faces`,
  /** corredor comprido de supermercado, com as gôndolas cheias */
  corredor: foto("1578916171728-46686eac8d58", 1600, 900),
  /** cliente escolhendo produtos com o carrinho, num corredor de supermercado */
  cliente: foto("1739300293398-468ba82fd418", 1000, 1250),
  /** segmento: supermercado (o mesmo corredor, mais fechado) */
  supermercado: foto("1578916171728-46686eac8d58", 900, 700),
  /** segmento: farmacêutica pegando um medicamento na prateleira */
  farmacia: foto("1580281657527-47f249e8f4df", 900, 700),
  /** segmento: loja de cosméticos, com os expositores cheios */
  cosmeticos: foto("1757800946096-b3f14edd6809", 900, 700),
} as const;

/** print do protótipo (public/prints); `cel` é a versão tirada na largura de celular */
export const print = (nome: string, cel = false) => `/prints/${nome}${cel ? "-cel" : ""}.webp`;

/** proporção dos prints (largura × altura da janela na captura) */
export const PRINT = {
  painel: { w: 1360, h: 850 },
  celular: { w: 390, h: 800 },
} as const;
