"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { MAIN_EXERCISES } from "@/modules/routine/domain/routine-catalog";
import type {
  EffortRating,
  ExerciseId,
  ExerciseLogEntry,
  RoutinePrescription,
} from "@/modules/routine/domain/types";
import type { RestTimerState } from "@/modules/session/domain/session-reducer";
import type { RestTimerSnapshot } from "@/modules/session/domain/timer-engine";
import { RestTimerPanel } from "@/modules/ui/components/RestTimerPanel";
import { ExerciseVisualPlayer } from "@/modules/visuals/components/ExerciseVisualPlayer";

export interface ExerciseWorkbenchProps {
  prescription: RoutinePrescription;
  activeExerciseIndex: number;
  exerciseLogs: Record<ExerciseId, ExerciseLogEntry>;
  restTimer: RestTimerState | null;
  restSnapshot: RestTimerSnapshot | null;
  onSelectExercise: (index: number) => void;
  onSelectVariant: (exerciseId: ExerciseId, variantId: string) => void;
  onAdjustWeight: (exerciseId: ExerciseId, deltaKg: number) => void;
  onSetEffort: (exerciseId: ExerciseId, effort: EffortRating) => void;
  onCompleteSet: (exerciseId: ExerciseId) => void;
  onUndoSet: (exerciseId: ExerciseId) => void;
  onStartRest: (durationSeconds: number) => void;
  onPauseRest: () => void;
  onResumeRest: () => void;
  onClearRest: () => void;
}

const EFFORT_OPTIONS: { id: EffortRating; label: string }[] = [
  { id: "easy", label: "Cómodo" },
  { id: "moderate", label: "Justo" },
  { id: "hard", label: "Exigente" },
];

export function ExerciseWorkbench({
  prescription,
  activeExerciseIndex,
  exerciseLogs,
  restTimer,
  restSnapshot,
  onSelectExercise,
  onSelectVariant,
  onAdjustWeight,
  onSetEffort,
  onCompleteSet,
  onUndoSet,
  onStartRest,
  onPauseRest,
  onResumeRest,
  onClearRest,
}: ExerciseWorkbenchProps) {
  const exercise = MAIN_EXERCISES[activeExerciseIndex] ?? MAIN_EXERCISES[0];
  const log = exerciseLogs[exercise.id];
  const activeVariant =
    exercise.variants.find((variant) => variant.id === log.variantId) ??
    exercise.variants[0];
  const approxLbs = (log.weightKg * 2.20462).toFixed(1);
  const nextSetNumber = Math.min(prescription.sets, log.completedSets + 1);
  const allSetsCompleted = log.completedSets >= prescription.sets;

  return (
    <section id="etapa-ejercicios" className="stage-section page-shell">
      <div className="stage-head">
        <span className="stage-head__num">3.0 · Bloque principal (6 ejercicios)</span>
        <h2 className="stage-head__title">Técnica paso a paso con apoyo</h2>
        <p className="stage-head__subtitle">
          Meta actual: {prescription.sets} series de {prescription.minReps} a{" "}
          {prescription.maxReps} repeticiones por ejercicio, sin aguantar el
          aire.
        </p>
      </div>

      <nav className="exercise-strip" aria-label="Selector de ejercicios">
        {MAIN_EXERCISES.map((item, idx) => {
          const itemDone =
            exerciseLogs[item.id].completedSets >= prescription.sets;
          const isActive = idx === activeExerciseIndex;
          return (
            <button
              key={item.id}
              type="button"
              className={`exercise-chip ${isActive ? "is-active" : ""} ${
                itemDone ? "is-done" : ""
              }`}
              aria-current={isActive ? "step" : undefined}
              onClick={() => onSelectExercise(idx)}
            >
              {itemDone && <Check size={16} aria-hidden="true" />}
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      <div className="workbench-grid">
        <div>
          <ExerciseVisualPlayer
            exerciseId={exercise.id}
            variantId={activeVariant.id}
          />
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            <strong className="text-[var(--color-ink)]">Ritmo:</strong>{" "}
            {exercise.tempoNote}
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
              {exercise.targetZone} · {exercise.supportType}
            </p>
            <h3 className="mt-1 text-2xl">{exercise.title}</h3>
          </div>

          {exercise.variants.length > 1 && (
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold">
                Elige la opción más cómoda:
              </span>
              <div className="flex flex-wrap gap-2">
                {exercise.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    className="variant-chip"
                    aria-pressed={activeVariant.id === variant.id}
                    onClick={() => onSelectVariant(exercise.id, variant.id)}
                  >
                    <span>{variant.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-[var(--color-muted)]">
                {activeVariant.whenToUse}
              </p>
            </div>
          )}

          <ol className="flex list-decimal flex-col gap-2 pl-5 text-base">
            {activeVariant.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4 text-sm">
            <p className="font-semibold text-[var(--color-ink)]">
              Respiración y cuidado
            </p>
            <p className="mt-1 text-[var(--color-muted)]">
              {exercise.breathing.inhale}. {exercise.breathing.exhale}.
            </p>
            <p className="mt-2 text-[var(--color-muted)]">{exercise.safetyTip}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--color-rule)] py-4">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Peso por mancuerna
              </span>
              <span
                className="text-lg font-bold tabular-nums"
                data-testid="current-weight-display"
              >
                {log.weightKg} kg{" "}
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
                onClick={() => onAdjustWeight(exercise.id, -0.5)}
              >
                <Minus size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-quiet"
                aria-label="Aumentar peso"
                onClick={() => onAdjustWeight(exercise.id, 0.5)}
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-sm font-semibold tabular-nums"
                data-testid="completed-sets-status"
              >
                {log.completedSets} de {prescription.sets} series completadas
              </span>
              {log.completedSets > 0 && (
                <button
                  type="button"
                  className="btn-quiet"
                  onClick={() => onUndoSet(exercise.id)}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>Deshacer serie</span>
                </button>
              )}
            </div>

            <button
              type="button"
              className="btn-primary w-full"
              disabled={allSetsCompleted}
              onClick={() => onCompleteSet(exercise.id)}
            >
              <Check size={18} aria-hidden="true" />
              <span>
                {allSetsCompleted
                  ? "Ejercicio completado"
                  : `Registrar serie ${nextSetNumber}`}
              </span>
            </button>

            <p className="text-xs text-[var(--color-muted)]">
              Sensación al terminar: justo = podrías hacer 2–3 repeticiones más.
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Sensación de esfuerzo">
              {EFFORT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="btn-quiet"
                  aria-pressed={log.effort === option.id}
                  onClick={() => onSetEffort(exercise.id, option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <RestTimerPanel
            restTimer={restTimer}
            restSnapshot={restSnapshot}
            onStartRest={onStartRest}
            onPauseRest={onPauseRest}
            onResumeRest={onResumeRest}
            onClearRest={onClearRest}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-2">
              <button
                type="button"
                className="btn-quiet"
                disabled={activeExerciseIndex === 0}
                onClick={() => onSelectExercise(activeExerciseIndex - 1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                className="btn-quiet"
                disabled={activeExerciseIndex === MAIN_EXERCISES.length - 1}
                onClick={() => onSelectExercise(activeExerciseIndex + 1)}
              >
                <span>Siguiente</span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>

            <a
              href={activeVariant.youtubeSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-typographic"
            >
              <span>Ver referencia en YouTube</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
