/* Municípios do Brasil, para completar a pergunta da cidade do quiz.

   A lista (conteudo/cidades.json, gerada por scripts/cidades.mjs a partir do
   IBGE) é um arquivo à parte, baixado só quando o quiz abre: não pesa na
   página. Se ela não chegar, o campo continua aceitando o que a pessoa digitar. */

export interface Cidade {
  nome: string;
  uf: string;
  /** o que vai para o campo e para o banco: "Uberlândia - MG" */
  rotulo: string;
  /** o nome sem acento e em minúsculas, para comparar com o que foi digitado */
  chave: string;
  /** o mesmo, com a sigla do estado: "uberlandia mg" */
  chaveCompleta: string;
  /** 0 a região de Uberlândia, onde o app estreia; 1 o resto de Minas; 2 os outros estados */
  perto: 0 | 1 | 2;
}

export interface Sugestao extends Cidade {
  /** o texto digitado é o nome inteiro da cidade (com ou sem o estado) */
  exata: boolean;
}

/** minúsculas, sem acento e sem pontuação: "Uberlândia - MG" vira "uberlandia mg" */
export const chaveDe = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

let carregando: Promise<Cidade[]> | null = null;

/** Baixa a lista uma vez só. Falhou? Devolve vazio e tenta de novo na próxima chamada. */
export function carregarCidades(): Promise<Cidade[]> {
  carregando ??= import("@/conteudo/cidades.json")
    .then(({ default: dados }) => {
      const regiao = new Set(dados.regiao);
      return Object.entries(dados.ufs).flatMap(([uf, nomes]) =>
        nomes.map((nome): Cidade => {
          const chave = chaveDe(nome);
          return { nome, uf, rotulo: `${nome} - ${uf}`, chave, chaveCompleta: `${chave} ${uf.toLowerCase()}`, perto: uf !== "MG" ? 2 : regiao.has(nome) ? 0 : 1 };
        }),
      );
    })
    .catch(() => {
      carregando = null;
      return [];
    });
  return carregando;
}

/**
 * As cidades que combinam com o que foi digitado, a partir de 2 letras. Na
 * frente vem o nome inteiro, depois as que começam com o texto, depois as que
 * têm uma palavra começando com ele; no empate, as mais perto de Uberlândia.
 */
export function buscarCidades(cidades: readonly Cidade[], digitado: string, max = 5): Sugestao[] {
  const termo = chaveDe(digitado);
  if (termo.length < 2) return [];
  const achadas: Array<{ c: Cidade; nivel: number }> = [];
  for (const c of cidades) {
    const nivel = c.chave === termo || c.chaveCompleta === termo ? 0 : c.chaveCompleta.startsWith(termo) ? 1 : c.chaveCompleta.includes(` ${termo}`) ? 2 : -1;
    if (nivel >= 0) achadas.push({ c, nivel });
  }
  return achadas
    .sort((a, b) => a.nivel - b.nivel || a.c.perto - b.c.perto || a.c.chave.localeCompare(b.c.chave) || a.c.uf.localeCompare(b.c.uf))
    .slice(0, max)
    .map(({ c, nivel }) => ({ ...c, exata: nivel === 0 }));
}

/** "Uberlândia - MG" sem o estado, para usar no meio de uma frase */
export const semEstado = (cidade: string) => cidade.replace(/ - [A-Z]{2}$/, "");
