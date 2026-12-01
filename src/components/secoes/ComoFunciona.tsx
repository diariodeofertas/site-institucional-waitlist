import { PRINT, print } from "@/conteudo/imagens";
import { PASSOS } from "@/conteudo/site";
import { Container, TituloSecao } from "@/components/base";
import { useCelular } from "@/lib/tela";

/* Como funciona: três passos, cada um com um recorte do print da tela em que
   ele acontece. No computador o recorte amplia o conteúdo da tela (sem o menu
   lateral); no celular vem do print tirado na largura de celular. Assim o
   texto da tela continua legível nos dois. */

function Recorte({ nome, alt }: { nome: string; alt: string }) {
  const celular = useCelular();
  return (
    <div className="relative mt-auto aspect-[390/300] overflow-hidden border-t border-line bg-white sm:aspect-[16/10]">
      {celular ? (
        <img src={print(nome, true)} alt={alt} width={PRINT.celular.w} height={PRINT.celular.h} loading="lazy" decoding="async" className="block h-auto w-full" />
      ) : (
        /* 175% da largura, puxado para a esquerda o tamanho do menu lateral */
        <img src={print(nome)} alt={alt} width={PRINT.painel.w} height={PRINT.painel.h} loading="lazy" decoding="async" className="absolute top-0 left-0 block h-auto w-[175%] max-w-none -translate-x-[20.5%]" />
      )}
    </div>
  );
}

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-brand-tint py-16 sm:py-24">
      <Container>
        <TituloSecao rotulo="Como funciona" titulo="Da planilha de ofertas ao celular do cliente em três passos" centro />

        <ol className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PASSOS.map((p) => (
            <li key={p.n} className="flex flex-col overflow-hidden rounded-card bg-surface-2 shadow-card">
              <div className="flex items-start gap-4 p-5 sm:p-6">
                <span aria-hidden className="display inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sun text-[22px] leading-none text-sun-ink">
                  {p.n}
                </span>
                <div>
                  <h3 className="text-title-3 font-semibold text-fg">{p.titulo}</h3>
                  <p className="mt-1.5 text-body text-muted">{p.texto}</p>
                </div>
              </div>
              <Recorte nome={p.print} alt={p.alt} />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
