import { describe, expect, it } from "vitest";
import { homeScenes } from "@/components/lexhy/voyage/home-scenes";

describe("Main journey length limit", () => {
  it("keeps the owner’s 38-scene count without duplicating scene identities", () => {
    expect(homeScenes.length).toBe(38);
    expect(new Set(homeScenes.map(scene => scene.label)).size).toBe(homeScenes.length);
  });
});