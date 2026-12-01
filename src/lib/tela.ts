import { useSyncExternalStore } from "react";

/* Tamanho da tela, para montar só a versão que aparece (e não baixar o print
   de computador num celular). Os mesmos cortes do Tailwind. */

function useMedia(consulta: string): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const mq = window.matchMedia(consulta);
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    () => window.matchMedia(consulta).matches,
    () => false,
  );
}

/** true abaixo do `sm` do Tailwind (640 px): celular */
export const useCelular = () => useMedia("(max-width: 639.98px)");
