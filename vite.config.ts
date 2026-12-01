import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

/* Site do lojista do Diário de Ofertas. Porta 5212 (o protótipo usa a 5173).
   No dev, /api vai para a API Hono (pnpm dev:api, porta 8788); em produção o
   mesmo servidor serve site e API. */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  server: { port: 5212, strictPort: false, proxy: { "/api": `http://localhost:${process.env.API_PORTA ?? 8788}` } },
});
