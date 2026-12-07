"use client";

import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Volume2,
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
import { ExerciseDetailsDrawer } from "@/modules/ui/components/ExerciseDetailsDrawer";
import { RestTimerPanel } from "@/modules/ui/components/RestTimerPanel";
import { SessionProgressHeader } from "@/modules/ui/components/SessionProgressHeader";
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
  onFinishExercises: () => void;
  onGoHome: () => void;
  onAnnounce: (text: string) => void;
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
  onFinishExercises,
  onGoHome,
  onAnnounce,
}: ExerciseWorkbenchProps) {
  const exercise = MAIN_EXERCISES[activeExerciseIndex] ?? MAIN_EXERCISES[0];
  const log = exerciseLogs[exercise.id];
  const activeVariant =
    exercise.variants.find((variant) => variant.id === log.variantId) ??
    exercise.variants[0];
  const nextSetNumber = Math.min(prescription.sets, log.completedSets + 1);
  const allSetsCompleted = log.completedSets >= prescription.sets;
  const isLastExercise = activeExerciseIndex === MAIN_EXERCISES.length - 1;
  const isResting = Boolean(restTimer && restSnapshot);

  return (
    <section id="etapa-ejercicios" className="coach-shell">
      <SessionProgressHeader
        label={`Ejercicio ${activeExerciseIndex + 1} de ${MAIN_EXERCISES.length}`}
        currentStep={activeExerciseIndex + 1}
        totalSteps={MAIN_EXERCISES.length}
        onGoHome={onGoHome}
      />

      {!isResting && (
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
      )}

      {isResting ? (
        <RestTimerPanel
          restTimer={restTimer}
          restSnapshot={restSnapshot}
          exerciseTitle={exercise.shortTitle}
          completedSets={log.completedSets}
          targetSets={prescription.sets}
          effort={log.effort}
          isLastExercise={isLastExercise}
          onSetEffort={(effort) => onSetEffort(exercise.id, effort)}
          onStartRest={onStartRest}
          onPauseRest={onPauseRest}
          onResumeRest={onResumeRest}
          onClearRest={onClearRest}
          onNextExercise={() => onSelectExercise(activeExerciseIndex + 1)}
          onFinishExercises={onFinishExercises}
        />
      ) : (
        <div className="workbench-grid">
          <ExerciseVisualPlayer
            exerciseId={exercise.id}
            variantId={activeVariant.id}
            startCue={exercise.startCue}
            effortCue={exercise.effortCue}
          />

          <div className="flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                {exercise.supportType}
              </p>
              <h2 className="mt-1 text-2xl">{exercise.title}</h2>
            </div>

            {exercise.variants.length > 1 && (
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold">
                  Elige tu opción:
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
              </div>
            )}

            <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-base font-bold tabular-nums">
                  {allSetsCompleted
                    ? "Series completadas"
                    : `Serie ${nextSetNumber} de ${prescription.sets} · ${prescription.minReps}–${prescription.maxReps} rep.`}
                </p>
                <span
                  className="text-sm text-[var(--color-muted)] tabular-nums"
                  data-testid="completed-sets-status"
                >
                  {log.completedSets} de {prescription.sets} series completadas
                </span>
              </div>

              {allSetsCompleted ? (
                <div className="mt-4 flex flex-col gap-3">
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label="Sensación de esfuerzo"
                  >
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
                  <button
                    type="button"
                    className="btn-primary btn-primary--lg w-full"
                    onClick={
                      isLastExercise
                        ? onFinishExercises
                        : () => onSelectExercise(activeExerciseIndex + 1)
                    }
                  >
                    <span>
                      {isLastExercise
                        ? "Pasar a estiramientos"
                        : "Siguiente ejercicio"}
                    </span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn-primary btn-primary--lg mt-4 w-full"
                  onClick={() => onCompleteSet(exercise.id)}
                >
                  <Check size={20} aria-hidden="true" />
                  <span>Registrar serie {nextSetNumber}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-quiet"
                onClick={() =>
                  onAnnounce(
                    `${exercise.shortTitle}. ${exercise.startCue}. ${exercise.effortCue}.`
                  )
                }
              >
                <Volume2 size={18} aria-hidden="true" />
                <span>Escuchar guía</span>
              </button>

              {log.completedSets > 0 && (
                <button
                  type="button"
                  className="btn-quiet"
                  onClick={() => onUndoSet(exercise.id)}
                >
                  <RotateCcw size={18} aria-hidden="true" />
                  <span>Deshacer serie</span>
                </button>
              )}
            </div>

            <ExerciseDetailsDrawer
              exercise={exercise}
              activeVariant={activeVariant}
              weightKg={log.weightKg}
              onAdjustWeight={(deltaKg) =>
                onAdjustWeight(exercise.id, deltaKg)
              }
            />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-rule)] pt-4">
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
                  disabled={isLastExercise}
                  onClick={() => onSelectExercise(activeExerciseIndex + 1)}
                >
                  <span>Siguiente</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                className="link-typographic border-0 bg-transparent p-0"
                onClick={onFinishExercises}
              >
                <span>Pasar a estiramientos</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
