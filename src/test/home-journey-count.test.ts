import { describe, expect, it } from "vitest";
import { homeScenes } from "@/components/lexhy/voyage/home-scenes";

describe("Main journey's lucky total", () => {
  it("contains exactly 60 scenes without duplicating scene identities", () => {
    expect(homeScenes).toHaveLength(60);
    expect(new Set(homeScenes.map(scene => scene.label)).size).toBe(60);
  });
});