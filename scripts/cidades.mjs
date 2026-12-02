/* Gera src/conteudo/cidades.json, a lista de municípios que a pergunta da cidade
   do quiz usa para completar o que a pessoa digita.
   node scripts/cidades.mjs            (baixa do IBGE)
   node scripts/cidades.mjs arquivo    (lê um JSON já baixado da mesma API)

   Fonte: API de localidades do IBGE. A lista muda muito pouco (um município novo
   a cada tantos anos); rode de novo só se faltar alguma cidade. */
import { readFile, writeFile } from "node:fs/promises";

const FONTE = "https://servicodados.ibge.gov.br/api/v1/localidades/municipios?view=nivelado";
/** as cidades em volta de Uberlândia, onde o app estreia: aparecem primeiro nas sugestões */
const REGIAO = "Triângulo Mineiro/Alto Paranaíba";

const [arquivo] = process.argv.slice(2);
const municipios = arquivo ? JSON.parse(await readFile(arquivo, "utf8")) : await (await fetch(FONTE)).json();

const ordem = (a, b) => a.localeCompare(b, "pt-BR");
const ufs = {};
const regiao = [];
for (const m of municipios) {
  (ufs[m["UF-sigla"]] ??= []).push(m["municipio-nome"]);
  if (m["mesorregiao-nome"] === REGIAO) regiao.push(m["municipio-nome"]);
}
const porUf = Object.fromEntries(
  Object.keys(ufs)
    .sort(ordem)
    .map((uf) => [uf, ufs[uf].sort(ordem)]),
);

const total = Object.values(porUf).reduce((n, lista) => n + lista.length, 0);
if (total < 5000 || !regiao.includes("Uberlândia")) throw new Error(`lista estranha: ${total} municípios, ${regiao.length} na região`);

const saida = new URL("../src/conteudo/cidades.json", import.meta.url);
await writeFile(saida, JSON.stringify({ regiao: regiao.sort(ordem), ufs: porUf }) + "\n");
console.log(`${total} municípios em ${Object.keys(porUf).length} estados, ${regiao.length} na região de Uberlândia`);
