import { ListChecks, MapPin, Search, Store } from "lucide-react";
import { CAMINHO_CLIENTE } from "@/conteudo/site";
import { cn } from "@/lib/format";
import { Container, TituloSecao } from "@/components/base";

/* O lado do consumidor, na faixa azul: o caminho dele da cidade até o caixa
   da loja, em quatro paradas ligadas por uma linha (de lado no computador, de
   cima para baixo no celular). Sem telas do app, de propósito: só o caminho. */

const ICONE = { cidade: MapPin, ofertas: Search, lista: ListChecks, loja: Store } as const;

export function App() {
  const ultima = CAMINHO_CLIENTE.length - 1;
  return (
    <section id="app" className="faixa-marca py-16 sm:py-24">
      <Container>
        <TituloSecao
          escuro
          rotulo="O app do consumidor"
          titulo="O caminho do cliente até a sua loja"
          subtitulo="O cliente vê a sua oferta no app e vai até a sua loja comprar. Sem venda online e sem comissão."
        />

        <ol className="mt-12 grid grid-cols-1 lg:mt-14 lg:grid-cols-4">
          {CAMINHO_CLIENTE.map((p, i) => {
            const Icone = ICONE[p.id];
            const chegada = i === ultima;
            return (
              <li key={p.id} className="relative flex gap-5 pb-10 last:pb-0 lg:block lg:pr-8 lg:pb-0">
                {/* a linha até a próxima parada */}
                {!chegada && <span aria-hidden className="absolute top-12 bottom-0 left-6 w-px -translate-x-1/2 border-l-2 border-dashed border-brand-line lg:top-6 lg:right-0 lg:bottom-auto lg:left-12 lg:h-px lg:w-auto lg:translate-x-0 lg:-translate-y-1/2 lg:border-t-2 lg:border-l-0" />}
                <span className={cn("relative inline-flex size-12 shrink-0 items-center justify-center rounded-full", chegada ? "bg-sun text-sun-ink" : "bg-brand-fg/10 text-brand-fg ring-1 ring-brand-line")}>
                  <Icone className="size-5" />
                </span>
                <div className="lg:mt-5">
                  <h3 className="text-title-3 font-semibold text-brand-fg">{p.titulo}</h3>
                  <p className="mt-1.5 max-w-[280px] text-body text-brand-muted">{p.texto}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
