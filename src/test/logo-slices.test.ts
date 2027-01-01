import { describe, expect, it } from "vitest";
import { LOGO_DESIGNS, SLICE_COUNT, doorSliceAt, portalSliceAt, sliceAt, sliceLayout } from "@/components/lexhy/voyage/logo-slices";

describe("Lexhy L slice assemblies", () => {
  it("opens whole L elements into an eight-part aperture with distinct depth levels", () => {
    const portal = Array.from({ length: SLICE_COUNT }, (_, i) => portalSliceAt(i, 1));
    expect(new Set(portal.map(p => p.z)).size).toBe(8);
    for (let i = 0; i < SLICE_COUNT; i++) {
      expect(portalSliceAt(i, 0)).toEqual(sliceLayout(i, 0));
      const p = portalSliceAt(i, 1);
      const base = sliceLayout(i, 0);
      expect(Math.hypot(p.x, p.y)).toBeCloseTo(Math.hypot(Math.abs(base.x) + 0.65, Math.abs(base.y) + 0.18));
      expect(p.scale).toBeCloseTo(1 - Math.floor(i / 2) * 0.035);
      for (let t = 0; t <= 1; t += 0.01) {
        expect(Object.values(portalSliceAt(i, t)).every(Number.isFinite)).toBe(true);
      }
    }
  });
  it("aligns mirrored L pairs into four precise nested frames before passage", () => {
    for (let layer = 0; layer < 4; layer++) {
      const left = portalSliceAt(layer * 2, 0.72);
      const right = portalSliceAt(layer * 2 + 1, 0.72);
      expect(left.x).toBeCloseTo(-right.x);
      expect(left.y).toBeCloseTo(-right.y);
      expect(left.rz).toBeCloseTo(layer * Math.PI / 4);
      expect(right.rz).toBeCloseTo(left.rz);
      expect(left.scale).toBeCloseTo(right.scale);
    }
  });
  it("opens two complete Lexhy door leaves without fragmenting their layers", () => {
    for (let i = 0; i < SLICE_COUNT; i++) {
      const closed = sliceLayout(i, 0);
      expect(doorSliceAt(i, 0)).toEqual(closed);
      const open = doorSliceAt(i, 1);
      expect(open.scale).toBe(1);
      expect(open.ry).toBe((i % 2 === 0 ? -1 : 1) * 1.05);
      for (const t of [0.15, 0.35, 0.65, 1]) {
        const leaf = doorSliceAt(i, t);
        const next = doorSliceAt((i + 2) % SLICE_COUNT, t);
        const nextBase = sliceLayout((i + 2) % SLICE_COUNT, 0);
        expect(Math.hypot(leaf.x - next.x, leaf.y - next.y, leaf.z - next.z))
          .toBeCloseTo(Math.abs(closed.z - nextBase.z));
        expect([leaf.rx, leaf.ry, leaf.rz, leaf.scale]).toEqual([next.rx, next.ry, next.rz, next.scale]);
      }
    }
  });
  it("unlocks in distinct release, counter-turn and unfold stages", () => {
    const released = doorSliceAt(0, 0.15);
    expect(released.x).toBeLessThan(sliceLayout(0, 0).x);
    expect(released.ry).toBe(0);
    expect(released.rz).toBe(0);
    const turned = doorSliceAt(0, 0.4);
    expect(turned.rz).toBeLessThan(0);
    expect(turned.ry).toBe(0);
    expect(doorSliceAt(0, 0.75).ry).toBeLessThan(0);
    expect(doorSliceAt(1, 0.75).ry).toBeGreaterThan(0);
    expect(doorSliceAt(0, -1)).toEqual(sliceLayout(0, 0));
    expect(doorSliceAt(0, 2)).toEqual(doorSliceAt(0, 1));
  });
  it("keeps eight plates aligned as two original L silhouettes", () => {
    expect(SLICE_COUNT).toBe(8);
    for (let i = 0; i < 8; i++) {
      const plate = sliceAt(i, 0);
      expect(plate.scale).toBe(1);
      expect(plate.x).toBe((i % 2 === 0 ? -1 : 1) * 18.5 / 48);
      expect(plate.z).toBe((Math.floor(i / 2) - 1.5) * 0.042);
    }
  });
  it("forms a circle from the plates themselves", () => {
    const centres = Array.from({ length: 8 }, (_, i) => sliceAt(i, 1));
    for (const p of centres) expect(Math.hypot(p.x, p.y)).toBeCloseTo(1.04);
    expect(new Set(centres.map(p => `${p.x.toFixed(3)},${p.y.toFixed(3)}`)).size).toBe(8);
  });
  it("opens a clear passage between two gate columns", () => {
    for (let i = 0; i < 8; i++) {
      const p = sliceAt(i, 2);
      expect(Math.abs(p.x)).toBe(0.78);
      expect(p.ry).toBe((i % 2 === 0 ? -1 : 1) * 0.68);
      expect(p.y).toBe((Math.floor(i / 2) - 1.5) * 0.55);
    }
  });
  it("forms a fourfold geometric pattern with continuous finite transitions", () => {
    expect(sliceAt(0, 3).rz).toBe(0);
    expect(sliceAt(2, 3).rz).toBe(Math.PI / 2);
    for (let i = 0; i < 8; i++) {
      const p = sliceAt(i, 1.5);
      expect(p.x).toBeCloseTo((sliceLayout(i, 1).x + sliceLayout(i, 2).x) / 2);
      for (let a = 0; a <= 3; a += 0.05) expect(Object.values(sliceAt(i, a)).every(Number.isFinite)).toBe(true);
    }
  });
  it("provides four distinct additional formations from the same eight plates", () => {
    expect(LOGO_DESIGNS.slice(4, 8)).toEqual(["diamond", "weave", "chevron", "helix"]);
    const layouts = LOGO_DESIGNS.map((_, design) => Array.from({ length: SLICE_COUNT }, (_, i) => sliceAt(i, design)));
    expect(new Set(layouts.map(layout => JSON.stringify(layout))).size).toBe(9);
    for (const layout of layouts.slice(4)) {
      expect(new Set(layout.map(p => `${p.x},${p.y},${p.z}`)).size).toBe(8);
      for (const p of layout) expect(p.scale).toBeGreaterThan(0);
    }
  });
  it("keeps every transition finite and reaches the final relationship formation", () => {
    for (let i = 0; i < SLICE_COUNT; i++) {
      for (let a = 0; a <= 8; a += 0.05) expect(Object.values(sliceAt(i, a)).every(Number.isFinite)).toBe(true);
      expect(sliceAt(i, 7)).toEqual(sliceLayout(i, 7));
      expect(sliceAt(i, 20)).toEqual(sliceLayout(i, 8));
    }
  });
});