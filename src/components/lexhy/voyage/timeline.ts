// How the 3D Lexhy network is placed in each scene of a scroll journey.

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const smooth = (value: number) => value * value * (3 - 2 * value);

export type Pose = {
  x: number;
  y: number;
  /** size of the whole network */
  s: number;
  /** rotation of the node cloud */
  yaw: number;
  /** rotation of the Lexhy emblem */
  turn: number;
  /** Opening of the two relief-gate leaves. */
  gate: number;
  /** L plates: original mark, circle, gate and engineered geometric formations. */
  assembly: number;
  pitch: number;
  camY: number;
  /** how visible the water surface is */
  ground: number;
  /** highlighted key node: -1 none, 4 all */
  focus: number;
  /** how visible the node names are */
  labels: number;
  /** Visibility of the explanatory node cloud; absent from the closing mark. */
  connections: number;
};

type Place = Partial<Pose> & Pick<Pose, "x" | "y" | "s">;
export type Placement = { wide: Place; tall: Place };

const at = (x: number, y: number, s: number, extra: Partial<Pose> = {}): Place => ({
  x,
  y,
  s,
  ...extra,
});

export const PLACES = {
  openingDoor: {
    wide: at(0, -1.25, 0.9, { assembly: 0, gate: 0.45, turn: 0, yaw: 0, camY: 0, ground: 0, connections: 0 }),
    tall: at(0, -1.3, 0.6, { assembly: 0, gate: 0.45, turn: 0, yaw: 0, camY: 0, ground: 0, connections: 0 }),
  },
  hero: { wide: at(-2.05, -0.62, 0.9, { labels: 1 }), tall: at(0, -0.1, 0.57, { labels: 1 }) },
  right: {
    wide: at(1.9, 0.05, 0.92, { focus: 3, pitch: 0.08, labels: 1 }),
    tall: at(0, 0.1, 0.6, { focus: 3, pitch: 0.08, labels: 1 }),
  },
  left: {
    wide: at(-1.9, 0.05, 0.92, { focus: 2, pitch: -0.05, labels: 1 }),
    tall: at(0, 0.1, 0.6, { focus: 2, pitch: -0.05, labels: 1 }),
  },
  low: {
    wide: at(0, -1.2, 0.62, { focus: 4, pitch: 0.4, camY: 2.3, labels: 1 }),
    tall: at(0, -0.42, 0.52, { focus: 4, pitch: 0.4, camY: 2.4, labels: 1 }),
  },
  /** opening of an inner page, where the words run long */
  pageHero: {
    wide: at(-2.3, -0.5, 0.86, { labels: 1 }),
    tall: at(0, 0.62, 0.46, { labels: 1 }),
  },
  /** under a giant statement */
  below: {
    wide: at(0, -1.35, 0.6, { pitch: 0.25, camY: 1.6 }),
    tall: at(0, -1.12, 0.44, { pitch: 0.25, camY: 1.6 }),
  },
  /** small, below a large picture */
  under: { wide: at(0, -1.72, 0.3), tall: at(0, -1.4, 0.29) },
  /** out of the way of busy scenes */
  away: { wide: at(0, -4.4, 0.2, { ground: 0 }), tall: at(0, -4.4, 0.2, { ground: 0 }) },
  /** words on the right, emblem on the left */
  aside: {
    wide: at(-2.55, 0, 0.72, { ground: 0, camY: 0.2 }),
    tall: at(0, 0.95, 0.45, { ground: 0, camY: 0.2 }),
  },
  /** words on the left, emblem on the right */
  beside: {
    wide: at(2.55, -0.15, 0.7, { ground: 0.5 }),
    tall: at(0, -1.38, 0.3, { ground: 0.5 }),
  },
  end: {
    wide: at(0, -1.3, 0.65, { ground: 0, camY: 0, assembly: 0, turn: 0, yaw: 0, pitch: 0, gate: 0, labels: 0, connections: 0 }),
    tall: at(0, -1.85, 0.4, { ground: 0, camY: 0, assembly: 0, turn: 0, yaw: 0, pitch: 0, gate: 0, labels: 0, connections: 0 }),
  },
} satisfies Record<string, Placement>;

/** Full poses for a journey: the network keeps turning as the scenes pass. */
export function buildPoses(places: Placement[], isPortrait: boolean): Pose[] {
  return places.map((placement, i) => ({
    yaw: -0.3 + i * 0.62,
    turn: i === 0 ? -0.4 : i % 2 ? 0.4 : -0.35,
    gate: i === 0 ? 0 : 1,
    assembly: i === 0 ? 0 : 1 + ((i - 1) % 3),
    pitch: 0,
    camY: 0.9,
    ground: 1,
    focus: -1,
    labels: 0,
    connections: 1,
    ...(isPortrait ? placement.tall : placement.wide),
  }));
}

/** Pose at a fractional scene position. Each scene holds still briefly, then travels. */
export function poseAt(poses: Pose[], position: number): Pose {
  const last = poses.length - 1;
  const s = Math.min(last, Math.max(0, position));
  const index = Math.max(0, Math.min(last - 1, Math.floor(s)));
  const from = poses[index] as Pose;
  const to = poses[index + 1] ?? from;
  const t = smooth(clamp01((s - index - 0.18) / 0.64));
  const mix = (a: number, b: number) => a + (b - a) * t;
  return {
    x: mix(from.x, to.x),
    y: mix(from.y, to.y),
    s: mix(from.s, to.s),
    yaw: mix(from.yaw, to.yaw),
    turn: mix(from.turn, to.turn),
    gate: mix(from.gate, to.gate),
    assembly: mix(from.assembly, to.assembly),
    pitch: mix(from.pitch, to.pitch),
    camY: mix(from.camY, to.camY),
    ground: mix(from.ground, to.ground),
    focus: t < 0.5 ? from.focus : to.focus,
    labels: mix(from.labels, to.labels),
    connections: mix(from.connections, to.connections),
  };
}
