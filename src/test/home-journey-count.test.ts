import { describe, expect, it } from "vitest";
import { homeScenes } from "@/components/lexhy/voyage/home-scenes";

describe("Main journey length limit", () => {
  it("stays within the owner’s 38-scene maximum without duplicating scene identities", () => {
    expect(homeScenes.length).toBeLessThanOrEqual(38);
    expect(new Set(homeScenes.map(scene => scene.label)).size).toBe(homeScenes.length);
  });
});