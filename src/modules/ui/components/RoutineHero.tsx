"use client";

import { ArrowDown, CalendarCheck2, Clock, ShieldCheck } from "lucide-react";
import type {
  RestDayAdvice,
  RoutinePrescription,
} from "@/modules/routine/domain/types";

export interface RoutineHeroProps {
  prescription: RoutinePrescription;
  restDayAdvice: RestDayAdvice;
  completedSessionsCount: number;
}

export function RoutineHero({
  prescription,
  restDayAdvice,
  completedSessionsCount,
}: RoutineHeroProps) {
  const showRestBanner = restDayAdvice.status !== "ready_to_train";

  return (
    <section id="inicio" className="hero-band page-shell">
      <p className="stage-head__num">
        Guía didáctica · Fuerza segura en casa
      </p>
      <h1 className="hero-band__title">Fuerza segura, paso a paso.</h1>
      <p className="hero-band__lede">
        Rutina con mancuernas livianas pensada para cuidar los pies, proteger el
        equilibrio y ayudar al músculo a absorber glucosa sin prisas ni
        sobresaltos.
      </p>

      <div className="hero-band__stages" aria-label="Etapas de la sesión">
        <span>1.0 Seguridad</span>
        <span>2.0 Calentamiento (5 min)</span>
        <span>3.0 6 Ejercicios guiados</span>
        <span>4.0 Vuelta a la calma</span>
      </div>

      <div className="mt-6 grid divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="flex flex-col gap-1 py-3 sm:pr-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Etapa actual
          </span>
          <strong className="text-base">{prescription.phaseLabel}</strong>
          <span className="text-sm text-[var(--color-muted)]">
            <span className="tabular-nums">{completedSessionsCount}</span>{" "}
            sesiones guardadas
          </span>
        </div>

        <div className="flex flex-col gap-1 py-3 sm:px-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Dosis recomendada
          </span>
          <strong className="tabular-nums text-base">
            {prescription.sets} series × {prescription.minReps}–
            {prescription.maxReps} rep.
          </strong>
          <span className="text-sm text-[var(--color-muted)]">
            {prescription.weeklyFrequencyLabel}
          </span>
        </div>

        <div className="flex flex-col gap-1 py-3 sm:pl-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Descanso y ritmo
          </span>
          <strong className="tabular-nums text-base">
            {prescription.restRangeSeconds[0]} a{" "}
            {prescription.restRangeSeconds[1]} seg
          </strong>
          <span className="text-sm text-[var(--color-muted)]">
            {prescription.sessionDurationLabel}
          </span>
        </div>
      </div>

      {showRestBanner && (
        <div
          className="status-banner status-banner--caution mt-6"
          role="status"
        >
          <CalendarCheck2
            size={20}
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

      <div className="hero-band__actions">
        <a href="#etapa-seguridad" className="btn-primary">
          <ShieldCheck size={18} aria-hidden="true" />
          <span>Comenzar sesión</span>
        </a>
        <a href="#etapa-ejercicios" className="link-typographic">
          <span>Ver los 6 ejercicios</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
        <span className="inline-flex items-center gap-1.5 text-sm text-[var(--color-muted)]">
          <Clock size={16} aria-hidden="true" />
          <span>Deja 2–3 repeticiones en reserva</span>
        </span>
      </div>
    </section>
  );
}
