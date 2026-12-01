-- =============================================================================
-- Lista de espera do site do lojista (Diário de Ofertas).
--
-- A API (api/src) roda todos os arquivos desta pasta, em ordem, toda vez que
-- sobe. Por isso tudo aqui é idempotente (if not exists): rodar de novo não
-- muda nada. Mudança nova? Crie o 002_… também idempotente.
--
-- As regras abaixo repetem as da API de propósito: mesmo que alguém grave
-- direto no banco, nenhum campo começa com = + - @ (nem tab/CR), então o CSV
-- exportado não vira fórmula no Excel ou no Google Planilhas.
--
-- Os valores aceitos em segmento, lojas, divulgacao e cargo são os ids das
-- opções em src/conteudo/lista-espera.ts (e de RESPOSTAS em api/src/validar.ts).
-- =============================================================================

create table if not exists lista_espera (
  id           bigint generated always as identity primary key,
  criado_em    timestamptz not null default now(),

  -- a loja
  rede         text not null check (char_length(rede) between 2 and 120 and rede !~ '^[=+@\t\r-]'),
  segmento     text not null check (segmento in ('supermercado', 'farmacia', 'cosmeticos', 'outro')),
  lojas        text check (lojas in ('1', '2-5', '6-20', 'mais-20')),
  cidade       text not null check (char_length(cidade) between 2 and 120 and cidade !~ '^[=+@\t\r-]'),
  divulgacao   text[] check (cardinality(divulgacao) between 1 and 6
                             and divulgacao <@ array['encarte', 'whatsapp', 'redes-sociais', 'radio-tv', 'site-app', 'nao-divulga']),

  -- quem respondeu (o comercial chama pelo WhatsApp)
  nome         text not null check (char_length(nome) between 2 and 120 and nome !~ '^[=+@\t\r-]'),
  cargo        text check (cargo in ('dono', 'gerente', 'marketing', 'outro')),
  email        text not null check (email = lower(email) and char_length(email) <= 254 and email ~ '^[^@\s=+@\t\r-][^@\s]*@[^@\s]+\.[^@\s]{2,}$'),
  whatsapp     text not null check (char_length(whatsapp) <= 20 and whatsapp !~ '^[=+@\t\r-]'),

  -- de onde a visita veio (lido do link)
  utm_source   text check (char_length(utm_source) <= 100 and utm_source !~ '^[=+@\t\r-]'),
  utm_medium   text check (char_length(utm_medium) <= 100 and utm_medium !~ '^[=+@\t\r-]'),
  utm_campaign text check (char_length(utm_campaign) <= 100 and utm_campaign !~ '^[=+@\t\r-]'),

  -- cada e-mail entra uma vez só (a API ignora o repetido sem avisar)
  constraint lista_espera_email_unico unique (email)
);

comment on table lista_espera is 'Inscrições da lista de espera do site do lojista (lojista.diariodeofertas.com.br).';

create index if not exists lista_espera_criado_em on lista_espera (criado_em desc);
create index if not exists lista_espera_cidade on lista_espera (lower(cidade));
