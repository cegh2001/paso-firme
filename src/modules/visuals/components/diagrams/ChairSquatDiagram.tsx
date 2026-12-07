import type { DiagramProps } from "@/modules/visuals/components/diagrams/diagram-types";

export function ChairSquatDiagram({ phase, variantId }: DiagramProps) {
  const isEffort = phase === "effort";
  const withDumbbell = variantId === "goblet-progression";

  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label="Diagrama de sentadilla asistida en silla apoyada contra la pared"
      className="h-auto w-full"
    >
      <title>Sentadilla asistida en silla apoyada contra la pared</title>
      {/* Floor and wall support */}
      <line x1="28" y1="196" x2="332" y2="196" stroke="var(--color-rule)" strokeWidth="2" />
      <line x1="78" y1="30" x2="78" y2="196" stroke="var(--color-rule)" strokeWidth="3" />
      <text x="86" y="46" fill="var(--color-muted)" fontSize="13" fontWeight="600">
        Pared firme
      </text>

      {/* Chair braced against wall */}
      <path
        d="M84 96 L84 196 M84 138 L142 138 L142 196"
        fill="none"
        stroke="var(--color-muted)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {isEffort ? (
        /* Phase 2: Standing up pushing through heels */
        <g>
          <circle cx="176" cy="54" r="13" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
          <path
            d="M176 68 L173 122 L166 158 L166 194 M173 122 L188 158 L188 194"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={withDumbbell ? "M176 80 L198 92" : "M176 80 L212 92"}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {withDumbbell && (
            <rect
              x="196"
              y="84"
              width="12"
              height="18"
              rx="3"
              fill="var(--color-accent)"
            />
          )}
          {/* Upward motion arrow */}
          <path
            d="M258 148 L258 76 M250 86 L258 74 L266 86"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="272" y="106" fill="var(--color-accent)" fontSize="14" fontWeight="700">
            Sube con
          </text>
          <text x="272" y="124" fill="var(--color-accent)" fontSize="14" fontWeight="700">
            talones
          </text>
        </g>
      ) : (
        /* Phase 1: Controlled sitting onto chair */
        <g>
          <circle cx="144" cy="76" r="13" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
          <path
            d="M140 90 L124 134 L168 134 L172 194"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={withDumbbell ? "M138 100 L158 110" : "M138 100 L176 108"}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {withDumbbell && (
            <rect
              x="156"
              y="102"
              width="12"
              height="18"
              rx="3"
              fill="var(--color-accent)"
            />
          )}
          {/* Downward controlled arrow */}
          <path
            d="M258 84 L258 148 M250 138 L258 150 L266 138"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="272" y="114" fill="var(--color-accent)" fontSize="14" fontWeight="700">
            Baja lento
          </text>
          <text x="272" y="132" fill="var(--color-accent)" fontSize="14" fontWeight="700">
            2–3 seg
          </text>
        </g>
      )}
    </svg>
  );
}
