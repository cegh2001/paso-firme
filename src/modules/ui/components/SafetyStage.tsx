"use client";

import { AlertTriangle, CheckCircle2, Circle, ShieldAlert } from "lucide-react";
import { SAFETY_PRECAUTIONS } from "@/modules/routine/domain/routine-catalog";
import type { SafetyReadinessResult } from "@/modules/routine/domain/types";

export interface SafetyStageProps {
  checkedSafetyIds: string[];
  preGlucoseMgDl: number | null;
  readiness: SafetyReadinessResult;
  onToggleCheck: (checkId: string) => void;
  onChangePreGlucose: (mgDl: number | null) => void;
}

export function SafetyStage({
  checkedSafetyIds,
  preGlucoseMgDl,
  readiness,
  onToggleCheck,
  onChangePreGlucose,
}: SafetyStageProps) {
  const checkedSet = new Set(checkedSafetyIds);
  const glucose = readiness.glucoseAssessment;

  const handleGlucoseInput = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      onChangePreGlucose(null);
      return;
    }
    const parsed = Number(trimmed);
    onChangePreGlucose(Number.isFinite(parsed) ? parsed : Number.NaN);
  };

  return (
    <section id="etapa-seguridad" className="stage-section page-shell">
      <div className="stage-head">
        <span className="stage-head__num">1.0 · Seguridad</span>
        <h2 className="stage-head__title">Precauciones antes de empezar</h2>
        <p className="stage-head__subtitle">
          La diabetes y la neuropatía piden priorizar el equilibrio, el cuidado
          de los pies y la respiración fluida antes de levantar cualquier peso.
        </p>
      </div>

      <div
        className={`status-banner mb-6 ${
          readiness.ready
            ? "status-banner--safe"
            : glucose && !glucose.canStart
              ? "status-banner--danger"
              : "status-banner--caution"
        }`}
        data-testid="safety-readiness-banner"
        role="status"
      >
        {readiness.ready ? (
          <CheckCircle2
            size={22}
            className="mt-0.5 shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
        ) : (
          <ShieldAlert
            size={22}
            className="mt-0.5 shrink-0 text-[var(--color-caution)]"
            aria-hidden="true"
          />
        )}
        <div>
          <p className="font-semibold">
            {readiness.ready
              ? "Listo para calentar con seguridad"
              : readiness.blockingReason}
          </p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {readiness.ready
              ? "Las tres verificaciones esenciales están confirmadas. Mantén agua y un carbohidrato rápido cerca."
              : "Marca las verificaciones obligatorias antes de iniciar el esfuerzo."}
          </p>
        </div>
      </div>

      <div className="check-grid">
        {SAFETY_PRECAUTIONS.map((item) => {
          const isChecked = checkedSet.has(item.id);
          return (
            <article
              key={item.id}
              className={`check-row ${isChecked ? "is-checked" : ""}`}
            >
              <button
                type="button"
                className="check-row__toggle"
                aria-pressed={isChecked}
                onClick={() => onToggleCheck(item.id)}
              >
                {isChecked ? (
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
                  {item.title}
                  {item.mandatoryForStart ? " (obligatorio)" : ""}
                </span>
              </button>
              <p className="text-sm text-[var(--color-muted)]">{item.summary}</p>
              <p className="text-xs text-[var(--color-neutral)]">
                Por qué importa: {item.whyItMatters}
              </p>
            </article>
          );
        })}
      </div>

      <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <label
              htmlFor="pre-glucose-input"
              className="block text-sm font-semibold"
            >
              Glucosa antes de entrenar (mg/dL, opcional)
            </label>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Si te mides en casa, anota tu valor inicial para comprobar si el
              rango es seguro hoy.
            </p>
          </div>
          <input
            id="pre-glucose-input"
            type="number"
            inputMode="numeric"
            min={20}
            max={600}
            placeholder="Ej. 125"
            className="field-input tabular-nums w-full sm:w-40"
            value={
              preGlucoseMgDl === null || Number.isNaN(preGlucoseMgDl)
                ? ""
                : String(preGlucoseMgDl)
            }
            onChange={(event) => handleGlucoseInput(event.target.value)}
          />
        </div>

        {glucose && (
          <div
            data-testid="glucose-status-alert"
            role="status"
            className={`status-banner mt-4 ${
              glucose.status === "hypoglycemia" || glucose.status === "invalid"
                ? "status-banner--danger"
                : glucose.requiresCaution
                  ? "status-banner--caution"
                  : "status-banner--safe"
            }`}
          >
            <AlertTriangle
              size={20}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">{glucose.headline}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {glucose.guidance}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
