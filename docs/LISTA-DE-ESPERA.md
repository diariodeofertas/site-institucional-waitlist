# Pré-cadastro (lista de espera): onde as inscrições ficam salvas

As inscrições vão para um **PostgreSQL**, por uma **API em Hono** que roda no mesmo servidor do site. Tudo fica no **Railway**: um serviço com este repositório (site + API) e um banco PostgreSQL.

```
navegador ── POST /api/lista-espera ──▶ servidor Hono (api/) ──▶ PostgreSQL (tabela lista_espera)
          ◀──────── o site (dist/) ──────────┘
```

Site e API no mesmo endereço: não precisa de CORS nem de um segundo repositório. Se um dia o site for para outro lugar, a API continua igual (aí é só liberar CORS para o domínio do site).

## O quiz

A inscrição é um quiz, uma pergunta por tela. Ele tem endereço próprio, `/pre-cadastro` (o antigo `/lista-de-espera` ainda funciona e redireciona):
- quando alguém clica num botão da lista, abre por cima da página;
- serve de link direto para anúncios e para o WhatsApp (`https://lojista.diariodeofertas.com.br/pre-cadastro?utm_source=instagram&utm_campaign=lancamento`);
- o Voltar do navegador e o Esc fecham o quiz, e abrir de novo continua de onde a pessoa parou.

| # | Pergunta | Tipo |
|---|---|---|
| 1 | Segmento da loja | escolha |
| 2 | Nome da rede ou da loja | texto |
| 3 | Quantas lojas a rede tem | escolha |
| 4 | Cidade (completa com os municípios do IBGE enquanto a pessoa digita e grava "Cidade - UF"; só aceita cidade da lista) | texto |
| 5 | Como divulga as ofertas hoje (tem "Outros" e "Ainda não divulgo") | várias, obrigatória |
| 6 | Nome de quem responde | texto |
| 7 | Função na loja | escolha |
| 8 | E-mail | e-mail |
| 9 | WhatsApp | telefone, obrigatório |

Escolha única avança sozinha. No computador, Enter confirma e as letras A, B, C… escolhem a opção. Os cartões de segmento da seção da lista abrem o quiz na segunda pergunta, com o segmento marcado. Onde está cada parte:
- perguntas, textos e opções: `src/conteudo/lista-espera.ts`;
- a tela: `src/components/lista/QuizListaEspera.tsx`;
- o endereço e o `irParaLista()`: `src/lib/rota-lista.ts`.

## O que é gravado

`rede`, `segmento`, `lojas`, `cidade`, `divulgacao`, `nome`, `cargo`, `email` (em minúsculas), `whatsapp`, a origem da visita (`utm_source`, `utm_medium`, `utm_campaign`, lidos do link) e `criado_em`.

Use links com UTM para saber de onde veio cada loja. Para os representantes, um link por pessoa resolve: `https://lojista.diariodeofertas.com.br/pre-cadastro?utm_source=representante&utm_campaign=joao`. O convite por WhatsApp da tela de confirmação já vem com `utm_source=convite`.

As respostas de escolha ficam como códigos curtos, fáceis de filtrar na planilha:

| Coluna | Valores |
|---|---|
| `segmento` | `supermercado`, `farmacia`, `cosmeticos`, `acougue`, `hortifruti`, `bebidas`, `congelados`, `outro` (os quatro novos vêm do `003_segmentos_novos.sql`) |
| `lojas` | `1`, `2-5`, `6-20`, `mais-20` |
| `divulgacao` | `encarte`, `whatsapp`, `redes-sociais`, `google`, `radio-tv`, `site-app`, `outros`, `nao-divulga` (lista no banco; no CSV, separadas por vírgula) |
| `cargo` | `dono`, `gerente`, `marketing`, `outro` |

A tabela está em `api/sql/001_lista_espera.sql`. A API roda os arquivos dessa pasta, em ordem, toda vez que sobe (todos podem rodar de novo sem mudar nada), então não existe passo manual de criar nem de alterar tabela. O `002_divulgacao_google_outros.sql` troca a regra da coluna `divulgacao` para aceitar `google` e `outros`. Para a próxima mudança, crie um `003_….sql` também idempotente.

A coluna `cidade` guarda "Cidade - UF" (`Uberlândia - MG`) quando a pessoa escolhe da lista. As inscrições anteriores a essa mudança têm só o nome da cidade, como foi digitado.

## A API

