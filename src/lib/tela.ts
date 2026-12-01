import { useSyncExternalStore } from "react";

/* Tamanho da tela, para as seções que mudam de formato no celular (não só de
   tamanho). O mesmo corte do `sm` do Tailwind. */

const CELULAR = "(max-width: 639.98px)";

/** true abaixo de 640 px: celular */
export function useCelular(): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const mq = window.matchMedia(CELULAR);
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    () => window.matchMedia(CELULAR).matches,
    () => false,
  );
}
