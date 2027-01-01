import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Journey } from "@/components/lexhy/voyage/journey";
import { PLACES } from "@/components/lexhy/voyage/timeline";

// Isolate pointer handling from the browser-only animation lifecycle.
vi.mock("react", async (importOriginal) => ({
  ...await importOriginal<typeof import("react")>(),
  useEffect: vi.fn(),
}));

afterEach(cleanup);

describe("Journey touch scrolling", () => {
  it("does not capture finger swipes for logo dragging", () => {
    const { container } = render(<Journey label="Touch test" scenes={[
      { label: "Opening", place: PLACES.away, content: <h1>Invite only.</h1> },
    ]} />);
    const canvas = container.querySelector("canvas");
    if (!canvas) throw new Error("Missing journey canvas");
    const capture = vi.fn();
    canvas.setPointerCapture = capture;
    const event = new Event("pointerdown", { bubbles: true });
    Object.defineProperties(event, {
      pointerType: { value: "touch" },
      pointerId: { value: 1 },
      clientX: { value: 200 },
      clientY: { value: 600 },
    });
    fireEvent(canvas, event);
    expect(capture).not.toHaveBeenCalled();
  });
});