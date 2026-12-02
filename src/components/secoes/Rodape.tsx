import { ArrowRight, Mail } from "lucide-react";
import { IMG } from "@/conteudo/imagens";
import { EMPRESA, LANCAMENTO, MARCA, SECOES } from "@/conteudo/site";
import { Marca, ThemeToggle } from "@/components/layout";
import { BotaoSol, Container, Rastro, rolarPara } from "@/components/base";
import { irParaLista } from "@/lib/rota-lista";

/* A chamada final, sobre a foto do corredor, e o rodapé. */

export function ChamadaFinal() {
  return (
    <section className="relative overflow-hidden bg-brand-deep">
      <img src={IMG.corredor} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--brand-deep) 20%, color-mix(in srgb, var(--brand) 55%, transparent))" }} />
      <Container className="relative flex flex-col items-start gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <Rastro className="mb-6 h-10 w-16 items-start" />
          <h2 className="display text-[30px] leading-[36px] text-balance text-brand-fg sm:text-[40px] sm:leading-[46px]">
            Anuncie <span className="marca-traco text-sun">{LANCAMENTO.diasGratis} dias de graça</span> no lançamento em {LANCAMENTO.cidade}
          </h2>
          <p className="mt-4 text-headline font-normal text-brand-muted sm:text-title-3">Garanta a sua loja agora. Leva menos de 1 minuto e não custa nada.</p>
        </div>
        <BotaoSol onClick={() => irParaLista()} icone={<ArrowRight className="size-5" />} className="max-sm:w-full">
          Quero anunciar minha loja
        </BotaoSol>
      </Container>
    </section>
  );
}

const LINK = "focus-ring rounded-badge text-muted hover:text-fg hover:underline";

export function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid grid-cols-1 gap-8 pt-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Marca className="h-12" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
          <p className="mt-4 max-w-sm text-body text-muted">As ofertas das lojas da cidade num só app, para o cliente comparar e ir até a loja comprar.</p>
          <div className="mt-5">
            <ThemeToggle />
          </div>
        </div>
        <nav aria-label="Rodapé" className="lg:col-span-3">
          <p className="text-body font-semibold text-fg">Navegação</p>
          <ul className="mt-3 space-y-2.5 text-body">
            {SECOES.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => rolarPara(s.id)} className={LINK}>
                  {s.label}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => irParaLista()} className={LINK}>
                Lista de espera
              </button>
            </li>
          </ul>
        </nav>
        <div className="lg:col-span-4">
          <p className="text-body font-semibold text-fg">Contato</p>
          <ul className="mt-3 space-y-2.5 text-body text-muted">
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a href={`mailto:${EMPRESA.email}`} className="[overflow-wrap:anywhere] hover:text-fg hover:underline">
                {EMPRESA.email}
              </a>
            </li>
            <li>
              Quer só ver as ofertas?{" "}
              <a href={EMPRESA.siteConsumidor} className="font-medium text-fg underline underline-offset-4">
                Conheça o app
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="mt-10 flex flex-col gap-2 border-t border-line py-5 text-caption text-muted sm:flex-row sm:justify-between">
        <span>
          © {ano} {MARCA}
        </span>
        <span>Fotos: Unsplash</span>
      </Container>
    </footer>
  );
}
