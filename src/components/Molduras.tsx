import { PRINT, print } from "@/conteudo/imagens";
import { cn } from "@/lib/format";
import { useCelular } from "@/lib/tela";

/* ---------------------------------------------------------------------------
   Molduras dos prints da plataforma (public/prints, gerados por `pnpm prints`).

   Celular        um print de celular (app do consumidor, ou o painel na
                  largura de celular) dentro de um aparelho.
   Janela         um print do painel numa janela de navegador.
   JanelaPainel   a Janela no computador e no tablet; abaixo de `sm`, troca
                  sozinha para o Celular com o print -cel da mesma tela, para
                  o texto do painel continuar legível em 390 px.

   Os prints são sempre do tema claro, então as molduras têm cor fixa (não
   mudam com o tema do site).
--------------------------------------------------------------------------- */

const SOMBRA = "shadow-[0_28px_60px_-22px_rgb(0_10_40/0.55)]";

/** Aparelho com um print de celular. A largura vem do `className`; `painel` usa o print -cel de uma tela do painel. */
export function Celular({ nome, alt, painel, eager, className }: { nome: string; alt: string; painel?: boolean; eager?: boolean; className?: string }) {
  return (
    <span className={cn("block rounded-[30px] bg-[#0b1020] p-[6px]", SOMBRA, className)}>
      <span className="block overflow-hidden rounded-[24px] bg-white" style={{ aspectRatio: `${PRINT.celular.w} / ${PRINT.celular.h}` }}>
        <img
          src={print(nome, painel)}
          alt={alt}
          width={PRINT.celular.w}
          height={PRINT.celular.h}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="block h-full w-full object-cover object-top"
        />
      </span>
    </span>
  );
}

/** Janela de navegador com um print do painel. */
export function Janela({ nome, alt, eager, className }: { nome: string; alt: string; eager?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-card bg-white ring-1 ring-[#001444]/10", SOMBRA, className)}>
      <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-[#e3e6ee] bg-[#f3f5f9] px-3">
        <span className="size-2.5 rounded-full bg-[#ff6259]" />
        <span className="size-2.5 rounded-full bg-[#ffbf2f]" />
        <span className="size-2.5 rounded-full bg-[#29ce42]" />
      </div>
      <img src={print(nome)} alt={alt} width={PRINT.painel.w} height={PRINT.painel.h} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full" />
    </div>
  );
}

/** A tela do painel: janela no computador, aparelho no celular. */
export function JanelaPainel({ nome, alt, className }: { nome: string; alt: string; className?: string }) {
  const celular = useCelular();
  return (
    <div className={className}>
      {celular ? (
        <div className="flex justify-center">
          <Celular nome={nome} alt={alt} painel className="w-[76%] max-w-[290px]" />
        </div>
      ) : (
        <Janela nome={nome} alt={alt} />
      )}
    </div>
  );
}
