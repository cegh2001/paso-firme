import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ExerciseVisualPlayer } from "@/modules/visuals/components/ExerciseVisualPlayer";

describe("ExerciseVisualPlayer", () => {
  it("renders accessible biomechanical SVG title and toggles manually between Inicio and Esfuerzo", async () => {
    const user = userEvent.setup();
    render(
      <ExerciseVisualPlayer
        exerciseId="chair-squat"
        variantId="bodyweight"
      />
    );

    const svg = screen.getByRole("img", {
      name: /sentadilla asistida en silla/i,
    });
    expect(svg.tagName.toLowerCase()).toBe("svg");

    const faseBadge = screen.getByTestId("visual-phase-label");
    expect(faseBadge).toHaveTextContent("Posición 1 · Inhala");

    await user.click(screen.getByRole("button", { name: "Esfuerzo" }));
    expect(faseBadge).toHaveTextContent("Posición 2 · Exhala");

    await user.click(screen.getByRole("button", { name: "Inicio" }));
    expect(faseBadge).toHaveTextContent("Posición 1 · Inhala");
  });

  it("toggles guide animation play/pause button state", async () => {
    const user = userEvent.setup();
    render(
      <ExerciseVisualPlayer
        exerciseId="seated-shoulder-press"
        variantId="neutral-grip"
      />
    );

    const toggleButton = screen.getByRole("button", { name: /animar guía/i });
    expect(toggleButton).toHaveAttribute("aria-pressed", "false");

    await user.click(toggleButton);
    expect(
      screen.getByRole("button", { name: /pausar guía/i })
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("updates diagram visual details when switching chest-press variants", () => {
    const { rerender } = render(
      <ExerciseVisualPlayer
        exerciseId="chest-press"
        variantId="wall-pushup"
      />
    );
    expect(screen.getByTestId("diagram-chest-wall")).toHaveAttribute(
      "data-variant",
      "wall-pushup"
    );

    rerender(
      <ExerciseVisualPlayer
        exerciseId="chest-press"
        variantId="floor-press"
      />
    );
    expect(screen.getByTestId("diagram-chest-floor")).toHaveAttribute(
      "data-variant",
      "floor-press"
    );
  });
});