| Rota | O que faz |
|---|---|
| `GET /api/saude` | responde `{"ok":true}` se o banco responde (o Railway usa como healthcheck) |
| `POST /api/lista-espera` | grava a inscrição. `204` para nova **e** para repetida; `400` com o motivo se algo estiver inválido; `429` se o mesmo IP passar do limite |
| `GET /api/lista-espera.csv` | baixa a lista inteira. O navegador pede usuário e senha (`ADMIN_USUARIO` / `ADMIN_SENHA`). Separado por `;` e com acentos certos: abre direto no Excel |

Proteções:
- **Validação:** as mesmas regras do quiz, repetidas na API, porque a API é pública. As respostas de escolha só aceitam os códigos da tabela acima (`RESPOSTAS` em `api/src/validar.ts`), e o banco recusa qualquer outro.
- **E-mail repetido:** é ignorado, com a mesma resposta de uma inscrição nova. Assim ninguém descobre quem já está na lista.
- **Sem fórmula:** textos que começam com `=`, `+`, `-` ou `@` são limpos na API, e o banco recusa mesmo gravação direta. Assim o CSV não vira fórmula no Excel ou no Google Planilhas.
- **Limite por IP:** 10 inscrições a cada 10 minutos (`LIMITE_POR_IP`), corpo de até 8 KB e cabeçalhos de segurança.
- **Armadilha para robôs:** um campo invisível no quiz. Quem preenche recebe a confirmação e nada é gravado.

## Deploy no Railway

1. **New Project → Deploy from GitHub repo** → escolha este repositório. O Railway lê o `railway.json`: build `pnpm build` (site + API), start `node api/dist/index.js` e healthcheck em `/api/saude`.
2. No mesmo projeto: **+ New → Database → PostgreSQL**.
3. No serviço do site, aba **Variables**:
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}` (referência ao banco, pela rede interna do Railway)
   - `ADMIN_SENHA` = uma senha forte (libera o CSV; sem ela, a rota fica desligada)
   - `ADMIN_USUARIO` (opcional, padrão `admin`) e `LIMITE_POR_IP` (opcional, padrão 10)
4. **Settings → Networking → Custom Domain** → `lojista.diariodeofertas.com.br`. O Railway mostra o registro CNAME para criar no DNS do domínio `diariodeofertas.com.br`.
5. Abra o domínio, faça uma inscrição de teste e baixe a lista em `https://lojista.diariodeofertas.com.br/api/lista-espera.csv`.

Para ver os dados sem baixar nada: no Railway, abra o serviço do PostgreSQL → aba **Data** → tabela `lista_espera`. Guarde o CSV de tempos em tempos, ou configure backup do banco, para não depender de um lugar só.

## Desenvolver no computador

Não precisa instalar Postgres: o `pnpm db:local` sobe um Postgres em memória (PGlite) que fala o protocolo do Postgres. Os dados somem quando ele para.

```bash
cp .env.example .env.local      # e preencha ADMIN_SENHA
pnpm db:local                   # Postgres em memória na porta 54321
pnpm dev:api                    # API na porta 8788 (lê o .env.local)
pnpm dev                        # site na 5212; o Vite repassa /api para a 8788
```

Sem `.env.local`, o `pnpm dev` roda em **modo demonstração**: as inscrições ficam só no `localStorage` do navegador, e o quiz avisa com o selo "Modo demonstração" no alto.

Para simular o Railway inteiro, rode `pnpm build` e depois `node api/dist/index.js`, com as mesmas variáveis: o servidor serve o site e a API na porta 8788.

No **Git Bash**, não passe `VITE_LISTA_ESPERA_API=/api` na linha de comando: ele troca `/api` por `C:/Program Files/Git/api`. Use o `.env.local` (ou o PowerShell).

## Testes

```bash
pnpm testar:api                                   # a API contra um Postgres em memória: gravação, respostas do quiz, repetido, fórmula, validação, limite, CSV
ADMIN_SENHA=… node scripts/e2e-lista.mjs http://localhost:8788/   # o quiz no navegador, conferindo no CSV o que o Postgres gravou
```

## LGPD

O quiz pede só o necessário para o comercial chamar a loja no lançamento, e nenhuma pergunta pode ser pulada. O site não tem política de privacidade publicada: inclua uma (revisada pelo jurídico) antes de abrir a lista ao público, com o link no rodapé e na última pergunta do quiz. Pedidos de exclusão chegam no e-mail de `EMPRESA` (`src/conteudo/site.ts`; confirme o endereço com o cliente). Para atender, apague a linha pela aba **Data** do Postgres no Railway.
