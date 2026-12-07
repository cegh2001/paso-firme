"use client";

import { ArrowRight, Check, Pause, Play, RotateCcw } from "lucide-react";
import type { EffortRating } from "@/modules/routine/domain/types";
import type { RestTimerState } from "@/modules/session/domain/session-reducer";
import {
  formatCountdown,
  type RestTimerSnapshot,
} from "@/modules/session/domain/timer-engine";

export interface RestTimerPanelProps {
  restTimer: RestTimerState | null;
  restSnapshot: RestTimerSnapshot | null;
  exerciseTitle: string;
  completedSets: number;
  targetSets: number;
  effort: EffortRating;
  isLastExercise: boolean;
  onSetEffort: (effort: EffortRating) => void;
  onStartRest: (durationSeconds: number) => void;
  onPauseRest: () => void;
  onResumeRest: () => void;
  onClearRest: () => void;
  onNextExercise: () => void;
  onFinishExercises: () => void;
}

const PRESET_SECONDS = [60, 75, 90] as const;

const EFFORT_OPTIONS: { id: EffortRating; label: string }[] = [
  { id: "easy", label: "Cómodo" },
  { id: "moderate", label: "Justo" },
  { id: "hard", label: "Exigente" },
];

export function RestTimerPanel({
  restTimer,
  restSnapshot,
  exerciseTitle,
  completedSets,
  targetSets,
  effort,
  isLastExercise,
  onSetEffort,
  onStartRest,
  onPauseRest,
  onResumeRest,
  onClearRest,
  onNextExercise,
  onFinishExercises,
}: RestTimerPanelProps) {
  if (!restTimer || !restSnapshot) {
    return null;
  }

  const allSetsDone = completedSets >= targetSets;
  const progressPercent = Math.round(
    Math.min(1, Math.max(0, restSnapshot.progressRatio)) * 100
  );

  return (
    <div
      className="rest-focus-card"
      role="region"
      aria-label="Temporizador de descanso"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
        Descanso · {exerciseTitle}
      </p>

      <p
        className="rest-focus-card__clock"
        data-testid="rest-timer-clock"
      >
        {restSnapshot.isComplete
          ? "Listo para seguir"
          : formatCountdown(restSnapshot.remainingSeconds)}
      </p>

      <div className="progress-track max-w-md">
        <div
          className="progress-track__fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <p
        className="text-sm font-semibold tabular-nums"
        data-testid="completed-sets-status"
      >
        {completedSets} de {targetSets} series completadas
      </p>

      <p className="max-w-md text-sm text-[var(--color-muted)]">
        Suelta las mancuernas, abre y cierra los dedos y toma un sorbo de agua.
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        {restTimer.isRunning ? (
          <button type="button" className="btn-quiet" onClick={onPauseRest}>
            <Pause size={18} aria-hidden="true" />
            <span>Pausar</span>
          </button>
        ) : (
          <button type="button" className="btn-quiet" onClick={onResumeRest}>
            <Play size={18} aria-hidden="true" />
            <span>Reanudar</span>
          </button>
        )}

        <button
          type="button"
          className="btn-quiet"
          onClick={() => onStartRest(restTimer.durationSeconds)}
        >
          <RotateCcw size={18} aria-hidden="true" />
          <span>Reiniciar</span>
        </button>

        {PRESET_SECONDS.map((seconds) => (
          <button
            key={seconds}
            type="button"
            className="btn-quiet tabular-nums"
            aria-pressed={restTimer.durationSeconds === seconds}
            onClick={() => onStartRest(seconds)}
          >
            {seconds} s
          </button>
        ))}
      </div>

      {allSetsDone ? (
        <div className="flex w-full max-w-md flex-col gap-4 border-t border-[var(--color-rule)] pt-4">
          <div>
            <p className="text-sm font-semibold">¿Cómo sentiste este ejercicio?</p>
            <div
              className="mt-2 flex flex-wrap justify-center gap-2"
              role="group"
              aria-label="Sensación de esfuerzo"
            >
              {EFFORT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="btn-quiet"
                  aria-pressed={effort === option.id}
                  onClick={() => onSetEffort(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn-primary btn-primary--lg w-full"
            onClick={isLastExercise ? onFinishExercises : onNextExercise}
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
          className="btn-primary btn-primary--lg w-full max-w-md"
          onClick={onClearRest}
        >
          <Check size={20} aria-hidden="true" />
          <span>Listo, seguir con serie {completedSets + 1}</span>
        </button>
      )}
    </div>
  );
}
