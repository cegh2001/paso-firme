"use client";

import {
  CalendarCheck2,
  Dumbbell,
  Flame,
  HeartHandshake,
  History,
  Play,
} from "lucide-react";
import type {
  RestDayAdvice,
  RoutinePrescription,
} from "@/modules/routine/domain/types";

export interface RoutineHeroProps {
  prescription: RoutinePrescription;
  restDayAdvice: RestDayAdvice;
  completedSessionsCount: number;
  onStartRoutine: () => void;
  onJumpToExercises: () => void;
  onOpenHistory: () => void;
}

export function RoutineHero({
  prescription,
  restDayAdvice,
  completedSessionsCount,
  onStartRoutine,
  onJumpToExercises,
  onOpenHistory,
}: RoutineHeroProps) {
  const showRestBanner = restDayAdvice.status !== "ready_to_train";

  return (
    <section id="inicio" className="coach-shell">
      <div className="py-4 sm:py-8">
        <p className="stage-head__num">
          {prescription.phaseLabel} · {prescription.sessionDurationLabel}
        </p>
        <h1 className="hero-band__title">Fuerza segura, a tu ritmo.</h1>
        <p className="hero-band__lede">
          Te guiamos paso a paso con dibujos claros, temporizador y voz
          opcional. Un movimiento a la vez, sin prisas.
        </p>

        <div
          className="mt-6 grid gap-3 sm:grid-cols-3"
          aria-label="Pasos de la rutina"
        >
          <div className="coach-card flex items-center gap-3">
            <Flame
              size={22}
              className="shrink-0 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">1. Calentar</p>
              <p className="text-sm text-[var(--color-muted)]">5 min suaves</p>
            </div>
          </div>

          <div className="coach-card flex items-center gap-3">
            <Dumbbell
              size={22}
              className="shrink-0 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">2. 6 Ejercicios</p>
              <p className="text-sm text-[var(--color-muted)]">
                {prescription.sets} series cada uno
              </p>
            </div>
          </div>

          <div className="coach-card flex items-center gap-3">
            <HeartHandshake
              size={22}
              className="shrink-0 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">3. Estirar</p>
              <p className="text-sm text-[var(--color-muted)]">
                Cierre y pies
              </p>
            </div>
          </div>
        </div>

        {showRestBanner && (
          <div
            className="status-banner status-banner--caution mt-6"
            role="status"
          >
            <CalendarCheck2
              size={22}
              className="mt-0.5 shrink-0 text-[var(--color-caution)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">{restDayAdvice.headline}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {restDayAdvice.guidance}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            className="btn-primary btn-primary--lg"
            onClick={onStartRoutine}
          >
            <Play size={20} aria-hidden="true" />
            <span>Empezar rutina</span>
          </button>

          <button
            type="button"
            className="btn-quiet"
            onClick={onJumpToExercises}
          >
            <span>Ir directo a ejercicios</span>
          </button>

          <button
            type="button"
            className="btn-quiet"
            onClick={onOpenHistory}
          >
            <History size={18} aria-hidden="true" />
            <span>Ver historial ({completedSessionsCount})</span>
          </button>
        </div>
      </div>
    </section>
  );
}
