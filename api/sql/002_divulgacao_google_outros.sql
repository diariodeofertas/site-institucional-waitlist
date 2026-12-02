-- =============================================================================
-- A pergunta "Como você divulga as ofertas hoje?" ganhou duas opções: google e
-- outros. A regra da coluna passa a aceitar as oito.
--
-- Idempotente como o 001: tira a regra (a antiga ou a desta versão) e põe de
-- novo. O arquivo roda numa transação só, então a tabela nunca fica sem a regra.
-- =============================================================================

alter table lista_espera drop constraint if exists lista_espera_divulgacao_check;

alter table lista_espera add constraint lista_espera_divulgacao_check
  check (cardinality(divulgacao) between 1 and 8
         and divulgacao <@ array['encarte', 'whatsapp', 'redes-sociais', 'google', 'radio-tv', 'site-app', 'outros', 'nao-divulga']);
