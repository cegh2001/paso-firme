import type { DiagramProps } from "@/modules/visuals/components/diagrams/diagram-types";

export function BicepsCurlDiagram({ phase }: DiagramProps) {
  const isEffort = phase === "effort";

  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label="Diagrama de curl de bíceps sentado con espalda recta"
      className="h-auto w-full"
    >
      <title>Curl de bíceps sentado</title>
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

      {/* Seated torso and legs */}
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
        /* Phase 2: Curled toward shoulders */
        <g>
          <path
            d="M140 94 L144 128 L164 102"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="156" y="94" width="18" height="8" rx="3" fill="var(--color-accent)" />
          <path
            d="M236 144 L236 94 M228 104 L236 92 L244 104"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="252" y="114" fill="var(--color-accent)" fontSize="12" fontWeight="600">
            Codo pegado
          </text>
          <text x="252" y="130" fill="var(--color-accent)" fontSize="12" fontWeight="600">
            al costado
          </text>
        </g>
      ) : (
        /* Phase 1: Slow 2-3s lowering */
        <g>
          <path
            d="M140 94 L144 128 L148 164"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="140" y="164" width="18" height="8" rx="3" fill="var(--color-accent)" />
          <path
            d="M236 94 L236 144 M228 134 L236 146 L244 134"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="252" y="116" fill="var(--color-accent)" fontSize="12" fontWeight="600">
            Baja en
          </text>
          <text x="252" y="132" fill="var(--color-accent)" fontSize="12" fontWeight="600">
            2–3 seg
          </text>
        </g>
      )}
    </svg>
  );
}
