import type { DiagramProps } from "@/modules/visuals/components/diagrams/diagram-types";

export function CalfRaiseDiagram({ phase, variantId }: DiagramProps) {
  const isEffort = phase === "effort";

  if (variantId === "seated-dumbbells") {
    return (
      <svg
        viewBox="0 0 360 230"
        role="img"
        aria-label="Diagrama de elevación de talones sentado con mancuernas sobre rodillas"
        className="h-auto w-full"
      >
        <title>Elevación de talones sentado con mancuernas</title>
        <line x1="28" y1="196" x2="332" y2="196" stroke="var(--color-rule)" strokeWidth="2" />
        <path
          d="M114 84 L114 196 M114 140 L174 140 L174 196"
          fill="none"
          stroke="var(--color-muted)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle cx="140" cy="70" r="13" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
        <path
          d={
            isEffort
              ? "M136 84 L136 134 L188 134 L194 182 L212 194"
              : "M136 84 L136 134 L188 134 L188 194 L212 194"
          }
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dumbbell resting securely on knee */}
        <rect
          x="170"
          y="118"
          width="24"
          height="10"
          rx="3"
          fill="var(--color-accent)"
        />
        <text x="220" y="132" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
          {isEffort ? "Talones arriba" : "Mancuerna en"}
        </text>
        <text x="220" y="150" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
          {isEffort ? "1 segundo" : "las rodillas"}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label="Diagrama de elevación de talones de pie con apoyo en silla"
      className="h-auto w-full"
    >
      <title>Elevación de talones con apoyo en silla</title>
      <line x1="28" y1="196" x2="332" y2="196" stroke="var(--color-rule)" strokeWidth="2" />

      {/* Chair backrest anchor */}
      <path
        d="M126 84 L126 196 M78 138 L126 138 M78 138 L78 196"
        fill="none"
        stroke="var(--color-muted)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Standing person holding backrest with both hands */}
      <circle
        cx="176"
        cy={isEffort ? 46 : 56}
        r="12"
        fill="var(--color-paper-2)"
        stroke="var(--color-ink)"
        strokeWidth="2.5"
      />
      <path
        d={
          isEffort
            ? "M176 58 L176 122 L176 184 L196 194"
            : "M176 68 L176 130 L176 194 L198 194"
        }
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={isEffort ? "M176 74 L128 90" : "M176 84 L128 92"}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="128" cy="91" r="4.5" fill="var(--color-accent)" />

      <text x="222" y="132" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
        {isEffort ? "Sostén 1 seg" : "Apoya todo"}
      </text>
      <text x="222" y="150" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
        {isEffort ? "arriba" : "el pie"}
      </text>
    </svg>
  );
}
