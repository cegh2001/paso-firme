"use client";

import { useEffect } from "react";
import { useGuidedSession } from "@/modules/session/hooks/use-guided-session";
import type { ClockPort } from "@/modules/session/ports/clock-port";
import type { SessionRepository } from "@/modules/session/ports/session-storage-port";
import { CooldownAndLogStage } from "@/modules/ui/components/CooldownAndLogStage";
import { ExerciseWorkbench } from "@/modules/ui/components/ExerciseWorkbench";
import { LetterFooter } from "@/modules/ui/components/LetterFooter";
import { ProgressHistorySection } from "@/modules/ui/components/ProgressHistorySection";
import { RoutineHero } from "@/modules/ui/components/RoutineHero";
import { SafetyStage } from "@/modules/ui/components/SafetyStage";
import { TopNav } from "@/modules/ui/components/TopNav";
import { WarmupStage } from "@/modules/ui/components/WarmupStage";

export interface RoutineAppShellProps {
  repository?: SessionRepository;
  clock?: ClockPort;
}

export function RoutineAppShell({ repository, clock }: RoutineAppShellProps) {
  const session = useGuidedSession({ repository, clock });

  useEffect(() => {
    document.documentElement.dataset.textScale = session.largeText
      ? "large"
      : "normal";
  }, [session.largeText]);

  return (
    <div>
      <TopNav
        largeText={session.largeText}
        onToggleLargeText={session.toggleLargeText}
      />

      <main>
        <RoutineHero
          prescription={session.state.prescription}
          restDayAdvice={session.restDayAdvice}
          completedSessionsCount={session.history.length}
        />

        <SafetyStage
          checkedSafetyIds={session.state.checkedSafetyIds}
          preGlucoseMgDl={session.state.preGlucoseMgDl}
          readiness={session.readiness}
          onToggleCheck={session.toggleSafetyCheck}
          onChangePreGlucose={session.setPreGlucose}
        />

        <WarmupStage
          completedWarmupIds={session.state.completedWarmupIds}
          onToggleWarmup={session.toggleWarmup}
        />

        <ExerciseWorkbench
          prescription={session.state.prescription}
          activeExerciseIndex={session.state.activeExerciseIndex}
          exerciseLogs={session.state.exerciseLogs}
          restTimer={session.state.restTimer}
          restSnapshot={session.restSnapshot}
          onSelectExercise={session.selectExercise}
          onSelectVariant={session.setExerciseVariant}
          onAdjustWeight={session.adjustWeight}
          onSetEffort={session.setExerciseEffort}
          onCompleteSet={session.completeSet}
          onUndoSet={session.undoSet}
          onStartRest={session.startRestTimer}
          onPauseRest={session.pauseRestTimer}
          onResumeRest={session.resumeRestTimer}
          onClearRest={session.clearRestTimer}
        />

        <CooldownAndLogStage
          completedCooldownIds={session.state.completedCooldownIds}
          feetCheckedAfter={session.state.feetCheckedAfter}
          postGlucoseMgDl={session.state.postGlucoseMgDl}
          notes={session.state.notes}
          totalCompletedSets={session.totalCompletedSets}
          totalTargetSets={session.totalTargetSets}
          lastSavedRecord={session.lastSavedRecord}
          onToggleCooldown={session.toggleCooldown}
          onToggleFeetAfter={session.toggleFeetCheckedAfter}
          onChangePostGlucose={session.setPostGlucose}
          onChangeNotes={session.setNotes}
          onSaveSession={session.saveCompletedSession}
        />

        <ProgressHistorySection
          history={session.history}
          restDayAdvice={session.restDayAdvice}
          onClearHistory={session.clearSavedHistory}
        />
      </main>

      <LetterFooter />
    </div>
  );
}
