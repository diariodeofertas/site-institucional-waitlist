import { PASSOS } from "@/conteudo/site";
import { Container, TituloSecao } from "@/components/base";

/* Como funciona: três passos, só número, título e texto. Sem imagem, de
   propósito: foto não explica passo nenhum (o Fred tirou em 01/12/2026). */

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-brand-tint py-16 sm:py-24">
      <Container>
        <TituloSecao rotulo="Como funciona" titulo="Das ofertas da sua loja ao celular do cliente em três passos" centro />

        <ol className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PASSOS.map((p) => (
            <li key={p.n} className="flex items-start gap-4 rounded-card bg-surface-2 p-5 shadow-card sm:p-6">
              <span aria-hidden className="display inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sun text-[22px] leading-none text-sun-ink">
                {p.n}
              </span>
              <div>
                <h3 className="text-title-3 font-semibold text-fg">{p.titulo}</h3>
                <p className="mt-1.5 text-body text-muted">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
