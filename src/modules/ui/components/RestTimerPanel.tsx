"use client";

import { Pause, Play, RotateCcw, X } from "lucide-react";
import type { RestTimerState } from "@/modules/session/domain/session-reducer";
import {
  formatCountdown,
  type RestTimerSnapshot,
} from "@/modules/session/domain/timer-engine";

export interface RestTimerPanelProps {
  restTimer: RestTimerState | null;
  restSnapshot: RestTimerSnapshot | null;
  onStartRest: (durationSeconds: number) => void;
  onPauseRest: () => void;
  onResumeRest: () => void;
  onClearRest: () => void;
}

const PRESET_SECONDS = [60, 75, 90] as const;

export function RestTimerPanel({
  restTimer,
  restSnapshot,
  onStartRest,
  onPauseRest,
  onResumeRest,
  onClearRest,
}: RestTimerPanelProps) {
  if (!restTimer || !restSnapshot) {
    return null;
  }

  return (
    <div className="rest-panel" role="region" aria-label="Temporizador de descanso">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            Descanso entre series (60 a 90 s)
          </p>
          <p
            className="rest-panel__clock tabular-nums"
            data-testid="rest-timer-clock"
          >
            {restSnapshot.isComplete
              ? "Listo para la siguiente serie"
              : formatCountdown(restSnapshot.remainingSeconds)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {restTimer.isRunning ? (
            <button type="button" className="btn-quiet" onClick={onPauseRest}>
              <Pause size={16} aria-hidden="true" />
              <span>Pausar</span>
            </button>
          ) : (
            <button type="button" className="btn-quiet" onClick={onResumeRest}>
              <Play size={16} aria-hidden="true" />
              <span>Reanudar</span>
            </button>
          )}
          <button
            type="button"
            className="btn-quiet"
            onClick={() => onStartRest(restTimer.durationSeconds)}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reiniciar</span>
          </button>
          <button
            type="button"
            className="btn-quiet"
            aria-label="Cerrar descanso"
            onClick={onClearRest}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm text-[var(--color-muted)]">Ajustar duración:</span>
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

      <p className="mt-3 text-sm text-[var(--color-muted)]">
        Aprovecha para soltar las mancuernas, abrir y cerrar los dedos y tomar
        un sorbo de agua si lo necesitas.
      </p>
    </div>
  );
}
