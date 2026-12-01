import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/format";

/* Peças comuns das seções: contêiner, título de seção, foto, o botão amarelo
   das faixas azuis e o rastro do carrinho do logotipo. */

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)}>{children}</div>;
}

/**
 * Título de seção, na letra do logotipo. `rotulo` só quando diz algo que o
 * título não diz. `escuro` é para as faixas azuis da marca.
 */
export function TituloSecao({
  rotulo,
  titulo,
  subtitulo,
  escuro,
  centro,
  className,
}: {
  rotulo?: ReactNode;
  titulo: ReactNode;
  subtitulo?: ReactNode;
  escuro?: boolean;
  centro?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", centro && "mx-auto text-center", className)}>
      {rotulo && (
        <p className={cn("mb-3 inline-flex items-center gap-2 text-body-2 font-semibold uppercase", escuro ? "text-sun" : "text-primary")}>
          <span aria-hidden className="rastro h-1.5 w-6" />
          {rotulo}
        </p>
      )}
      <h2 className={cn("display text-[28px] leading-[34px] text-balance sm:text-[38px] sm:leading-[44px]", escuro ? "text-brand-fg" : "text-fg")}>{titulo}</h2>
      {subtitulo && <p className={cn("mt-3 text-headline font-normal text-pretty sm:text-title-3", escuro ? "text-brand-muted" : "text-muted")}>{subtitulo}</p>}
    </div>
  );
}

/** Foto que preenche o lugar dela (dê a proporção no `className`, ex.: aspect-[4/3]). */
export function Foto({ src, alt, eager, className }: { src: string; alt: string; eager?: boolean; className?: string }) {
  return (
    <span className={cn("block overflow-hidden bg-surface-3", className)}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />
    </span>
  );
}

/**
 * O botão amarelo: a chamada para a lista de espera sobre as faixas azuis
 * (sobre fundo claro, use o Button primary do kit). Um por faixa.
 */
export function BotaoSol({ children, icone, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { icone?: ReactNode }) {
  return (
    <button
      type="button"
      {...rest}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-tile bg-sun px-5 text-headline font-semibold whitespace-nowrap text-sun-ink shadow-xs transition-[filter,transform] duration-150 select-none hover:brightness-105 active:translate-y-px",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun",
        className,
      )}
    >
      {children}
      {icone}
    </button>
  );
}

/** O rastro do carrinho do logotipo: quatro barras, do amarelo ao laranja. Só enfeite. */
export function Rastro({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none flex flex-col items-end gap-[14%]", className)}>
      <span className="rastro h-[14%] w-[62%]" />
      <span className="rastro h-[14%] w-full" />
      <span className="rastro h-[14%] w-[78%]" />
      <span className="rastro h-[14%] w-[52%]" />
    </span>
  );
}

export function rolarPara(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
