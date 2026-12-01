import { ChartColumn, MapPinned, RefreshCw, Smartphone } from "lucide-react";
import { IMG } from "@/conteudo/imagens";
import { MOTIVOS } from "@/conteudo/site";
import { Container, Foto, Rastro, TituloSecao } from "@/components/base";

/* Por que anunciar: a foto de quem compra e os quatro motivos (conteudo/site.ts). */

const ICONE = { celular: Smartphone, "na-hora": RefreshCw, resultado: ChartColumn, loja: MapPinned } as const;

export function Motivos() {
  return (
    <section id="motivos" className="py-16 sm:py-24">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto w-full max-w-[460px] pb-5 pl-5 lg:col-span-5 lg:max-w-none">
          <Rastro className="absolute bottom-0 left-0 h-16 w-28 items-start" />
          <Foto src={IMG.cliente} alt="Cliente escolhendo produtos com o carrinho, num corredor de supermercado" className="relative aspect-[4/5] w-full rounded-card" />
        </div>

        <div className="lg:col-span-7">
          <TituloSecao rotulo="Por que anunciar" titulo="O encarte de papel acaba no lixo. O do celular vai com o cliente até a loja." />
          <ul className="mt-9 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
            {MOTIVOS.map((m) => {
              const Icone = ICONE[m.id];
              return (
                <li key={m.id} className="flex items-start gap-3.5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-tile bg-primary-soft text-primary">
                    <Icone className="size-5" />
                  </span>
                  <span>
                    <span className="block text-headline font-semibold text-fg">{m.titulo}</span>
                    <span className="mt-1 block text-body text-muted">{m.texto}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
