import { useEffect, useSyncExternalStore } from "react";
import type { Segmento } from "@/conteudo/lista-espera";

/* ---------------------------------------------------------------------------
   O quiz do pré-cadastro tem endereço próprio, /pre-cadastro (como o
   /formulario do site da Upside). O endereço antigo, /lista-de-espera, ainda
   abre o quiz: o link já foi divulgado, e ele vira /pre-cadastro ao carregar. Dá para pôr o link direto num anúncio ou
   mandar pelo WhatsApp, e o Voltar do navegador fecha o quiz. Ele abre por
   cima da página e mantém a query (utm_source…), para a inscrição saber de
   onde a pessoa veio.

   irParaLista()                            boas-vindas do quiz
   irParaLista({ segmento: "farmacia" })    segmento já respondido: começa na 2ª pergunta
--------------------------------------------------------------------------- */

export const CAMINHO_LISTA = "/pre-cadastro";
const CAMINHO_ANTIGO = "/lista-de-espera";

if (window.location.pathname.replace(/\/+$/, "") === CAMINHO_ANTIGO) {
  window.history.replaceState(window.history.state, "", CAMINHO_LISTA + window.location.search + window.location.hash);
}

export interface AbrirLista {
  segmento?: Segmento;
}

const ABRIR = "lista-espera:abrir";
const MUDOU = "lista-espera:rota";

const naLista = () => window.location.pathname.replace(/\/+$/, "") === CAMINHO_LISTA;

export function irParaLista(opcoes: AbrirLista = {}) {
  /* primeiro o aviso (o quiz se prepara), depois o endereço (o quiz aparece): uma renderização só */
  window.dispatchEvent(new CustomEvent<AbrirLista>(ABRIR, { detail: opcoes }));
  if (naLista()) return;
  window.history.pushState({ lista: true }, "", CAMINHO_LISTA + window.location.search);
  window.dispatchEvent(new Event(MUDOU));
}

export function fecharLista() {
  if (!naLista()) return;
  /* abriu por um botão da página: volta no histórico, e o Voltar do navegador continua certo */
  if (window.history.state?.lista) {
    window.history.back();
    return;
  }
  /* entrou direto pelo link: a página inicial toma o lugar do quiz */
  window.history.replaceState(null, "", "/" + window.location.search);
  window.dispatchEvent(new Event(MUDOU));
}

function assinar(avisar: () => void) {
  window.addEventListener("popstate", avisar);
  window.addEventListener(MUDOU, avisar);
  return () => {
    window.removeEventListener("popstate", avisar);
    window.removeEventListener(MUDOU, avisar);
  };
}

/** true enquanto o endereço é /pre-cadastro */
export function useListaAberta(): boolean {
  return useSyncExternalStore(assinar, naLista, () => false);
}

/** chamado a cada irParaLista(), com o segmento pedido */
export function useAoAbrirLista(fn: (opcoes: AbrirLista) => void) {
  useEffect(() => {
    const ouvir = (e: Event) => fn((e as CustomEvent<AbrirLista>).detail ?? {});
    window.addEventListener(ABRIR, ouvir);
    return () => window.removeEventListener(ABRIR, ouvir);
  }, [fn]);
}
