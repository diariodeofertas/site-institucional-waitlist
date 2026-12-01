import { ChartColumn, MapPinned, RefreshCw, Smartphone } from "lucide-react";
import { IMG } from "@/conteudo/imagens";
import { MOTIVOS } from "@/conteudo/site";
import { Container, Rastro, TituloSecao } from "@/components/base";

/* Por que anunciar: os quatro motivos (conteudo/site.ts) e a foto de quem
   compra. No celular o texto vem primeiro e a foto fecha a seção, em faixa
   deitada: o hero acabou de mostrar uma foto, e duas seguidas pesam. No
   computador a foto fica ao lado, em pé. */

const ICONE = { celular: Smartphone, "na-hora": RefreshCw, resultado: ChartColumn, loja: MapPinned } as const;

export function Motivos() {
  return (
    <section id="motivos" className="py-16 sm:py-24">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:order-2 lg:col-span-7">
          <TituloSecao rotulo="Por que anunciar" titulo="O encarte de papel acaba no lixo. O do celular vai com o cliente até a loja." />
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:mt-9 sm:grid-cols-2 sm:gap-y-7">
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

        <div className="relative mx-auto w-full pb-4 pl-4 sm:max-w-[460px] sm:pb-5 sm:pl-5 lg:order-1 lg:col-span-5 lg:max-w-none">
          <Rastro className="absolute bottom-0 left-0 h-14 w-24 items-start sm:h-16 sm:w-28" />
          <picture className="relative block overflow-hidden rounded-card bg-surface-3">
            <source media="(max-width: 639.98px)" srcSet={IMG.clienteLargo} />
            <img
              src={IMG.cliente}
              alt="Cliente escolhendo produtos com o carrinho, num corredor de supermercado"
              loading="lazy"
              decoding="async"
              className="block aspect-[3/2] w-full object-cover sm:aspect-[4/5]"
            />
          </picture>
        </div>
      </Container>
    </section>
  );
}
