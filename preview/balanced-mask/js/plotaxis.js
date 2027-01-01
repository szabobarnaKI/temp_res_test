// 0.1.80 (D89, Barna 2026-12-31: "Use 0.5 as default minimum, and change flexibly if any measurement point shown is below that.")
/** Vertical axis of the P(correct) result plot: lowest value and the values with a line and a label.
 *  0.5 = guessing; if a plotted point lies below it, the axis goes down to the next lower 0.1. */
export function accAxis(points) {
  const min = Math.min(0.5, ...points);
  const lo = min < 0.5 ? Math.max(0, Math.floor(min * 10 + 1e-9) / 10) : 0.5;
  const ticks = [0.5, 0.75, 1];
  if (lo <= 0.1) ticks.unshift(0.25);
  if (lo < 0.5) ticks.unshift(lo);
  return { lo, ticks };
}
