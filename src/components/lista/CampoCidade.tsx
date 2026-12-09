import { useEffect, useMemo, useRef, useState, type InputHTMLAttributes, type KeyboardEvent } from "react";
import { MapPin } from "lucide-react";
import { buscarCidades, carregarCidades, type Cidade, type Sugestao } from "@/lib/cidades";
import { cn } from "@/lib/format";

/* O campo da pergunta da cidade: filtra os municípios enquanto a pessoa digita
   e completa com o nome certo ("Uberlândia - MG").

   As setas andam pela lista e o Enter escolhe. Se o que foi digitado já é o
   nome inteiro de uma cidade, o Enter escolhe e segue para a próxima pergunta,
   como nos outros campos de texto. Quem digita o nome inteiro e toca em
   Continuar sem escolher também fica com o nome certo. Cidade fora da lista
   não passa: o quiz mostra o erro e pede uma cidade da lista. */

const LISTA = "quiz-cidade-lista";

type Campo = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "onKeyDown" | "onBlur" | "role">;

export function CampoCidade({
  valor,
  onMudar,
  onAvancar,
  toque,
  ...campo
}: Campo & {
  valor: string;
  onMudar: (valor: string) => void;
  onAvancar: () => void;
  /** celular e tablet: escolher recolhe o teclado, para o botão Continuar aparecer */
  toque: boolean;
}) {
  const [cidades, setCidades] = useState<Cidade[] | null>(null);
  /* a lista só abre quando a pessoa digita (não ao voltar para a pergunta já respondida) */
  const [aberta, setAberta] = useState(false);
  const [ativa, setAtiva] = useState(0);
  const entrada = useRef<HTMLInputElement>(null);
  /* a escolha pelo toque tira o cursor do campo: essa saída não mexe no que foi escolhido */
  const escolheuAgora = useRef(false);

  useEffect(() => {
    let vivo = true;
    carregarCidades().then((c) => vivo && setCidades(c));
    return () => {
      vivo = false;
    };
  }, []);

  const sugestoes = useMemo(() => (aberta && cidades ? buscarCidades(cidades, valor) : []), [aberta, cidades, valor]);
  const mostra = sugestoes.length > 0;
  const marcada = Math.min(ativa, sugestoes.length - 1);

  const escolher = (c: Sugestao) => {
    onMudar(c.rotulo);
    setAberta(false);
  };

  const teclado = (ev: KeyboardEvent<HTMLInputElement>) => {
    if (!mostra || ev.nativeEvent.isComposing) return;
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      const passo = ev.key === "ArrowDown" ? 1 : -1;
      setAtiva((marcada + passo + sugestoes.length) % sugestoes.length);
    } else if (ev.key === "Enter") {
      /* sem isto o Enter enviaria o formulário com o texto pela metade */
      ev.preventDefault();
      const c = sugestoes[marcada];
      escolher(c);
      if (c.exata) onAvancar();
    } else if (ev.key === "Escape") {
      /* fecha só a lista: o Esc do quiz (que fecha tudo) não chega a rodar */
      ev.preventDefault();
      ev.stopPropagation();
      setAberta(false);
    }
  };

  /* saiu do campo com o nome inteiro de uma cidade só: fica o nome certo, com o estado */
  const aoSair = () => {
    setAberta(false);
    const escolheu = escolheuAgora.current;
    escolheuAgora.current = false;
    if (escolheu || !cidades) return;
    const exatas = buscarCidades(cidades, valor).filter((c) => c.exata);
    if (exatas.length === 1 && exatas[0].rotulo !== valor) onMudar(exatas[0].rotulo);
  };

  return (
    <div className="relative">
      <input
        {...campo}
        ref={entrada}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={mostra}
        aria-controls={LISTA}
        aria-activedescendant={mostra ? `${LISTA}-${marcada}` : undefined}
        /* o preenchimento do navegador abriria outra lista por cima desta */
        autoComplete="off"
        autoCapitalize="words"
        value={valor}
        onChange={(ev) => {
          onMudar(ev.target.value);
          setAberta(true);
          setAtiva(0);
        }}
        onKeyDown={teclado}
        onBlur={aoSair}
      />
      {mostra && (
        <ul id={LISTA} role="listbox" aria-label="Cidades" className="floating absolute inset-x-0 top-full z-10 mt-1.5 p-1">
          {sugestoes.map((c, i) => (
            <li
              key={c.rotulo}
              id={`${LISTA}-${i}`}
              role="option"
              aria-selected={i === marcada}
              /* o clique não tira o cursor do campo (e a lista não fecha antes de escolher) */
              onMouseDown={(ev) => ev.preventDefault()}
              onMouseEnter={() => setAtiva(i)}
              onClick={() => {
                escolher(c);
                if (!toque || document.activeElement !== entrada.current) return;
                escolheuAgora.current = true;
                entrada.current?.blur();
              }}
              className={cn("flex h-11 cursor-pointer items-center gap-2.5 rounded-badge px-3 text-headline font-normal text-fg", i === marcada && "bg-surface")}
            >
              <MapPin aria-hidden className="size-4 shrink-0 text-faint" />
              <span className="min-w-0 flex-1 truncate">{c.nome}</span>
              <span className="shrink-0 text-body-2 text-muted">{c.uf}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
