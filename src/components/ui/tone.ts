/* ---------------------------------------------------------------------------
   Tons semânticos — a única forma de dar cor a status, badge, alerta e ícone.

   primary  ação, navegação, seleção (azul em degradê)
   blue     status informativo ("Confirmado", "Ativo")
   money    EXCLUSIVO de dinheiro / resultado financeiro
   lime     variação positiva que não é dinheiro (+12%)
   amber    atenção, pendência
   red      erro, urgência, destrutivo
   purple   ações automáticas / IA
   cyan     arquivos, anexos, novidades
   yellow   destaque secundário
   neutral  inativo, arquivado, sem status
--------------------------------------------------------------------------- */

export type Tone =
  | "money"
  | "primary"
  | "blue"
  | "amber"
  | "red"
  | "purple"
  | "yellow"
  | "lime"
  | "cyan"
  | "neutral";

/** fundo suave + texto forte — badges, notas, ícones em quadradinho */
export const TONE_SOFT: Record<Tone, string> = {
  money: "bg-money-soft text-money-strong",
  primary: "bg-primary-soft text-primary-hover",
  blue: "bg-blue-soft text-blue",
  amber: "bg-amber-soft text-amber",
  red: "bg-red-soft text-red",
  purple: "bg-purple-soft text-purple",
  yellow: "bg-yellow-soft text-yellow",
  lime: "bg-lime-soft text-lime",
  cyan: "bg-cyan-soft text-cyan",
  neutral: "bg-surface-3 text-fg",
};

/** fundo cheio + texto branco */
export const TONE_SOLID: Record<Tone, string> = {
  money: "bg-money text-primary-fg",
  primary: "bg-accent-gradient text-primary-fg",
  blue: "bg-primary text-primary-fg",
  amber: "bg-amber text-primary-fg",
  red: "bg-red text-primary-fg",
  purple: "bg-purple text-primary-fg",
  yellow: "bg-yellow text-primary-fg",
  lime: "bg-lime text-primary-fg",
  cyan: "bg-cyan text-primary-fg",
  neutral: "bg-fg text-bg",
};

/** a cor pura, para SVG, bolinhas e style={{}} */
export const TONE_VAR: Record<Tone, string> = {
  money: "var(--money)",
  primary: "var(--primary)",
  blue: "var(--primary)",
  amber: "var(--amber)",
  red: "var(--red)",
  purple: "var(--purple)",
  yellow: "var(--yellow)",
  lime: "var(--lime)",
  cyan: "var(--cyan)",
  neutral: "var(--muted)",
};

/** paleta categórica dos gráficos, na ordem de uso */
export const CHART_COLORS = [
  "var(--chart-blue)",
  "var(--chart-teal)",
  "var(--chart-purple)",
  "var(--chart-yellow)",
  "var(--chart-pink)",
  "var(--chart-lime)",
  "var(--chart-sky)",
  "var(--chart-indigo)",
  "var(--chart-emerald)",
];
