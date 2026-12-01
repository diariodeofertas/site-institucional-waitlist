import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { RECURSOS, type IdRecurso } from "@/conteudo/site";
import { cn } from "@/lib/format";
import { Button } from "@/components/ui";
import { Container, TituloSecao } from "@/components/base";
import { JanelaPainel } from "@/components/Molduras";
import { irParaLista } from "@/lib/rota-lista";

/* O painel da rede: uma aba por recurso, cada uma com o print da tela de
   verdade (conteudo/site.ts → RECURSOS). No celular as abas rolam de lado. */

export function Painel() {
  const [id, setId] = useState<IdRecurso>(RECURSOS[0].id);
  const atual = RECURSOS.find((r) => r.id === id) ?? RECURSOS[0];

  return (
    <section id="painel" className="overflow-hidden py-16 sm:py-24">
      <Container>
        <TituloSecao rotulo="O painel da rede" titulo="Tudo o que a sua loja precisa para anunciar, numa tela só" subtitulo="As telas abaixo são do painel de verdade, com dados de exemplo." />

        <div role="tablist" aria-label="Recursos do painel" className="scroll-none -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {RECURSOS.map((r) => {
            const ativo = r.id === id;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                id={`aba-${r.id}`}
                aria-selected={ativo}
                aria-controls="painel-recurso"
                onClick={() => setId(r.id)}
                className={cn(
                  "focus-ring inline-flex h-11 shrink-0 items-center rounded-full px-4 text-body font-semibold whitespace-nowrap transition-colors duration-150",
                  ativo ? "bg-accent-gradient text-primary-fg shadow-xs" : "bg-surface text-muted hover:bg-surface-hover hover:text-fg",
                )}
              >
                {r.aba}
              </button>
            );
          })}
        </div>

        <div id="painel-recurso" role="tabpanel" aria-labelledby={`aba-${atual.id}`} className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div key={atual.id} className="animate-fade-up lg:col-span-4">
            <h3 className="display text-[24px] leading-[30px] text-fg sm:text-[28px] sm:leading-[34px]">{atual.titulo}</h3>
            <p className="mt-3 text-headline font-normal text-muted">{atual.texto}</p>
            <ul className="mt-6 space-y-3">
              {atual.itens.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-body text-fg">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button variant="primary" size="lg" onClick={() => irParaLista()} iconRight={<ArrowRight className="size-5" />} className="max-sm:w-full">
                Quero usar o painel
              </Button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <JanelaPainel key={atual.id} nome={atual.print} alt={atual.alt} className="animate-fade-up" />
          </div>
        </div>
      </Container>
    </section>
  );
}
