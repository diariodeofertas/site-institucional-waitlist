-- =============================================================================
-- A pergunta do segmento ganhou quatro opções: acougue, hortifruti, bebidas e
-- congelados (pedido do cliente, 07/12/2026). A regra da coluna passa a aceitar
-- as oito.
--
-- Idempotente como os anteriores: tira a regra (a do 001, que o Postgres chamou
-- de lista_espera_segmento_check, ou a desta versão) e põe de novo. O arquivo
-- roda numa transação só, então a tabela nunca fica sem a regra.
-- =============================================================================

alter table lista_espera drop constraint if exists lista_espera_segmento_check;

alter table lista_espera add constraint lista_espera_segmento_check
  check (segmento in ('supermercado', 'farmacia', 'cosmeticos', 'acougue', 'hortifruti', 'bebidas', 'congelados', 'outro'));
