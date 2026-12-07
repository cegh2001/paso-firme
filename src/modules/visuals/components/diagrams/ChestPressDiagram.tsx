import type { DiagramProps } from "@/modules/visuals/components/diagrams/diagram-types";

export function ChestPressDiagram({ phase, variantId }: DiagramProps) {
  const isEffort = phase === "effort";

  if (variantId === "floor-press") {
    return (
      <svg
        viewBox="0 0 360 230"
        data-testid="diagram-chest-floor"
        data-variant="floor-press"
        role="img"
        aria-label="Diagrama de press de pecho en el piso sobre colchoneta"
        className="h-auto w-full"
      >
        <title>Press de pecho en el piso</title>
        <line x1="28" y1="196" x2="332" y2="196" stroke="var(--color-rule)" strokeWidth="2" />
        {/* Mat */}
        <rect x="52" y="186" width="220" height="8" rx="3" fill="var(--color-paper-2)" stroke="var(--color-muted)" strokeWidth="1.5" />

        {/* Supine body with bent knees */}
        <circle cx="88" cy="170" r="12" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
        <path
          d="M102 178 L168 178 L198 136 L224 184"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {isEffort ? (
          <g>
            <path
              d="M126 176 L126 116"
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="115" y="108" width="22" height="8" rx="3" fill="var(--color-accent)" />
            <path
              d="M266 154 L266 106 M258 116 L266 104 L274 116"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="280" y="128" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
              Empuja al
            </text>
            <text x="280" y="146" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
              techo
            </text>
          </g>
        ) : (
          <g>
            <path
              d="M126 176 L142 184 L142 150"
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="132" y="142" width="20" height="8" rx="3" fill="var(--color-accent)" />
            <text x="230" y="114" fill="var(--color-muted)" fontSize="13.5" fontWeight="700">
              El piso frena
            </text>
            <text x="230" y="132" fill="var(--color-muted)" fontSize="13.5" fontWeight="700">
              los codos
            </text>
          </g>
        )}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 230"
      data-testid="diagram-chest-wall"
      data-variant="wall-pushup"
      role="img"
      aria-label="Diagrama de flexiones de pecho contra la pared"
      className="h-auto w-full"
    >
      <title>Flexiones de pecho contra la pared</title>
      <line x1="28" y1="196" x2="332" y2="196" stroke="var(--color-rule)" strokeWidth="2" />
      <line x1="258" y1="28" x2="258" y2="196" stroke="var(--color-muted)" strokeWidth="5" />
      <text x="266" y="44" fill="var(--color-muted)" fontSize="13" fontWeight="600">
        Pared
      </text>

      {isEffort ? (
        /* Phase 2: Pushing back to upright diagonal */
        <g>
          <circle cx="178" cy="64" r="12" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
          <path
            d="M180 78 L164 138 L152 194"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M178 94 L254 96"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="254" cy="96" r="4.5" fill="var(--color-accent)" />
          <path
            d="M126 112 L84 112 M94 104 L82 112 L94 120"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="48" y="140" fill="var(--color-accent)" fontSize="14" fontWeight="700">
            Empuja suave
          </text>
        </g>
      ) : (
        /* Phase 1: Lowering chest slowly toward wall */
        <g>
          <circle cx="204" cy="70" r="12" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
          <path
            d="M200 84 L168 140 L152 194"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M196 96 L220 112 L254 96"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="254" cy="96" r="4.5" fill="var(--color-accent)" />
          <path
            d="M84 112 L126 112 M116 104 L128 112 L116 120"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="44" y="140" fill="var(--color-accent)" fontSize="14" fontWeight="700">
            Acerca el pecho
          </text>
        </g>
      )}
    </svg>
  );
}
