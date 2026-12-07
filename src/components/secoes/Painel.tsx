import { ChartColumn, Megaphone, Sparkles, Store, Tag } from "lucide-react";
import { IMG } from "@/conteudo/imagens";
import { RECURSOS } from "@/conteudo/site";
import { useCelular } from "@/lib/tela";
import { Accordion, AccordionItem, Button, Card } from "@/components/ui";
import { Container, Foto, TituloSecao } from "@/components/base";
import { irParaLista } from "@/lib/rota-lista";

/* O painel da rede: a foto de quem monta a campanha e os cinco recursos em
   texto (conteudo/site.ts → RECURSOS). Sem telas da plataforma.

   No computador os recursos ficam todos abertos, em duas colunas. No celular
   viram uma lista que abre um por vez: abertos, somavam mais de duas telas de
   texto corrido. */

const ICONE = { campanha: Megaphone, precos: Tag, desempenho: ChartColumn, destaques: Sparkles, lojas: Store } as const;

type Recurso = (typeof RECURSOS)[number];

function Icone({ id }: { id: Recurso["id"] }) {
  const I = ICONE[id];
  return (
    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-tile bg-primary-soft text-primary">
      <I className="size-5" />
    </span>
  );
}

function Itens({ itens }: { itens: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {itens.map((t) => (
        <li key={t} className="flex items-start gap-2 text-body-2 text-fg">
          <span aria-hidden className="rastro mt-[7px] h-1 w-3 shrink-0" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Chamada() {
  return (
    <div className="flex flex-col items-start justify-center rounded-card bg-brand-tint p-5 sm:p-6">
      <p className="text-title-3 font-semibold text-fg">Quer ver o painel funcionando?</p>
      <p className="mt-1.5 text-body text-muted">Faça o pré-cadastro e nossa equipe mostra para você.</p>
      <Button variant="primary" size="lg" onClick={() => irParaLista()} className="mt-5 max-sm:w-full">
        Fazer pré-cadastro
      </Button>
    </div>
  );
}

export function Painel() {
  const celular = useCelular();
  return (
    <section id="painel" className="py-16 sm:py-24">
      <Container>
        <TituloSecao rotulo="O painel da rede" titulo="Tudo o que a sua loja precisa para anunciar, em um só lugar!" />

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Foto src={IMG.computador} alt="Lojista sorrindo enquanto trabalha no computador" className="aspect-[3/2] w-full rounded-card sm:aspect-[4/3] lg:sticky lg:top-24 lg:aspect-square" />
          </div>

          {celular ? (
            <div className="space-y-4">
              <Card padded={false} className="px-4 py-1.5">
                <Accordion initial={RECURSOS[0].id}>
                  {RECURSOS.map((r) => (
                    <AccordionItem
                      key={r.id}
                      id={r.id}
                      head={
                        <span className="flex items-center gap-3 py-1.5">
                          <Icone id={r.id} />
                          <span className="text-headline font-semibold">{r.titulo}</span>
                        </span>
                      }
                    >
                      <p className="text-body text-muted">{r.texto}</p>
                      <Itens itens={r.itens} />
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
              <Chamada />
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-x-10 gap-y-9 lg:col-span-7">
              {RECURSOS.map((r) => (
                <li key={r.id}>
                  <Icone id={r.id} />
                  <h3 className="mt-4 text-title-3 font-semibold text-fg">{r.titulo}</h3>
                  <p className="mt-1.5 text-body text-muted">{r.texto}</p>
                  <Itens itens={r.itens} />
                </li>
              ))}
              <li className="flex">
                <Chamada />
              </li>
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
