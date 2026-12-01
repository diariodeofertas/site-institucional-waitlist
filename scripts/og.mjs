/* node scripts/og.mjs — gera public/og.jpg (1200 × 630), a imagem que aparece
   quando o link do site é compartilhado no WhatsApp e nas redes. É o topo do
   próprio site. Precisa do `pnpm dev` rodando (porta 5212) e do Chrome.
   Mudou o hero? Rode de novo. */
import { chromium } from "playwright-core";

const URL = process.env.URL ?? "http://localhost:5212/";
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.addInitScript(() => {
  try {
    localStorage.setItem("proto-theme", "light");
  } catch {}
});
await page.goto(URL, { waitUntil: "networkidle" });
/* do cabeçalho, só o logotipo; embaixo, a promessa e o alto da foto */
await page.addStyleTag({ content: "header nav, header button:not([aria-label*=\"voltar ao topo\"]){display:none!important} *{animation:none!important}" });
await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 20000 }).catch(() => {});
await page.waitForTimeout(400);
await page.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 86 });
console.log("ok public/og.jpg");
await browser.close();
