import type { DiagramProps } from "@/modules/visuals/components/diagrams/diagram-types";

export function OneArmRowDiagram({ phase }: DiagramProps) {
  const isEffort = phase === "effort";

  return (
    <svg
      viewBox="0 0 360 230"
      role="img"
      aria-label="Diagrama de remo a un brazo apoyado en silla estable"
      className="h-auto w-full"
    >
      <title>Remo a un brazo con apoyo</title>
      <line x1="28" y1="196" x2="332" y2="196" stroke="var(--color-rule)" strokeWidth="2" />

      {/* Support chair */}
      <path
        d="M92 92 L92 196 M92 138 L148 138 L148 196"
        fill="none"
        stroke="var(--color-muted)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Braced torso and legs */}
      <circle cx="170" cy="84" r="12" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="2.5" />
      <path
        d="M180 94 L224 114 L212 194 M224 114 L244 194"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Supporting hand firmly on chair seat */}
      <path
        d="M182 96 L140 135"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="138" cy="136" r="4.5" fill="var(--color-accent)" />

      {isEffort ? (
        /* Phase 2: Elbow pulled back toward hip */
        <g>
          <path
            d="M186 98 L210 112 L210 136"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="200" y="136" width="20" height="8" rx="3" fill="var(--color-accent)" />
          <path
            d="M270 156 L270 112 M262 122 L270 110 L278 122"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="282" y="128" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
            Codo a la
          </text>
          <text x="282" y="146" fill="var(--color-accent)" fontSize="13.5" fontWeight="700">
            cadera
          </text>
        </g>
      ) : (
        /* Phase 1: Extended downward arm */
        <g>
          <path
            d="M186 98 L186 164"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="176" y="164" width="20" height="8" rx="3" fill="var(--color-accent)" />
          <text x="242" y="144" fill="var(--color-muted)" fontSize="13.5" fontWeight="700">
            Espalda firme
          </text>
          <text x="242" y="162" fill="var(--color-muted)" fontSize="13.5" fontWeight="700">
            y recta
          </text>
        </g>
      )}
    </svg>
  );
}
