# Diário de Ofertas · site do lojista

Site de uma página que apresenta o **Diário de Ofertas** para quem anuncia (supermercados, farmácias e lojas de cosméticos) e capta a **lista de espera** dos lojistas. Vai ser publicado em **lojista.diariodeofertas.com.br**.

Segue o molde do site institucional do Seja Seu Guia (`clientes/clayton-ari/demo/clayton-ari-meu-guia-site`): React 19 + Vite 7 + TypeScript + Tailwind v4, kit de componentes copiado do app e a lista de espera num quiz que grava em PostgreSQL por uma API Hono. Aqui o kit é o **Clean Clinic** do B2B do protótipo (`../diario-de-ofertas-prototipo/src/b2b`), com as cores da marca por cima.

## Como rodar

```bash
pnpm install
pnpm dev            # http://localhost:5212
pnpm build          # typecheck + build de produção (dist/) + build da API (api/dist/)
pnpm db:local       # Postgres em memória (para a API local, sem instalar nada)
pnpm dev:api        # API Hono da lista de espera em http://localhost:8788 (lê o .env.local)
pnpm start          # depois do build: o servidor de produção (site + API), como no Railway
pnpm testar:api     # testa a API contra um Postgres em memória
pnpm prints         # tira de novo os prints da plataforma (precisa do protótipo rodando)
```

Sem configuração, a lista de espera roda em **modo demonstração** (guarda no `localStorage` do navegador, com um aviso no quiz durante o `pnpm dev`). Em produção as inscrições vão para um **PostgreSQL** por uma **API Hono** (`api/`), no mesmo servidor do site, tudo no **Railway**. Passo a passo do deploy e do desenvolvimento em [`docs/LISTA-DE-ESPERA.md`](docs/LISTA-DE-ESPERA.md); variáveis em `.env.example`.

## O que tem na página

1. **Hero**: "O encarte da sua loja, todo dia no celular do cliente", centrado, e embaixo a gôndola: a foto do lojista com três etiquetas de preço penduradas, que dizem quanto custa anunciar (lista de espera R$ 0,00, mensalidade R$ 0,00, cada produto por dia de R$ 0,33 por R$ 0,17).
2. **Por que anunciar**: quatro motivos, com a foto de quem compra.
3. **Como funciona**: cadastre a rede, monte a campanha, acompanhe o resultado. Cada passo com um recorte da tela.
4. **O painel**: cinco abas (campanha, preço e estoque, desempenho, destaques, lojas e equipe), cada uma com o print da tela.
5. **O app**: o caminho do consumidor até a loja, em quatro paradas (sem telas do app).
6. **Quanto custa**: a tabela progressiva e uma calculadora (produtos × dias × tarifa × lojas), mais o preço do banner e da vitrine.
7. **Lista de espera**, **Dúvidas**, chamada final e rodapé.

**A lista de espera é um quiz**, uma pergunta por tela, como o `/formulario` do site da Upside. Ele abre por cima da página no endereço `/lista-de-espera`, que também serve de link direto para anúncios e para os representantes mandarem pelo WhatsApp. São nove perguntas: segmento, nome da rede, quantas lojas, cidade, como divulga hoje (opcional), nome, função, e-mail e WhatsApp.

Todo botão da lista chama `irParaLista()`. Os cartões de segmento da seção da lista já abrem o quiz na segunda pergunta, com o segmento marcado.

## Onde está cada coisa

