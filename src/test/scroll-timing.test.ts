import { describe, expect, it } from "vitest";
import { scrollTiming } from "@/components/lexhy/voyage/scroll-timing";

describe("scene reading time", () => {
  it("holds Nearby for an extra scene-length of scrolling", () => {
    const timing = scrollTiming([0, 1, 0, 0]);
    expect(timing.steps).toBe(4);
    for (const distance of [1, 1.25, 1.5, 1.75, 2]) {
      expect(timing.positionAt(distance)).toBe(1);
    }
    expect(timing.positionAt(0.5)).toBe(0.5);
    expect(timing.positionAt(2.5)).toBe(1.5);
    expect(timing.centres[2]).toBe(3);
    expect(timing.positionAt(4)).toBe(3);
  });
  it("preserves normal scene timing when there is no extra hold", () => {
    const timing = scrollTiming([0, 0, 0]);
    expect(timing.steps).toBe(2);
    expect(timing.positionAt(0.75)).toBe(0.75);
    expect(timing.positionAt(1.5)).toBe(1.5);
  });
});