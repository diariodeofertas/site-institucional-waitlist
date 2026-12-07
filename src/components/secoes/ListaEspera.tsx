import { ArrowRight } from "lucide-react";
import { IMG } from "@/conteudo/imagens";
import { LANCAMENTO, MARCA, OUTROS_SEGMENTOS, SEGMENTOS_SITE } from "@/conteudo/site";
import { irParaLista } from "@/lib/rota-lista";
import { cn } from "@/lib/format";
import { Container, Foto, TituloSecao } from "@/components/base";
import { ListaBeneficios } from "@/components/lista/QuizListaEspera";

/* ---------------------------------------------------------------------------
   Pré-cadastro (#lista). A inscrição é um quiz, uma pergunta por vez, que
   abre por cima da página em /pre-cadastro (components/lista/QuizListaEspera.tsx).
   Aqui fica a primeira pergunta, o segmento: escolher já abre o quiz na
   segunda, com a resposta marcada. Os três segmentos do painel levam foto; os
   outros (OUTROS_SEGMENTOS) ficam em cartões pequenos, só com texto.

   Os botões das outras seções também abrem o quiz, por irParaLista()
   (lib/rota-lista.ts).
--------------------------------------------------------------------------- */

const ALT = {
  supermercado: "Corredor de supermercado com as gôndolas cheias",
  farmacia: "Farmacêutica pegando um medicamento na prateleira",
  cosmeticos: "Loja de cosméticos com os expositores cheios de produtos",
} as const;

export function ListaEspera() {
  return (
    <section id="lista" className="bg-brand-tint py-16 sm:py-24">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <TituloSecao
            rotulo="Pré-cadastro"
            titulo={
              <>
                Faça o <span className="whitespace-nowrap">pré-cadastro</span> da sua loja
              </>
            }
            subtitulo={`O ${MARCA} está chegando em ${LANCAMENTO.cidade} e região. Responda algumas perguntas rápidas, faça o pré-cadastro e anuncie de graça nos primeiros ${LANCAMENTO.diasGratis} dias.`}
          />
          <ListaBeneficios className="mt-7" />
        </div>

        <div className="lg:col-span-8">
          <p className="text-title-3 font-semibold text-fg">Para começar, qual é o segmento da sua loja?</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {SEGMENTOS_SITE.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => irParaLista({ segmento: s.id })}
                className="group focus-ring flex overflow-hidden rounded-card bg-surface-2 text-left shadow-card transition-shadow duration-150 hover:shadow-sidebar max-sm:items-stretch sm:flex-col"
              >
                <Foto src={IMG[s.id]} alt={ALT[s.id]} className="w-[34%] shrink-0 sm:aspect-[9/7] sm:w-full" />
                <span className="flex min-w-0 flex-1 flex-col p-4">
                  <span className="text-headline font-semibold text-fg">{s.titulo}</span>
                  <span className="mt-1 text-body-2 text-muted">{s.texto}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-body font-semibold text-primary">
                    Fazer pré-cadastro <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {OUTROS_SEGMENTOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => irParaLista({ segmento: s.id })}
                className={cn(
                  "group focus-ring control flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-control-hover",
                  /* "outro segmento" fecha a lista, na largura toda */
                  s.id === "outro" && "sm:col-span-2",
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-body font-semibold text-fg">{s.titulo}</span>
                  <span className="mt-0.5 block text-body-2 text-muted">{s.texto}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted transition-[color,translate] duration-150 group-hover:translate-x-0.5 group-hover:text-fg" />
              </button>
            ))}
          </div>
          <p className="mt-4 text-body-2 text-muted">Leva menos de 1 minuto. Usamos seus dados só para falar do lançamento.</p>
        </div>
      </Container>
    </section>
  );
}
