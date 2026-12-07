"use client";

import { useEffect } from "react";
import { useGuidedSession } from "@/modules/session/hooks/use-guided-session";
import type { AudioCoachPort } from "@/modules/session/ports/audio-coach-port";
import type { ClockPort } from "@/modules/session/ports/clock-port";
import type { SessionRepository } from "@/modules/session/ports/session-storage-port";
import { CooldownAndLogStage } from "@/modules/ui/components/CooldownAndLogStage";
import { ExerciseWorkbench } from "@/modules/ui/components/ExerciseWorkbench";
import { LetterFooter } from "@/modules/ui/components/LetterFooter";
import { ProgressHistorySection } from "@/modules/ui/components/ProgressHistorySection";
import { RoutineHero } from "@/modules/ui/components/RoutineHero";
import { SessionSummaryStage } from "@/modules/ui/components/SessionSummaryStage";
import { TopNav } from "@/modules/ui/components/TopNav";
import { WarmupStage } from "@/modules/ui/components/WarmupStage";

export interface RoutineAppShellProps {
  repository?: SessionRepository;
  clock?: ClockPort;
  audioCoach?: AudioCoachPort;
}

export function RoutineAppShell({
  repository,
  clock,
  audioCoach,
}: RoutineAppShellProps) {
  const session = useGuidedSession({ repository, clock, audioCoach });

  useEffect(() => {
    document.documentElement.dataset.textScale = session.largeText
      ? "large"
      : "normal";
  }, [session.largeText]);

  const {
    stage,
    activeWarmupIndex,
    activeExerciseIndex,
    activeCooldownIndex,
    restTimer,
  } = session.state;
  const isResting = Boolean(restTimer);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.scrollY > 0 &&
      typeof window.scrollTo === "function"
    ) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [
    stage,
    activeWarmupIndex,
    activeExerciseIndex,
    activeCooldownIndex,
    isResting,
  ]);

  return (
    <div>
      <TopNav
        largeText={session.largeText}
        voiceEnabled={session.voiceEnabled}
        onToggleLargeText={session.toggleLargeText}
        onToggleVoice={session.toggleVoiceEnabled}
        onGoHome={() => session.setStage("home")}
      />

      <main>
        {stage === "home" && (
          <RoutineHero
            prescription={session.state.prescription}
            restDayAdvice={session.restDayAdvice}
            completedSessionsCount={session.history.length}
            onStartRoutine={session.startRoutine}
            onJumpToExercises={() => session.setStage("exercises")}
            onOpenHistory={() => session.setStage("history")}
          />
        )}

        {stage === "warmup" && (
          <WarmupStage
            activeIndex={session.state.activeWarmupIndex}
            completedWarmupIds={session.state.completedWarmupIds}
            onSelectWarmup={session.selectWarmup}
            onCompleteWarmupStep={session.completeWarmupStep}
            onFinishWarmup={() => session.setStage("exercises")}
            onGoHome={() => session.setStage("home")}
            onAnnounce={session.announce}
            onPlayChime={session.playChime}
          />
        )}

        {stage === "exercises" && (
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
            onFinishExercises={() => session.setStage("cooldown")}
            onGoHome={() => session.setStage("home")}
            onAnnounce={session.announce}
          />
        )}

        {stage === "cooldown" && (
          <CooldownAndLogStage
            activeIndex={session.state.activeCooldownIndex}
            completedCooldownIds={session.state.completedCooldownIds}
            onSelectCooldown={session.selectCooldown}
            onCompleteCooldownStep={session.completeCooldownStep}
            onFinishCooldown={() => session.setStage("summary")}
            onGoHome={() => session.setStage("home")}
            onAnnounce={session.announce}
            onPlayChime={session.playChime}
          />
        )}

        {stage === "summary" && (
          <SessionSummaryStage
            feetCheckedAfter={session.state.feetCheckedAfter}
            postGlucoseMgDl={session.state.postGlucoseMgDl}
            notes={session.state.notes}
            totalCompletedSets={session.totalCompletedSets}
            totalTargetSets={session.totalTargetSets}
            lastSavedRecord={session.lastSavedRecord}
            onToggleFeetAfter={session.toggleFeetCheckedAfter}
            onChangePostGlucose={session.setPostGlucose}
            onChangeNotes={session.setNotes}
            onSaveSession={session.saveCompletedSession}
            onGoHome={() => session.setStage("home")}
            onOpenHistory={() => session.setStage("history")}
          />
        )}

        {stage === "history" && (
          <ProgressHistorySection
            history={session.history}
            restDayAdvice={session.restDayAdvice}
            onClearHistory={session.clearSavedHistory}
            onGoHome={() => session.setStage("home")}
          />
        )}
      </main>

      {stage === "home" && <LetterFooter />}
    </div>
  );
}
