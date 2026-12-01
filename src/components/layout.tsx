import { Moon, Sun } from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/format";
import { MARCA } from "@/conteudo/site";

/* ---------------------------------------------------------------------------
   Logotipo, Marca e ThemeToggle.
--------------------------------------------------------------------------- */

/**
 * Logotipo (public/marca, cópias do protótipo): azul no tema claro, branco no
 * escuro. `claro` força a versão branca, para as faixas azuis da marca. A
 * altura vem do `className` (ex.: `h-8 sm:h-9`) e a largura segue o desenho.
 */
export function Logotipo({ claro, className }: { claro?: boolean; className?: string }) {
  return (
    <span role="img" aria-label={MARCA} className={cn("inline-flex shrink-0", className)} style={{ aspectRatio: "720 / 246" }}>
      {claro ? (
        <img src="/marca/logo-dark.png" alt="" aria-hidden className="h-full w-full" />
      ) : (
        <>
          <img src="/marca/logo.png" alt="" aria-hidden className="h-full w-full dark:hidden" />
          <img src="/marca/logo-dark.png" alt="" aria-hidden className="hidden h-full w-full dark:block" />
        </>
      )}
    </span>
  );
}

/** O logotipo como botão que volta ao topo. */
export function Marca({ onClick, claro, className }: { onClick?: () => void; claro?: boolean; className?: string }) {
  return (
    <button type="button" onClick={onClick} className="focus-ring inline-flex shrink-0 rounded-tile" aria-label={`${MARCA}, voltar ao topo`}>
      <Logotipo claro={claro} className={className} />
    </button>
  );
}

/** Claro ou escuro (o mesmo do painel). */
export function ThemeToggle() {
  const { theme, setTheme } = useApp();
  return (
    <div className="inline-flex items-center gap-0.5 rounded-full bg-surface-3 p-[3px]" role="radiogroup" aria-label="Tema">
      {(["light", "dark"] as const).map((t) => (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={theme === t}
          onClick={() => setTheme(t)}
          aria-label={t === "light" ? "Tema claro" : "Tema escuro"}
          className={cn(
            "focus-ring inline-flex size-8 items-center justify-center rounded-full transition-colors duration-150",
            theme === t ? "bg-surface-2 text-fg shadow-card" : "text-muted hover:text-fg",
          )}
        >
          {t === "light" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
      ))}
    </div>
  );
}
