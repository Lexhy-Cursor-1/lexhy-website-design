// Deterministic assembly: the same eight L-shaped plates form every design.
export const SLICE_COUNT = 8;
export const LOGO_DESIGNS = ["mark", "circle", "gate", "pinwheel", "diamond", "weave", "chevron", "helix", "relationship"] as const;
export type SlicePose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; scale: number };

/** Release, counter-turn and unfold two rigid L leaves like a precision puzzle. */
export function doorSliceAt(index: number, opening: number): SlicePose {
  const base = sliceLayout(index, 0);
  const side = index % 2 === 0 ? -1 : 1;
  const t = Math.min(1, Math.max(0, opening));
  if (t === 0) return base;
  const phase = (start: number, end: number) => {
    const p = Math.min(1, Math.max(0, (t - start) / (end - start)));
    return p * p * (3 - 2 * p);
  };
  const release = phase(0, 0.28);
  const turn = phase(0.16, 0.58);
  const unfold = phase(0.4, 1);
  const rz = turn === 0 ? 0 : side * Math.PI / 8 * turn * (1 - unfold * 0.6);
  const ry = unfold === 0 ? 0 : side * 1.05 * unfold;
  // Transform the depth stack as one rigid leaf, not eight loose fragments.
  const depthX = Math.sin(ry) * base.z;
  return {
    ...base,
    x: base.x + side * (0.08 * release + 0.54 * unfold) + depthX * Math.cos(rz),
    y: base.y + side * 0.1 * turn * (1 - unfold) + depthX * Math.sin(rz),
    z: base.z * Math.cos(ry) + 0.12 * release - 0.4 * unfold,
    ry,
    rz,
  };
}

/** Four paired L frames release in sequence, then counter-turn into alignment. */
export function portalSliceAt(index: number, opening: number): SlicePose {
  const t = Math.min(1, Math.max(0, opening));
  const layer = Math.floor(index / 2);
  const side = index % 2 === 0 ? -1 : 1;
  const base = sliceLayout(index, 0);
  const leaf = doorSliceAt(index, Math.min(1, t / 0.5));
  const phase = (start: number, end: number) => {
    const p = Math.min(1, Math.max(0, (t - start) / (end - start)));
    return p * p * p * (p * (p * 6 - 15) + 10);
  };
  const blend = phase(0.22 + layer * 0.035, 0.48 + layer * 0.055);
  const align = phase(0.48, 0.72);
  const direction = layer % 2 === 0 ? 1 : -1;
  const angle = layer * Math.PI / 4 + direction * Math.PI / 8 * (1 - align);
  const x = base.x + side * 0.65;
  const y = base.y + side * 0.18;
  const target: SlicePose = {
    x: x * Math.cos(angle) - y * Math.sin(angle),
    y: x * Math.sin(angle) + y * Math.cos(angle),
    z: -layer * 0.48 - (index % 2) * 0.05,
    rx: 0,
    ry: 0,
    rz: angle,
    scale: 1 - layer * 0.035,
  };
  const mix = (a: number, b: number) => a + (b - a) * blend;
  return {
    x: mix(leaf.x, target.x), y: mix(leaf.y, target.y), z: mix(leaf.z, target.z),
    rx: mix(leaf.rx, target.rx), ry: mix(leaf.ry, target.ry), rz: mix(leaf.rz, target.rz),
    scale: mix(leaf.scale, target.scale),
  };
}

export function sliceLayout(index: number, design: number): SlicePose {
  const side = index % 2 === 0 ? -1 : 1;
  const layer = Math.floor(index / 2);
  const base = { x: side * 18.5 / 48, y: side * 2.5 / 48, z: (layer - 1.5) * 0.042, rx: 0, ry: 0, rz: 0, scale: 1 };
  if (design === 0) return base;
  if (design === 1) {
    const angle = index * Math.PI / 4;
    return { ...base, x: Math.cos(angle) * 1.04, y: Math.sin(angle) * 1.04, z: 0, rz: angle - Math.PI / 4, scale: 0.42 };
  }
  if (design === 2) {
    return { ...base, x: side * 0.78, y: (layer - 1.5) * 0.55, z: 0.12, ry: side * 0.68, rz: side === 1 ? Math.PI : 0, scale: 0.38 };
  }
  if (design === 3) {
    const angle = layer * Math.PI / 2;
    return { ...base, x: Math.cos(angle) * 0.8, y: Math.sin(angle) * 0.8, z: side * 0.11, rz: angle + (side === 1 ? Math.PI : 0), scale: 0.47 };
  }
  if (design === 4) {
    const angle = layer * Math.PI / 2;
    const tangent = side * 0.27;
    return { ...base, x: Math.cos(angle) * 0.86 - Math.sin(angle) * tangent, y: Math.sin(angle) * 0.86 + Math.cos(angle) * tangent, z: side * 0.045, rz: angle + Math.PI / 4, scale: 0.36 };
  }
  if (design === 5) {
    return { ...base, x: (index % 4 - 1.5) * 0.54, y: (Math.floor(index / 4) - 0.5) * 0.86, z: side * 0.09, rz: (index % 2) * Math.PI, scale: 0.34 };
  }
  if (design === 6) {
    return { ...base, x: side * (0.24 + layer * 0.23), y: 0.85 - layer * 0.48, z: side * 0.055, rz: side * Math.PI / 4, scale: 0.33 };
  }
  if (design === 8) {
    // Two complete Lexhy frames, turned together and linked at their corners.
    const frame = layer < 2 ? -1 : 1;
    const angle = Math.PI / 4;
    const scale = 0.62;
    return { ...base, x: frame * 0.51 + (base.x * Math.cos(angle) - base.y * Math.sin(angle)) * scale, y: frame * 0.16 + (base.x * Math.sin(angle) + base.y * Math.cos(angle)) * scale, z: frame * 0.07 + (layer % 2) * 0.034, rz: angle, scale };
  }
  const angle = index * Math.PI / 3;
  return { ...base, x: Math.cos(angle) * 0.56, y: (index - 3.5) * 0.29, z: Math.sin(angle) * 0.28, ry: Math.sin(angle) * 0.3, rz: angle / 2, scale: 0.3 };
}

export function sliceAt(index: number, assembly: number): SlicePose {
  const last = LOGO_DESIGNS.length - 1;
  const value = Math.min(last, Math.max(0, assembly));
  const design = Math.floor(value);
  const from = sliceLayout(index, design);
  const to = sliceLayout(index, Math.min(last, design + 1));
  const t = value - design;
  const mix = (a: number, b: number) => a + (b - a) * t;
  return { x: mix(from.x, to.x), y: mix(from.y, to.y), z: mix(from.z, to.z), rx: mix(from.rx, to.rx), ry: mix(from.ry, to.ry), rz: mix(from.rz, to.rz), scale: mix(from.scale, to.scale) };
}