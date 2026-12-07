"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Minus,
  Plus,
} from "lucide-react";
import type {
  ExerciseDefinition,
  ExerciseVariant,
} from "@/modules/routine/domain/types";

export interface ExerciseDetailsDrawerProps {
  exercise: ExerciseDefinition;
  activeVariant: ExerciseVariant;
  weightKg: number;
  onAdjustWeight: (deltaKg: number) => void;
}

export function ExerciseDetailsDrawer({
  exercise,
  activeVariant,
  weightKg,
  onAdjustWeight,
}: ExerciseDetailsDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const approxLbs = (weightKg * 2.20462).toFixed(1);

  return (
    <div className="details-drawer">
      <button
        type="button"
        className="btn-quiet w-full justify-between"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>Ver técnica y ajustes</span>
        {isOpen ? (
          <ChevronUp size={18} aria-hidden="true" />
        ) : (
          <ChevronDown size={18} aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="details-drawer__body">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-rule)] pb-4">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Peso por mancuerna
              </span>
              <span
                className="text-lg font-bold tabular-nums"
                data-testid="current-weight-display"
              >
                {weightKg} kg{" "}
                <span className="text-sm font-normal text-[var(--color-muted)]">
                  (aprox. {approxLbs} lb)
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn-quiet"
                aria-label="Reducir peso"
                onClick={() => onAdjustWeight(-0.5)}
              >
                <Minus size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-quiet"
                aria-label="Aumentar peso"
                onClick={() => onAdjustWeight(0.5)}
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold">Cómo hacerlo paso a paso</p>
            <ol className="mt-2 flex list-decimal flex-col gap-2 pl-5 text-sm">
              {activeVariant.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper)] p-3 text-sm">
            <p className="font-semibold">Ritmo y cuidado</p>
            <p className="mt-1 text-[var(--color-muted)]">{exercise.tempoNote}</p>
            <p className="mt-2 text-[var(--color-muted)]">{exercise.safetyTip}</p>
          </div>

          <div>
            <a
              href={activeVariant.youtubeSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-typographic"
            >
              <span>Ver referencia en YouTube</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
