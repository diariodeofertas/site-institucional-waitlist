# Diário de Ofertas · site do lojista

Site de uma página (React 19 + Vite 7 + TypeScript + Tailwind v4) que apresenta o Diário de Ofertas para quem anuncia e capta a lista de espera dos lojistas. Publicado em `lojista.diariodeofertas.com.br`. O nome está em `MARCA` (`src/conteudo/site.ts`) e no `index.html`; nunca escreva o nome do produto direto num texto. Como rodar e onde está cada coisa: `README.md`. Lista de espera: `docs/LISTA-DE-ESPERA.md`.

O molde é o site institucional do Seja Seu Guia (`clientes/clayton-ari/demo/clayton-ari-meu-guia-site`). O produto é o do protótipo ao lado (`../diario-de-ofertas-prototipo`): leia o `CLAUDE.md` de lá para o domínio (rede, loja, campanha, destaques, cobrança).

## Design = o kit do painel + a marca

- O kit (`src/components/ui`, `src/components/charts`) e `src/lib/hooks.ts` são **cópias sem alteração** do B2B do protótipo (Clean Clinic). Não edite: se precisar de algo novo, escreva fora deles (`components/base.tsx`, `Molduras.tsx`). Se o kit do protótipo mudar, copie de novo. `src/lib/format.ts` é a cópia sem as datas do domínio.
- As regras do kit valem aqui: cor só por token, escala tipográfica (`text-title-*`, `text-body`…, sem `text-sm/lg`), classes de receita (`tile`, `control`, `field`…), um `Button variant="primary"` por área, `money` só para dinheiro, Card nunca dentro de Card.
- **O que o site tem a mais** (tudo em `src/index.css`):
  - tokens da marca, que não mudam com o tema: `brand`, `brand-deep`, `brand-fg`, `brand-muted`, `brand-line`, `sun`, `sun-deep`, `sun-ink`, `sale`, e `brand-tint` (a faixa clara azulada);
  - no tema claro, o primário é o azul-marinho da marca (o painel usa o azul do kit);
  - `display`: Montserrat 800, a letra do logotipo. Só em títulos (`TituloSecao`, hero, quiz). Texto corrido continua Inter;
  - `marca-traco`: a palavra em destaque do título, em itálico com o traço amarelo do logotipo. Só na chamada final (sobre o azul);
  - `rastro` e o componente `Rastro`: as barras do rastro do carrinho do logotipo, como enfeite;
  - `faixa-marca`: a faixa azul (seção do app e chamada final; o hero é claro, em `bg-brand-tint`). Sobre ela, a ação principal é o `BotaoSol` (amarelo); texto em `text-brand-fg` e `text-brand-muted`.
- Aqui **pode** usar breakpoints (`sm:`, `md:`, `lg:`): é um site. Confira em 390 px (e 360 px) sem rolagem horizontal, e nos temas claro e escuro.
- Toque: botões e campos com pelo menos 44 px de altura no celular.
- **Hero**: título centrado em `display`, sem palavra colorida, e a gôndola embaixo (foto + régua + etiquetas de `etiquetasDoHero()`, que saem de `PRECOS`). As etiquetas têm cor fixa de papel (branco, amarelo, vermelho só no preço em oferta).
- Movimento: só a entrada do hero, a troca de aba do painel e a troca de pergunta do quiz. Nada de fade em cada seção.

## Prints e fotos

- **Nada de imagem do app do consumidor, em lugar nenhum** (decisão do Fred, 01/12/2026): nem print do app, nem tela desenhada que imite o app, nem na imagem de compartilhamento. O lado do consumidor é contado em texto (seção `#app`, o caminho do cliente). O hero não leva print nem moldura de aparelho: é a foto com as etiquetas de preço.
- **Prints**: só do **painel da rede**, telas de verdade do protótipo, em `public/prints`, geradas por `pnpm prints` (`scripts/prints-plataforma.mjs`, com o protótipo rodando na 5173). Não edite as imagens à mão nem desenhe tela falsa: mudou a tela, gere de novo e confira.
- Cada tela do painel tem a versão de computador e a de celular (`-cel`). Use `JanelaPainel` (troca sozinha) ou `Janela`/`Celular` de `components/Molduras.tsx`. As molduras têm cor fixa, porque os prints são sempre do tema claro.
- **Fotos**: só `images.unsplash.com`, todas em `src/conteudo/imagens.ts`, com `w`/`h` na proporção do lugar. Valide (HTTP 200) e confira visualmente antes de usar.

## Conteúdo

- Textos, preços, recursos do painel e dúvidas: `src/conteudo/site.ts`. Perguntas do quiz: `src/conteudo/lista-espera.ts`. Não espalhe dados pelas seções.
- Os preços (`PRECOS`) são os do protótipo (`DEFAULT_PRICING` em `src/shared/data/mock.js`). A conta da calculadora (`custoCampanha`) é a mesma do `campaignCost()` de lá: produtos × dias × tarifa da faixa × lojas, com a tarifa arredondada ao centavo.
- Diga **"rede"** e **"loja"**, nunca "mercado" (o produto atende farmácia e cosméticos também). Quem compra é o **"cliente"** ou o **"consumidor"**.
- Não prometa o que o produto não faz: o app não vende online, não tem GPS e o lançamento é por cidade, sem data.
- Português do Brasil, frases curtas, sem ponto de exclamação; botões dizem a ação.

## Lista de espera

PostgreSQL + API Hono (`api/`), tudo no Railway, num serviço só: o servidor Hono serve o site (`dist/`) e a API (`/api`).

A inscrição é um **quiz**, uma pergunta por tela. Ele abre por cima da página no endereço `/lista-de-espera`. Onde está cada parte:
- perguntas: `src/conteudo/lista-espera.ts`;
- tela: `components/lista/QuizListaEspera.tsx`, montada em `main.tsx`;
- endereço: `lib/rota-lista.ts`. Todo botão da lista chama `irParaLista()`, às vezes com o segmento; a página não tem formulário.

No fim, `src/lib/lista-espera.ts` manda para `VITE_LISTA_ESPERA_API` (`/api`, de `.env.production`) ou, sem ela, guarda no localStorage (modo demonstração); a tela só chama `entrarNaLista()`. Duas regras de segurança, no site e na API:
- e-mail repetido recebe a mesma resposta de um novo, para não revelar quem está na lista;
- texto livre passa por `semFormula()`: nada começando com `= + - @`, que vira fórmula em planilha (o banco também recusa).

Mudou uma pergunta ou opção? Atualize junto:
- `src/conteudo/lista-espera.ts` e `linhaDe()` (`src/lib/lista-espera.ts`);
- `RESPOSTAS` e `validarInscricao` em `api/src/validar.ts`;
- um novo `api/sql/00N_….sql` idempotente (não edite o `001` depois de publicado);
- as colunas do CSV em `api/src/app.ts`;
- os testes: `scripts/testar-api.ts` (confere se os ids do site e da API batem) e `scripts/e2e-lista.mjs`;
- o doc.

## Checagens antes de entregar

`pnpm build` · `pnpm testar:api` se mexer na API ou no SQL · `node scripts/e2e-lista.mjs` com o `pnpm dev` rodando (com `ADMIN_SENHA` e a API no ar, confere no Postgres) · capturas com `scripts/shot.mjs` (desktop e 390 px, claro e escuro).
