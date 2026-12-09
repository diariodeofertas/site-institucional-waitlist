import { useId, useState } from "react";
import { ArrowRight, GalleryHorizontal, Gift, LayoutGrid } from "lucide-react";
import { LANCAMENTO, PRECOS, custoCampanha, faixaDe } from "@/conteudo/site";
import { brl, cn, plural } from "@/lib/format";
import { Badge, Button, Card, NumberInput, Slider } from "@/components/ui";
import { Container, TituloSecao } from "@/components/base";
import { irParaLista } from "@/lib/rota-lista";

/* Quanto custa: a conta da campanha de produtos (produtos × dias × tarifa ×
   lojas) numa calculadora, a tabela progressiva com a faixa da simulação em
   destaque e o preço dos destaques. Os valores vêm de PRECOS (conteudo/site.ts),
   os mesmos do protótipo. */

type CampoProps = { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; display: string };

/** Um número da simulação: régua no computador; no celular, − 123 + com o
   número digitável (arrastar a régua com o dedo era impreciso). */
function Campo({ label, value, onChange, min, max, step = 1, display }: CampoProps) {
  const id = useId();
  return (
    <>
      <div className="max-sm:hidden">
        <Slider label={label} value={value} onChange={onChange} min={min} max={max} step={step} display={display} />
      </div>
      <div className="flex items-center justify-between gap-3 sm:hidden">
        <label htmlFor={id} className="text-body font-medium text-fg">
          {label}
          <span className="block text-caption font-normal text-faint num">
            de {min} a {max}
          </span>
        </label>
        <NumberInput id={id} size="lg" integer value={value} onChange={onChange} min={min} max={max} step={step} className="w-36 shrink-0" />
      </div>
    </>
  );
}

const rotuloFaixa = (f: { de: number; ate: number | null }) => (f.ate === null ? `Acima de ${f.de - 1} produtos` : f.de === 1 ? `Até ${f.ate} produtos` : `De ${f.de} a ${f.ate} produtos`);

export function Precos() {
  const [produtos, setProdutos] = useState(40);
  const [dias, setDias] = useState(7);
  const [lojas, setLojas] = useState(1);
  const conta = custoCampanha(produtos, dias, lojas);

  return (
    <section id="precos" className="py-16 sm:py-24">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <TituloSecao
            rotulo="Quanto custa"
            titulo="Sem mensalidade. Você paga pelo que anuncia."
            subtitulo="Cada campanha depende de quantos produtos você anuncia, por quantos dias e em quantas lojas. Quanto mais produtos, mais barato fica!"
          />

          {/* o destaque do lançamento, logo abaixo do texto (pedido do cliente, 07/12/2026) */}
          <div className="mt-6 flex items-start gap-3 rounded-card bg-sun/15 p-4 ring-1 ring-sun/60">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-tile bg-sun text-sun-ink">
              <Gift className="size-5" />
            </span>
            <p className="text-body text-muted">
              <b className="block text-headline font-semibold text-fg">
                Quem faz o pré-cadastro anuncia de graça nos primeiros {LANCAMENTO.diasGratis} dias
              </b>
              <span className="mt-1 block">
                Os {LANCAMENTO.diasGratis} dias contam a partir da abertura do app em {LANCAMENTO.cidade}. Depois valem os preços da tabela, pagos por campanha, por {PRECOS.pagamento}.
              </span>
            </p>
          </div>
          <p className="mt-2 text-caption text-faint">*Valores sujeitos a alterações.</p>

          <table className="mt-8 w-full text-left text-body">
            <caption className="sr-only">Tarifa por produto, por dia, por loja, conforme o número de produtos da campanha</caption>
            <thead>
              <tr className="text-caption text-faint">
                <th scope="col" className="pb-2 font-medium">
                  Produtos na campanha
                </th>
                <th scope="col" className="pb-2 text-right font-medium">
                  Por produto, por dia
                </th>
              </tr>
            </thead>
            <tbody>
              {PRECOS.faixas.map((f, i) => {
                const ativa = i === conta.faixa.indice;
                return (
                  <tr key={f.de} className={cn("border-t border-line transition-colors", ativa && "bg-primary-soft")}>
                    <th scope="row" className={cn("py-3 pr-2 pl-3 font-medium", ativa ? "text-fg" : "text-muted")}>
                      {rotuloFaixa(f)}
                      {f.desconto > 0 && (
                        <Badge tone="lime" size="sm" className="ml-2 num">
                          −{f.desconto}%
                        </Badge>
                      )}
                    </th>
                    <td className={cn("py-3 pr-3 text-right font-semibold num", ativa ? "text-fg" : "text-muted")}>{brl(faixaDe(f.de).tarifa)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <ul className="mt-6 space-y-3">
            <li className="flex items-start gap-3 text-body text-muted">
              <GalleryHorizontal className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>
                <b className="font-semibold text-fg">Banner na home do app:</b> <span className="num">{brl(PRECOS.banner)}</span> por dia, com a arte da sua rede.
              </span>
            </li>
            <li className="flex items-start gap-3 text-body text-muted">
              <LayoutGrid className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>
                <b className="font-semibold text-fg">Vitrine na home do app:</b> <span className="num">{brl(PRECOS.vitrine)}</span> por produto, por dia.
              </span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <Card className="p-4 sm:p-6">
            <p className="text-title-3 font-semibold text-fg">Simule uma campanha de produtos</p>
            <p className="mt-1 text-body text-muted">
              <span className="max-sm:hidden">Arraste</span>
              <span className="sm:hidden">Ajuste os números</span> para ver quanto fica.
            </p>

            <div className="mt-6 space-y-6 max-sm:space-y-4">
              <Campo label="Produtos anunciados" value={produtos} onChange={setProdutos} min={5} max={200} step={5} display={plural(produtos, "produto", "produtos")} />
              <Campo label="Dias no ar" value={dias} onChange={setDias} min={1} max={30} display={plural(dias, "dia", "dias")} />
              <Campo label="Lojas em que a campanha vale" value={lojas} onChange={setLojas} min={1} max={20} display={plural(lojas, "loja", "lojas")} />
            </div>

            <div className="tile mt-6 p-4 sm:p-5">
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                <div>
                  <p className="text-body text-muted">A campanha inteira</p>
                  <p className="display mt-1 text-[36px] leading-[40px] text-money-strong num sm:text-[44px] sm:leading-[48px]" aria-live="polite">
                    {brl(conta.total)}
                  </p>
                </div>
                <div className="text-right max-sm:w-full max-sm:text-left">
                  <p className="text-body text-muted">
                    <span className="font-semibold text-fg num">{brl(conta.porDia)}</span> por dia
                  </p>
                  {conta.faixa.desconto > 0 && (
                    <p className="mt-1 text-body-2 text-muted">
                      <span className="num line-through">{brl(conta.cheio)}</span> sem o desconto de {conta.faixa.desconto}%
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-4 border-t border-line pt-3 text-body-2 text-muted num">
                {plural(produtos, "produto", "produtos")} × {plural(dias, "dia", "dias")} × {brl(conta.faixa.tarifa)} × {plural(lojas, "loja", "lojas")}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-body-2 text-muted">Sem contrato e sem valor mínimo.</p>
              <Button variant="primary" size="lg" onClick={() => irParaLista()} iconRight={<ArrowRight className="size-5" />} className="max-sm:w-full">
                Fazer pré-cadastro
              </Button>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
