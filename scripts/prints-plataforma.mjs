/* pnpm prints — tira os prints da plataforma que o site mostra (public/prints).

   Precisa do protótipo rodando (../diario-de-ofertas-prototipo, `pnpm dev`,
   porta 5173) e do Chrome instalado. Os prints são telas de verdade do painel
   da rede, com os dados de exemplo do protótipo. O site não mostra telas do
   app do consumidor: não acrescente rotas de /app aqui.

     node scripts/prints-plataforma.mjs                 todos
     node scripts/prints-plataforma.mjs painel-inicio   só os que têm esse nome
     PROTOTIPO=http://localhost:5173 PASTA=.shots/prints node scripts/prints-plataforma.mjs

   Cada print sai em WebP (o próprio Chrome converte), no dobro da resolução.
   Mudou uma tela do protótipo? Rode de novo e confira as imagens. */
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";

const BASE = (process.env.PROTOTIPO ?? "http://localhost:5173").replace(/\/+$/, "");
const PASTA = process.env.PASTA ?? "public/prints";
const filtro = process.argv.slice(2);

const PAINEL = { width: 1360, height: 850 };
const CELULAR = { width: 390, height: 800 };

/** Nova campanha: começa da última campanha, para o print mostrar os produtos com preço */
async function comProdutos(page) {
  await page.getByRole("button", { name: "Começar da última campanha" }).click();
  /* espera o aviso "produtos entraram na campanha" sair da tela */
  await page.waitForTimeout(5200);
}

/** telas do painel: cada uma sai no tamanho de computador e no de celular (-cel) */
const TELAS_PAINEL = [
  { nome: "painel-inicio", rota: "/painel" },
  { nome: "painel-campanha", rota: "/painel/campanhas/bp-0915" },
  { nome: "painel-nova-campanha", rota: "/painel/nova-campanha/produtos", antes: comProdutos },
  { nome: "painel-desempenho", rota: "/painel/desempenho" },
  { nome: "painel-destaques", rota: "/painel/destaques" },
  { nome: "painel-rede", rota: "/painel/rede" },
  { nome: "painel-usuarios", rota: "/painel/usuarios" },
];

/** nome do arquivo, rota do protótipo, tamanho da janela e, se precisar, o que fazer antes do print */
const PRINTS = [
  ...TELAS_PAINEL.map((t) => ({ ...t, janela: PAINEL })),
  ...TELAS_PAINEL.map((t) => ({ ...t, nome: `${t.nome}-cel`, janela: CELULAR })),
].filter((p) => !filtro.length || filtro.some((f) => p.nome.includes(f)));

mkdirSync(PASTA, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });

/** PNG → WebP dentro do Chrome (sem instalar conversor) */
async function paraWebp(png, qualidade = 0.86) {
  const page = await browser.newPage();
  const dataUrl = await page.evaluate(
    async ({ b64, q }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const tela = document.createElement("canvas");
      tela.width = img.naturalWidth;
      tela.height = img.naturalHeight;
      tela.getContext("2d").drawImage(img, 0, 0);
      return tela.toDataURL("image/webp", q);
    },
    { b64: png.toString("base64"), q: qualidade },
  );
  await page.close();
  return Buffer.from(dataUrl.split(",")[1], "base64");
}

for (const p of PRINTS) {
  const celular = p.janela === CELULAR;
  const contexto = await browser.newContext({
    viewport: p.janela,
    deviceScaleFactor: 2,
    isMobile: celular,
    hasTouch: celular,
    locale: "pt-BR",
    colorScheme: "light",
  });
  const page = await contexto.newPage();
  await page.addInitScript(() => {
    try {
      localStorage.setItem("proto-theme", "light");
    } catch {}
  });
  await page.goto(`${BASE}/#${p.rota}`, { waitUntil: "networkidle" });
  /* sem a faixa "Protótipo navegável" e sem cursor piscando */
  await page.addStyleTag({ content: "*{caret-color:transparent!important;scroll-behavior:auto!important}" });
  await page.evaluate(() => {
    const faixa = document.querySelector('[aria-label="Partes do protótipo"]')?.parentElement;
    if (faixa) faixa.style.display = "none";
    document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
  });
  if (p.antes) await p.antes(page).catch((e) => console.log(`AVISO ${p.nome}: ${e.message.split("\n")[0]}`));
  await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 20000 }).catch(() => console.log(`AVISO ${p.nome}: alguma imagem não carregou`));
  await page.waitForTimeout(700);
  const png = await page.screenshot({ type: "png" });
  const arquivo = `${PASTA}/${p.nome}.webp`;
  const webp = await paraWebp(png);
  writeFileSync(arquivo, webp);
  if (process.env.PNG) writeFileSync(`${PASTA}/${p.nome}.png`, png);
  console.log(`ok ${arquivo} (${Math.round(webp.length / 1024)} KB)`);
  await contexto.close();
}

await browser.close();
