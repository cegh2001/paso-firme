import type { DiagramProps } from "@/modules/visuals/components/diagrams/diagram-types";

export function ShoulderPressDiagram({ phase }: DiagramProps) {
  const isEffort = phase === "effort";

  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label="Diagrama de press de hombros sentado con agarre neutro"
      className="h-auto w-full"
    >
      <title>Press de hombros sentado con agarre neutro</title>
      <line x1="28" y1="196" x2="332" y2="196" stroke="var(--color-rule)" strokeWidth="2" />

      {/* Chair */}
      <path
        d="M118 82 L118 196 M118 140 L178 140 L178 196"
        fill="none"
        stroke="var(--color-muted)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Seated torso & legs (full backrest support) */}
      <circle cx="144" cy="70" r="13" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
      <path
        d="M138 84 L138 136 L186 136 L190 194"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {isEffort ? (
        /* Phase 2: Pressed up without locking elbows */
        <g>
          <path
            d="M142 94 L152 62 L152 38"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="142" y="30" width="20" height="8" rx="3" fill="var(--color-accent)" />
          <path
            d="M236 112 L236 44 M228 54 L236 42 L244 54"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="252" y="72" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
            Empuja sin
          </text>
          <text x="252" y="90" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
            trabar codos
          </text>
        </g>
      ) : (
        /* Phase 1: Neutral grip at shoulder height */
        <g>
          <path
            d="M142 94 L158 104 L162 80"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="152" y="72" width="20" height="8" rx="3" fill="var(--color-accent)" />
          <text x="208" y="88" fill="var(--color-muted)" fontSize="13.5" fontWeight="700">
            Palmas frente
          </text>
          <text x="208" y="106" fill="var(--color-muted)" fontSize="13.5" fontWeight="700">
            a frente
          </text>
        </g>
      )}
    </svg>
  );
}
