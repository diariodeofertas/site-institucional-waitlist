import { Menu } from "lucide-react";
import { SECOES } from "@/conteudo/site";
import { Button, Dropdown, IconButton, type MenuItem } from "@/components/ui";
import { Marca } from "@/components/layout";
import { Container, rolarPara } from "@/components/base";
import { irParaLista } from "@/lib/rota-lista";

/** Cabeçalho fixo: marca, âncoras das seções e a chamada para a lista de espera. */
export function Cabecalho() {
  const itensMenu: MenuItem[] = [
    ...SECOES.map((s) => ({ label: s.label, onClick: () => rolarPara(s.id) })),
    { divider: true },
    { label: "Entrar na lista de espera", onClick: () => irParaLista() },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Marca className="h-9 sm:h-10" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />

        <nav aria-label="Seções" className="hidden items-center gap-1 lg:flex">
          {SECOES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => rolarPara(s.id)}
              className="focus-ring h-9 rounded-tile px-3 text-body font-medium text-muted transition-colors hover:bg-surface hover:text-fg"
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* abaixo de 360 px o logo e o botão não cabem juntos: a chamada fica no menu */}
          <span className="contents max-[359px]:hidden">
            <Button variant="primary" onClick={() => irParaLista()}>
              Entrar na lista
            </Button>
          </span>
          <span className="lg:hidden">
            <Dropdown
              width={240}
              items={itensMenu}
              trigger={
                <IconButton label="Menu" size="lg">
                  <Menu />
                </IconButton>
              }
            />
          </span>
        </div>
      </Container>
    </header>
  );
}
