import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { InMemorySessionRepository } from "@/modules/session/adapters/in-memory-session-repository";
import { useGuidedSession } from "@/modules/session/hooks/use-guided-session";
import type { ClockPort } from "@/modules/session/ports/clock-port";
import { ExerciseWorkbench } from "@/modules/ui/components/ExerciseWorkbench";

const fixedClock: ClockPort = {
  now: () => 1_765_000_000_000,
  todayIso: () => "2026-12-06",
};

function WorkbenchHarness() {
  const session = useGuidedSession({
    repository: new InMemorySessionRepository(),
    clock: fixedClock,
  });

  return (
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
  );
}

describe("ExerciseWorkbench", () => {
  it("switches variants, adjusts dumbbell weight, completes a set and starts the 01:15 rest timer", async () => {
    const user = userEvent.setup();
    render(<WorkbenchHarness />);

    await user.click(
      screen.getByRole("button", { name: /4\. pecho y tríceps/i })
    );
    expect(
      screen.getByRole("heading", {
        name: /flexiones en pared o press de pecho en el piso/i,
      })
    ).toHaveTextContent("Flexiones en pared");

    await user.click(
      screen.getByRole("button", { name: /opción a: en piso/i })
    );
    expect(screen.getByTestId("diagram-chest-floor")).toHaveAttribute(
      "data-variant",
      "floor-press"
    );

    await user.click(
      screen.getByRole("button", { name: /aumentar peso/i })
    );
    expect(screen.getByTestId("current-weight-display")).toHaveTextContent(
      "0.5 kg"
    );

    await user.click(
      screen.getByRole("button", { name: /registrar serie 1/i })
    );
    expect(screen.getByTestId("completed-sets-status")).toHaveTextContent(
      "1 de 2 series completadas"
    );
    expect(screen.getByTestId("rest-timer-clock")).toHaveTextContent("01:15");
  });
});
