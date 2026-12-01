import { IMG } from "@/conteudo/imagens";
import { MARCA, etiquetasDoHero } from "@/conteudo/site";
import { brl, cn } from "@/lib/format";
import { Button } from "@/components/ui";
import { Container, rolarPara } from "@/components/base";
import { irParaLista } from "@/lib/rota-lista";

/* ---------------------------------------------------------------------------
   Hero: a promessa, centrada, e embaixo a gôndola: a foto do lojista com a
   régua de preço na borda de baixo e três etiquetas penduradas nela. As
   etiquetas dizem quanto custa anunciar, escritas como a loja escreve o preço
   dela (conteudo/site.ts → etiquetasDoHero, que sai de PRECOS).

   Sem print e sem moldura de aparelho aqui: as telas do painel ficam nas
   seções de baixo.
--------------------------------------------------------------------------- */

const ETIQUETAS = etiquetasDoHero();

/** preço como na etiqueta da gôndola: R$ pequeno, o inteiro grande, os centavos no alto */
function Preco({ valor, oferta }: { valor: number; oferta?: boolean }) {
  const [inteiro, centavos] = valor.toFixed(2).split(".");
  return (
    <p className={cn("display flex items-start text-[44px] leading-none num sm:text-[56px] lg:text-[64px]", oferta ? "text-sale" : "text-[#001952]")}>
      <span className="mt-[0.42em] mr-1 text-[0.3em]">R$</span>
      <span>{inteiro}</span>
      <span className="mt-[0.1em] text-[0.48em]">,{centavos}</span>
      <span className="sr-only"> ({brl(valor)})</span>
    </p>
  );
}

function Etiqueta({ e }: { e: (typeof ETIQUETAS)[number] }) {
  return (
    <li className="overflow-hidden rounded-t-[3px] rounded-b-[12px] bg-white shadow-[0_14px_28px_-16px_rgb(0_20_70/0.5),0_0_0_1px_rgb(0_20_70/0.08)]">
      <p className="bg-sun px-4 py-2 text-body font-semibold text-sun-ink sm:px-5">{e.nome}</p>
      <div className="flex items-end justify-between gap-4 px-4 pt-3 pb-4 sm:block sm:px-5 sm:pt-4 sm:pb-5">
        <div>
          {/* a linha do "de" existe nas três, para os preços ficarem na mesma altura */}
          <p className="text-body-2 text-[#5b6478] max-sm:empty:hidden sm:min-h-[18px]">
            {e.de !== undefined && (
              <>
                de <s className="num">{brl(e.de)}</s> por
              </>
            )}
          </p>
          <Preco valor={e.por} oferta={e.oferta} />
        </div>
        <p className="text-body-2 text-[#5b6478] max-sm:max-w-[46%] max-sm:text-right sm:mt-3 sm:text-body">{e.nota}</p>
      </div>
    </li>
  );
}

export function Hero() {
  return (
    <section className="overflow-hidden bg-brand-tint">
      <Container className="pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto flex animate-hero flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3.5 py-1.5 text-body-2 font-medium text-fg shadow-card">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-sun-deep opacity-70" />
              <span className="relative size-2 rounded-full bg-sun-deep" />
            </span>
            Lista de espera aberta para lojistas
          </p>

          <h1 className="display mt-6 text-[38px] leading-[42px] text-balance text-brand sm:text-[52px] sm:leading-[56px] xl:text-[60px] xl:leading-[66px] dark:text-fg">
            O encarte da sua loja, todo dia <br className="max-lg:hidden" />
            no celular do cliente
          </h1>
          <p className="mt-5 max-w-[720px] text-headline font-normal text-pretty text-muted sm:mt-6 sm:text-title-3">
            No {MARCA}, quem mora na sua cidade vê as ofertas das lojas num só lugar e vai até a loja comprar. Você monta a campanha no painel e acompanha quantas pessoas viram.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row [&_button]:h-12 [&_button]:px-6">
            <Button variant="primary" size="lg" onClick={() => irParaLista()} className="max-sm:w-full">
              Quero anunciar minha loja
            </Button>
            <Button size="lg" onClick={() => rolarPara("como-funciona")} className="max-sm:w-full">
              Ver como funciona
            </Button>
          </div>
        </div>

        {/* a gôndola: foto, régua de preço e as etiquetas penduradas */}
        <div className="mt-10 animate-hero sm:mt-14" style={{ animationDelay: "140ms" }}>
          <picture className="block overflow-hidden rounded-t-[20px] bg-surface-3">
            <source media="(max-width: 639.98px)" srcSet={IMG.lojistaAlto} />
            <img
              src={IMG.lojistaLargo}
              alt="Funcionário de um supermercado, de avental, levando uma caixa de tomates para o hortifruti"
              width={1800}
              height={780}
              decoding="async"
              className="block aspect-[900/760] w-full object-cover object-[50%_28%] sm:aspect-[1800/700] lg:aspect-[1800/580]"
            />
          </picture>
          <div aria-hidden className="relative z-10 h-3.5 rounded-b-[5px] border-t border-white/80 bg-[#cdd5e4] shadow-[0_3px_6px_-2px_rgb(0_20_70/0.35)]" />
          <ul aria-label="Quanto custa anunciar" className="-mt-1 grid grid-cols-1 gap-3 px-3 sm:grid-cols-3 sm:gap-5 sm:px-6 lg:gap-8 lg:px-14">
            {ETIQUETAS.map((e) => (
              <Etiqueta key={e.id} e={e} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
