/** Extra scroll distance holds a scene at its centre without slowing neighbours. */
export function scrollTiming(holds: number[]) {
  let extra = 0;
  const centres = holds.map((hold, index) => {
    const centre = index + extra;
    extra += Math.max(0, hold);
    return centre;
  });
  const steps = Math.max(1, holds.length - 1 + extra);
  const positionAt = (distance: number) => {
    const raw = Math.max(0, Math.min(steps, distance));
    let elapsed = 0;
    for (let index = 0; index < holds.length; index++) {
      const start = centres[index] ?? index;
      const hold = Math.max(0, holds[index] ?? 0);
      if (raw < start) return raw - elapsed;
      if (raw <= start + hold) return index;
      elapsed += hold;
    }
    return holds.length - 1;
  };
  return { centres, steps, positionAt };
}