```
src/
  conteudo/        textos, preços e dúvidas (site.ts), perguntas do quiz (lista-espera.ts), fotos e prints (imagens.ts)
  lib/             lista-espera.ts (para onde vão as inscrições), rota-lista.ts (o endereço do quiz e irParaLista()),
                   validar.ts, tela.ts (celular ou não); format/hooks copiados do protótipo
  components/
    ui/ charts/    o kit Clean Clinic do protótipo, copiado sem alteração
    secoes/        uma seção por arquivo, montadas em pages/Inicio.tsx
    lista/         QuizListaEspera.tsx: o quiz (boas-vindas, perguntas, confirmação), montado em main.tsx
    Molduras.tsx   Janela e Celular: as molduras dos prints
    base.tsx       Container, TituloSecao, Foto, BotaoSol, Rastro
    layout.tsx     Logotipo, Marca, ThemeToggle
api/               servidor Hono: a API da lista de espera (/api) e o site compilado (dist/) no mesmo endereço
  src/             app.ts (rotas), banco.ts (Postgres e migrações), validar.ts, index.ts (sobe o servidor)
  sql/             a tabela lista_espera (roda sozinha a cada subida)
public/
  marca/           logos e ícones (cópias de ../diario-de-ofertas-prototipo/public/brand)
  prints/          telas do painel da rede (geradas por `pnpm prints`)
  og.jpg           imagem de compartilhamento (gerada por `node scripts/og.mjs`)
railway.json       build, start e healthcheck do Railway
scripts/           prints-plataforma.mjs, og.mjs, shot.mjs (capturas), e2e-lista.mjs (teste do quiz),
                   testar-api.ts, db-local.mjs (Postgres em memória)
docs/LISTA-DE-ESPERA.md
```

## Prints da plataforma

As telas que o site mostra são do **painel da rede** do protótipo, com os dados de exemplo dele. **O site não mostra telas do app do consumidor em lugar nenhum** (decisão de 01/12/2026): nada de print do app nem de moldura de aparelho no hero. Para tirar de novo (mudou uma tela, mudou o dado de exemplo):

```bash
# num terminal, no protótipo
cd ../diario-de-ofertas-prototipo && pnpm dev      # http://localhost:5173
# noutro, aqui
pnpm prints                                        # todos
pnpm prints painel-desempenho                      # só os que têm esse nome
```

Cada tela do painel sai em dois tamanhos, computador (`painel-x.webp`) e celular (`painel-x-cel.webp`): o site mostra a janela no computador e o aparelho no celular, para o texto da tela continuar legível em 390 px. Confira as imagens depois de gerar.

## Checagens

Com `pnpm dev` rodando:

```bash
node scripts/shot.mjs 1440 900 .shots/topo.png                  # uma tela; PARTES=1 captura a página toda, tela a tela
node scripts/shot.mjs 390 844 .shots/lista.png dark lista       # celular, tema escuro, na âncora #lista
node scripts/e2e-lista.mjs http://localhost:5212/               # o quiz de ponta a ponta (também captura cada tela)
```

## Antes de publicar: confirme com o cliente

Estes pontos vieram do protótipo ou foram supostos. Estão todos em `src/conteudo/site.ts`:

- **Preços** (`PRECOS`): R$ 0,33 por produto por dia por loja, com a tabela progressiva, banner a R$ 15,00 e vitrine a R$ 5,00 por dia. São os do protótipo (`DEFAULT_PRICING`). A página avisa que são valores de lançamento e podem mudar.
- **Contato** (`EMPRESA`): `contato@diariodeofertas.com.br` e o endereço do site do consumidor são suposições.
- **Cidades sugeridas** no quiz (`CIDADES_SUGERIDAS`): Uberlândia, Uberaba e Araguari, as que têm lojas no protótipo. O site não promete cidade nem data de abertura.
- **Política de privacidade**: o site ainda não tem. Publique uma (revisada pelo jurídico) antes de abrir a lista ao público. Veja a seção LGPD em `docs/LISTA-DE-ESPERA.md`.

## Notas

- **Fotos**: Unsplash (`images.unsplash.com`), todas em `src/conteudo/imagens.ts`, validadas (HTTP 200) e conferidas.
- **Marca**: azul-marinho `#002471`, amarelo `#FFC702` e o vermelho da etiqueta, os mesmos do app do consumidor. Títulos em Montserrat 800, como o logotipo; texto em Inter.
- **Deploy**: Railway, com um serviço (este repositório) e um PostgreSQL. Variáveis: `DATABASE_URL` e `ADMIN_SENHA`. Veja `docs/LISTA-DE-ESPERA.md`.
