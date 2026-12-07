"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Pause, Play, RotateCcw } from "lucide-react";
import { WARMUP_MOVEMENTS } from "@/modules/routine/domain/routine-catalog";
import { formatCountdown } from "@/modules/session/domain/timer-engine";

export interface WarmupStageProps {
  completedWarmupIds: string[];
  onToggleWarmup: (warmupId: string) => void;
}

export function WarmupStage({
  completedWarmupIds,
  onToggleWarmup,
}: WarmupStageProps) {
  const [activeTimerId, setActiveTimerId] = useState<string | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || !activeTimerId) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeTimerId, isRunning]);

  const startMovementTimer = (id: string, durationSeconds: number) => {
    if (activeTimerId === id && isRunning) {
      setIsRunning(false);
      return;
    }
    if (activeTimerId === id && remainingSeconds > 0) {
      setIsRunning(true);
      return;
    }
    setActiveTimerId(id);
    setRemainingSeconds(durationSeconds);
    setIsRunning(true);
  };

  return (
    <section id="etapa-calentamiento" className="stage-section page-shell">
      <div className="stage-head">
        <span className="stage-head__num">1.0 · Calentamiento (5 minutos)</span>
        <h2 className="stage-head__title">Prepara articulaciones y circulación</h2>
        <p className="stage-head__subtitle">
          Sentado en una silla firme o de pie apoyado en el respaldo. Despierta
          hombros, manos, tobillos y piernas antes de usar mancuernas.
        </p>
      </div>

      <div className="check-grid">
        {WARMUP_MOVEMENTS.map((movement, index) => {
          const isDone = completedWarmupIds.includes(movement.id);
          const isThisTimer = activeTimerId === movement.id;
          const displaySeconds = isThisTimer
            ? remainingSeconds
            : movement.durationSeconds;

          return (
            <article
              key={movement.id}
              className={`check-row ${isDone ? "is-checked" : ""}`}
            >
              <button
                type="button"
                className="check-row__toggle"
                aria-pressed={isDone}
                onClick={() => onToggleWarmup(movement.id)}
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
                  1.{index + 1} · {movement.title}
                </span>
              </button>

              <p className="text-xs font-semibold text-[var(--color-accent)]">
                {movement.posture} · {movement.repetitionHint}
              </p>
              <p className="text-sm text-[var(--color-muted)]">
                {movement.instructions}
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-rule)] pt-3">
                <span className="warmup-clock">
                  {formatCountdown(displaySeconds)}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={() =>
                      startMovementTimer(movement.id, movement.durationSeconds)
                    }
                  >
                    {isThisTimer && isRunning ? (
                      <>
                        <Pause size={16} aria-hidden="true" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play size={16} aria-hidden="true" />
                        <span>Iniciar tiempo</span>
                      </>
                    )}
                  </button>
                  {isThisTimer && (
                    <button
                      type="button"
                      className="btn-quiet"
                      aria-label={`Reiniciar ${movement.title}`}
                      onClick={() => {
                        setIsRunning(false);
                        setRemainingSeconds(movement.durationSeconds);
                      }}
                    >
                      <RotateCcw size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
