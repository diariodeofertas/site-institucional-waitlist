import { IMG } from "@/conteudo/imagens";
import { LANCAMENTO, MARCA } from "@/conteudo/site";
import { Button } from "@/components/ui";
import { Container, rolarPara } from "@/components/base";
import { irParaLista } from "@/lib/rota-lista";

/* ---------------------------------------------------------------------------
   Hero: a promessa, centrada, e embaixo a foto do lojista em faixa larga.

   Só foto do Unsplash: o site não mostra telas da plataforma em lugar nenhum.
   Sem preço aqui também: a tabela fica na seção de preços.
--------------------------------------------------------------------------- */

export function Hero() {
  return (
    <section className="overflow-hidden bg-brand-tint">
      <Container className="pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto flex animate-hero flex-col items-center text-center">
          {/* no celular o selo não cabe numa linha: vira duas, uma embaixo da outra */}
          <p className="inline-flex flex-col items-center gap-x-2 gap-y-0.5 rounded-[18px] bg-surface-2 px-4 py-2 text-body-2 font-medium text-fg shadow-card sm:flex-row sm:rounded-full sm:px-3.5 sm:py-1.5">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-sun-deep opacity-70" />
                <span className="relative size-2 rounded-full bg-sun-deep" />
              </span>
              Lançamento em {LANCAMENTO.cidade} e região
            </span>
            <span className="max-sm:sr-only">·</span>
            <span className="max-sm:text-muted">Pré-cadastro aberto para lojistas</span>
          </p>

          <h1 className="display mt-6 text-[38px] leading-[42px] text-balance text-brand sm:text-[52px] sm:leading-[56px] xl:text-[60px] xl:leading-[66px] dark:text-fg">
            O encarte da sua loja, todo dia <br className="max-lg:hidden" />
            no celular do cliente
          </h1>
          <p className="mt-5 max-w-[720px] text-headline font-normal text-pretty text-muted sm:mt-6 sm:text-title-3">
            No {MARCA}, seus produtos em oferta chegam a quem mora perto da sua loja, e o cliente vai até você comprar. No painel, você monta a campanha em minutos e acompanha o alcance e o resultado de cada oferta.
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

        <picture className="mt-10 block animate-hero overflow-hidden rounded-[20px] bg-surface-3 sm:mt-14" style={{ animationDelay: "140ms" }}>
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
      </Container>
    </section>
  );
}
