import { Cabecalho } from "@/components/secoes/Cabecalho";
import { Hero } from "@/components/secoes/Hero";
import { Motivos } from "@/components/secoes/Motivos";
import { ComoFunciona } from "@/components/secoes/ComoFunciona";
import { Painel } from "@/components/secoes/Painel";
import { App } from "@/components/secoes/App";
import { Precos } from "@/components/secoes/Precos";
import { ListaEspera } from "@/components/secoes/ListaEspera";
import { Duvidas } from "@/components/secoes/Duvidas";
import { ChamadaFinal, Rodape } from "@/components/secoes/Rodape";

/* ---------------------------------------------------------------------------
   O site é uma página só. A ordem conta a história para o lojista: a promessa
   (o encarte no celular do cliente), por que anunciar, como funciona, o
   painel, o app em que a oferta aparece, quanto custa e, por fim, a lista de
   espera.
--------------------------------------------------------------------------- */

export function Inicio() {
  return (
    <div className="min-h-full bg-bg">
      <Cabecalho />
      <main>
        <Hero />
        <Motivos />
        <ComoFunciona />
        <Painel />
        <App />
        <Precos />
        <ListaEspera />
        <Duvidas />
        <ChamadaFinal />
      </main>
      <Rodape />
    </div>
  );
}
