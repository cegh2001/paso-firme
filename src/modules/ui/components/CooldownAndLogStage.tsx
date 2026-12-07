"use client";

import { CheckCircle2, Circle, ClipboardCheck } from "lucide-react";
import { COOLDOWN_STRETCHES } from "@/modules/routine/domain/routine-catalog";
import type { SessionSummaryRecord } from "@/modules/routine/domain/types";

export interface CooldownAndLogStageProps {
  completedCooldownIds: string[];
  feetCheckedAfter: boolean;
  postGlucoseMgDl: number | null;
  notes: string;
  totalCompletedSets: number;
  totalTargetSets: number;
  lastSavedRecord: SessionSummaryRecord | null;
  onToggleCooldown: (cooldownId: string) => void;
  onToggleFeetAfter: () => void;
  onChangePostGlucose: (mgDl: number | null) => void;
  onChangeNotes: (notes: string) => void;
  onSaveSession: () => void;
}

export function CooldownAndLogStage({
  completedCooldownIds,
  feetCheckedAfter,
  postGlucoseMgDl,
  notes,
  totalCompletedSets,
  totalTargetSets,
  lastSavedRecord,
  onToggleCooldown,
  onToggleFeetAfter,
  onChangePostGlucose,
  onChangeNotes,
  onSaveSession,
}: CooldownAndLogStageProps) {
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
    <section id="etapa-calma" className="stage-section page-shell">
      <div className="stage-head">
        <span className="stage-head__num">3.0 · Vuelta a la calma (5 minutos)</span>
        <h2 className="stage-head__title">Estira suave y registra tu avance</h2>
        <p className="stage-head__subtitle">
          Cierra la sesión sentado en la silla, revisa tus pies y guarda lo
          logrado hoy en este dispositivo.
        </p>
      </div>

      <div className="check-grid">
        {COOLDOWN_STRETCHES.map((stretch) => {
          const isDone = completedCooldownIds.includes(stretch.id);
          return (
            <article
              key={stretch.id}
              className={`check-row ${isDone ? "is-checked" : ""}`}
            >
              <button
                type="button"
                className="check-row__toggle"
                aria-pressed={isDone}
                onClick={() => onToggleCooldown(stretch.id)}
              >
                {isDone ? (
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    size={22}
                    className="mt-0.5 shrink-0 text-[var(--color-muted)]"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {stretch.title} ({stretch.durationLabel})
                </span>
              </button>
              <p className="text-sm text-[var(--color-muted)]">
                {stretch.instructions}
              </p>
            </article>
          );
        })}

        <article className={`check-row ${feetCheckedAfter ? "is-checked" : ""}`}>
          <button
            type="button"
            className="check-row__toggle"
            aria-pressed={feetCheckedAfter}
            onClick={onToggleFeetAfter}
          >
            {feetCheckedAfter ? (
              <CheckCircle2
                size={22}
                className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
            ) : (
              <Circle
                size={22}
                className="mt-0.5 shrink-0 text-[var(--color-muted)]"
                aria-hidden="true"
              />
            )}
            <span>Revisé mis pies al terminar: sin roces ni heridas</span>
          </button>
          <p className="text-sm text-[var(--color-muted)]">
            Comprueba medias y planta de los pies después de cada entrenamiento.
          </p>
        </article>
      </div>

      <div className="mt-6 grid gap-4 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="post-glucose-input"
            className="block text-sm font-semibold"
          >
            Glucosa al terminar (mg/dL, opcional)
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
          <label htmlFor="session-notes" className="block text-sm font-semibold">
            Notas del día (molestias o sensaciones)
          </label>
          <input
            id="session-notes"
            type="text"
            placeholder="Ej. Cómodo con las flexiones en pared"
            className="field-input mt-2 w-full"
            value={notes}
            onChange={(event) => onChangeNotes(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--color-muted)] tabular-nums">
          Progreso actual:{" "}
          <strong className="text-[var(--color-ink)]">
            {totalCompletedSets} de {totalTargetSets}
          </strong>{" "}
          series totales registradas.
        </p>

        <button
          type="button"
          className="btn-primary"
          onClick={onSaveSession}
        >
          <ClipboardCheck size={18} aria-hidden="true" />
          <span>Guardar sesión</span>
        </button>
      </div>

      {lastSavedRecord && (
        <div
          className="status-banner status-banner--safe mt-6"
          data-testid="session-saved-banner"
          role="status"
        >
          <CheckCircle2
            size={20}
            className="mt-0.5 shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">
              Sesión registrada ({lastSavedRecord.dateIso})
            </p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Buen trabajo. Mañana prioriza el descanso muscular o una caminata
              suave de 15 a 20 minutos.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
