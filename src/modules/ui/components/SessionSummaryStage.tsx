"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCheck,
  History,
  Home,
} from "lucide-react";
import type { SessionSummaryRecord } from "@/modules/routine/domain/types";
import { SessionProgressHeader } from "@/modules/ui/components/SessionProgressHeader";

export interface SessionSummaryStageProps {
  feetCheckedAfter: boolean;
  postGlucoseMgDl: number | null;
  notes: string;
  totalCompletedSets: number;
  totalTargetSets: number;
  lastSavedRecord: SessionSummaryRecord | null;
  onToggleFeetAfter: () => void;
  onChangePostGlucose: (mgDl: number | null) => void;
  onChangeNotes: (notes: string) => void;
  onSaveSession: () => void;
  onGoHome: () => void;
  onOpenHistory: () => void;
}

export function SessionSummaryStage({
  feetCheckedAfter,
  postGlucoseMgDl,
  notes,
  totalCompletedSets,
  totalTargetSets,
  lastSavedRecord,
  onToggleFeetAfter,
  onChangePostGlucose,
  onChangeNotes,
  onSaveSession,
  onGoHome,
  onOpenHistory,
}: SessionSummaryStageProps) {
  const [showExtras, setShowExtras] = useState(false);

  const handlePostGlucose = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      onChangePostGlucose(null);
      return;
    }
    const parsed = Number(trimmed);
    if (Number.isFinite(parsed)) {
      onChangePostGlucose(parsed);
    }
  };

  return (
    <section id="cierre-sesion" className="coach-shell">
      <SessionProgressHeader
        label="Cierre de sesión"
        currentStep={1}
        totalSteps={1}
        onGoHome={onGoHome}
      />

      {lastSavedRecord ? (
        <div className="coach-card flex flex-col gap-5">
          <div
            className="status-banner status-banner--safe"
            data-testid="session-saved-banner"
            role="status"
          >
            <CheckCircle2
              size={24}
              className="mt-0.5 shrink-0 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <div>
              <p className="text-lg font-semibold">
                Sesión registrada ({lastSavedRecord.dateIso})
              </p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Muy bien hecho. Mañana prioriza descanso muscular o una caminata
                suave de 15 minutos.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="btn-primary btn-primary--lg"
              onClick={onGoHome}
            >
              <Home size={18} aria-hidden="true" />
              <span>Volver al inicio</span>
            </button>
            <button
              type="button"
              className="btn-quiet"
              onClick={onOpenHistory}
            >
              <History size={18} aria-hidden="true" />
              <span>Ver historial</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="coach-card flex flex-col gap-5">
          <div>
            <h2 className="text-2xl">Último paso antes de guardar</h2>
            <p className="mt-1 text-sm text-[var(--color-muted)] tabular-nums">
              Completaste{" "}
              <strong className="text-[var(--color-ink)]">
                {totalCompletedSets} de {totalTargetSets}
              </strong>{" "}
              series hoy.
            </p>
          </div>

          <article className={`check-row ${feetCheckedAfter ? "is-checked" : ""}`}>
            <button
              type="button"
              role="checkbox"
              className="check-row__toggle"
              aria-checked={feetCheckedAfter}
              onClick={onToggleFeetAfter}
            >
              {feetCheckedAfter ? (
                <CheckCircle2
                  size={24}
                  className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
              ) : (
                <Circle
                  size={24}
                  className="mt-0.5 shrink-0 text-[var(--color-muted)]"
                  aria-hidden="true"
                />
              )}
              <span>Revisé mis pies al terminar: sin roces ni heridas</span>
            </button>
          </article>

          <div className="details-drawer">
            <button
              type="button"
              className="btn-quiet btn-wrap w-full justify-between"
              aria-expanded={showExtras}
              onClick={() => setShowExtras((prev) => !prev)}
            >
              <span>Glucosa y notas (opcional)</span>
              {showExtras ? (
                <ChevronUp size={18} aria-hidden="true" />
              ) : (
                <ChevronDown size={18} aria-hidden="true" />
              )}
            </button>

            {showExtras && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="post-glucose-input"
                    className="block text-sm font-semibold"
                  >
                    Glucosa al terminar (mg/dL)
                  </label>
                  <input
                    id="post-glucose-input"
                    type="number"
                    inputMode="numeric"
                    min={20}
                    max={600}
                    placeholder="Ej. 112"
                    className="field-input tabular-nums mt-2 w-full"
                    value={postGlucoseMgDl === null ? "" : String(postGlucoseMgDl)}
                    onChange={(event) => handlePostGlucose(event.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="session-notes"
                    className="block text-sm font-semibold"
                  >
                    Notas del día
                  </label>
                  <input
                    id="session-notes"
                    type="text"
                    placeholder="Ej. Cómodo con las flexiones"
                    className="field-input mt-2 w-full"
                    value={notes}
                    onChange={(event) => onChangeNotes(event.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="btn-primary btn-primary--lg w-full"
            onClick={onSaveSession}
          >
            <ClipboardCheck size={20} aria-hidden="true" />
            <span>Guardar sesión</span>
          </button>
        </div>
      )}
    </section>
  );
}
