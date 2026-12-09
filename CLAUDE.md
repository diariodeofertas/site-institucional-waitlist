# Diário de Ofertas · site do lojista

Site de uma página (React 19 + Vite 7 + TypeScript + Tailwind v4) que apresenta o Diário de Ofertas para quem anuncia e capta o pré-cadastro dos lojistas (no código e no banco ainda se chama "lista de espera": `lista_espera`, `irParaLista()`). Publicado em `lojista.diariodeofertas.com.br`. O nome está em `MARCA` (`src/conteudo/site.ts`) e no `index.html`; nunca escreva o nome do produto direto num texto. Como rodar e onde está cada coisa: `README.md`. Lista de espera: `docs/LISTA-DE-ESPERA.md`.

O molde é o site institucional do Seja Seu Guia (`clientes/clayton-ari/demo/clayton-ari-meu-guia-site`). O produto é o do protótipo ao lado (`../diario-de-ofertas-prototipo`): leia o `CLAUDE.md` de lá para o domínio (rede, loja, campanha, destaques, cobrança).

## Design = o kit do painel + a marca

- O kit (`src/components/ui`, `src/components/charts`) e `src/lib/hooks.ts` são **cópias sem alteração** do B2B do protótipo (Clean Clinic). Não edite: se precisar de algo novo, escreva fora deles (`components/base.tsx`). Se o kit do protótipo mudar, copie de novo. `src/lib/format.ts` é a cópia sem as datas do domínio.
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
- **No celular, duas fotos nunca ficam seguidas** (pedido do Fred, 01/12/2026): se uma seção termina em foto, a próxima começa por texto. Por isso "Por que anunciar" põe o texto antes da foto no celular. Confira a página inteira em 390 px (`PARTES=1 node scripts/shot.mjs 390 1900 …`), não só a seção que mudou.
- Bloco comprido de texto vira lista que abre um por vez no celular (`useCelular()` de `lib/tela.ts` + `Accordion` do kit), como os recursos do painel.
- **Hero**: título centrado em `display`, sem palavra colorida, os dois botões e a foto do lojista em faixa larga embaixo. Sem preço (o Fred tirou as etiquetas de preço em 01/12/2026): preço só na seção `#precos`.
- Movimento: só a entrada do hero e a troca de pergunta do quiz. Nada de fade em cada seção.

## Imagens: só fotos do Unsplash

- **O site não mostra telas da plataforma em lugar nenhum** (decisão do Fred, 01/12/2026, dita duas vezes: "Não utilize imagens do app em nenhum lugar! use apenas imagens do unsplash"). Vale para o app do consumidor **e** para o painel da rede: nada de print, de moldura de aparelho ou de janela, de tela desenhada que imite a plataforma, nem na imagem de compartilhamento.
- **Os passos de "Como funciona" não levam imagem** (o Fred tirou as fotos em 01/12/2026: foto não explica passo). Foto só onde ela mostra gente e lugar: hero, por que anunciar, o painel, segmentos, quiz e chamada final.
- O que a plataforma faz é contado em texto: `PASSOS`, `RECURSOS` e `CAMINHO_CLIENTE` em `src/conteudo/site.ts`.
- **Fotos**: só `images.unsplash.com`, todas em `src/conteudo/imagens.ts`, com `w`/`h` na proporção do lugar. Valide (HTTP 200) e confira visualmente antes de usar: sem marca de terceiro, letreiro em outra língua ou logotipo aparecendo. Mostre com `Foto` de `components/base.tsx`.
- As únicas imagens que não vêm do Unsplash são o logotipo (`public/marca`) e o `public/og.jpg`, que é uma captura do topo do próprio site (`node scripts/og.mjs`).
## Conteúdo

- Textos, preços, recursos do painel e dúvidas: `src/conteudo/site.ts`. Perguntas do quiz: `src/conteudo/lista-espera.ts`. Não espalhe dados pelas seções.
- Os preços (`PRECOS`) são os do protótipo (`DEFAULT_PRICING` em `src/shared/data/mock.js`). A conta da calculadora (`custoCampanha`) é a mesma do `campaignCost()` de lá: produtos × dias × tarifa da faixa × lojas, com a tarifa arredondada ao centavo.
- Diga **"rede"** e **"loja"**, nunca "mercado" (o produto atende farmácia e cosméticos também). Quem compra é o **"cliente"** ou o **"consumidor"**.
- Não prometa o que o produto não faz: o app não vende online e não tem GPS. O lançamento é em Uberlândia, sem data, e quem faz o pré-cadastro anuncia de graça nos primeiros 30 dias (`LANCAMENTO` em `src/conteudo/site.ts`: use a constante, não escreva a cidade nem os dias direto no texto). As outras cidades vêm depois, uma de cada vez, sem ordem prometida.
- **O nome é "pré-cadastro"**, não "lista de espera" (troca do cliente em 07/12/2026). Botões: "Fazer pré-cadastro"; o último do quiz: "Concluir pré-cadastro". O cliente escreveu alguns textos com ponto de exclamação (título do painel, preços, confirmação): ficam como ele mandou.
- A pergunta da cidade completa com os municípios do IBGE (`src/conteudo/cidades.json`, gerado por `node scripts/cidades.mjs`; não edite à mão) e grava "Cidade - UF". Só aceita cidade da lista (pedido do cliente, 09/12/2026); se a lista não carregar, aceita o texto. Nenhuma pergunta do quiz é opcional. Não ponha botões de cidade de volta.
- Português do Brasil, frases curtas, sem ponto de exclamação; botões dizem a ação.

## Lista de espera

PostgreSQL + API Hono (`api/`), tudo no Railway, num serviço só: o servidor Hono serve o site (`dist/`) e a API (`/api`).

A inscrição é um **quiz**, uma pergunta por tela. Ele abre por cima da página no endereço `/pre-cadastro`. O endereço antigo, `/lista-de-espera`, já divulgado, ainda abre o quiz e vira `/pre-cadastro` ao carregar (`lib/rota-lista.ts`). Onde está cada parte:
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
