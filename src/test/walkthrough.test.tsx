import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Walkthrough } from "@/components/lexhy/walkthrough";

describe("Walkthrough playback", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });
  it("advances through member steps, pauses, and supports previous and next", () => {
    render(<Walkthrough onAudienceChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Step 1: Make yourself at home" })).toHaveAttribute(
      "aria-current",
      "step",
    );
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.getByRole("button", { name: "Step 2: Start with a question" })).toHaveAttribute(
      "aria-current",
      "step",
    );
    fireEvent.click(screen.getByRole("button", { name: "Pause walkthrough" }));
    act(() => vi.advanceTimersByTime(15000));
    expect(screen.getByRole("button", { name: "Step 2: Start with a question" })).toHaveAttribute(
      "aria-current",
      "step",
    );
    fireEvent.click(screen.getByRole("button", { name: "Previous step" }));
    expect(screen.getByRole("button", { name: "Step 1: Make yourself at home" })).toHaveAttribute(
      "aria-current",
      "step",
    );
    fireEvent.click(screen.getByRole("button", { name: "Previous step" }));
    expect(screen.getByRole("button", { name: "Step 6: Meet your network" })).toHaveAttribute(
      "aria-current",
      "step",
    );
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(screen.getByRole("button", { name: "Step 1: Make yourself at home" })).toHaveAttribute(
      "aria-current",
      "step",
    );
  });
  it("does not autoplay when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: () => true,
    }));
    render(<Walkthrough onAudienceChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Play walkthrough" })).toBeVisible();
    act(() => vi.advanceTimersByTime(15000));
    expect(screen.getByRole("button", { name: "Step 1: Make yourself at home" })).toHaveAttribute(
      "aria-current",
      "step",
    );
  });
  it("shows all four law firm steps, including conflict checks, Teams and summaries", () => {
    render(<Walkthrough audience="firms" onAudienceChange={() => {}} />);
    expect(
      screen.getByText("Run a conflict check, take the call on Teams, and share the summary."),
    ).toBeVisible();
    expect(screen.getAllByRole("button", { name: /^Step \d:/ })).toHaveLength(4);
    fireEvent.click(screen.getByRole("button", { name: "Step 4: Take the conversation further" }));
    expect(
      screen.getByRole("img", { name: "Law firm phone illustration: A considered call" }),
    ).toBeVisible();
  });
});
