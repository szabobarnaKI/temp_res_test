// Frame-timing statistics from requestAnimationFrame timestamps (ms).

export function median(a) {
  if (!a.length) return NaN;
  const s = [...a].sort((p, q) => p - q), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** 0.1.83 (D94): duration of one display frame (ms) = mean of the ordinary intervals (0.5 to 1.5 x the median), so a missed
 *  frame does not count. Browsers round frame times (iPhone 1 ms, Chrome 0.1 ms): the median of 16, 17, 17 ms is 17 ms
 *  = 58.8 Hz on a true 60 Hz screen; the mean averages the rounding out. */
export function framePeriod(ts) {
  const iv = [];
  for (let i = 1; i < ts.length; i++) iv.push(ts[i] - ts[i - 1]);
  const med = median(iv), ok = iv.filter(v => v > 0.5 * med && v < 1.5 * med);
  return ok.length ? ok.reduce((s, v) => s + v, 0) / ok.length : NaN;
}

/** whole display frames (at least 1) in a time on screen of `ms`; `period` = duration of one frame (framePeriod) */
export const framesShown = (ms, period) => Math.max(1, Math.round(ms / period));

/** @param {number[]} ts frame timestamps (ms) @param {number} nominal display period (ms)
 *  @param {number} maxGapMs interval above which a display frame counts as missed */
export function frameStats(ts, nominal, maxGapMs) {
  const iv = [];
  for (let i = 1; i < ts.length; i++) iv.push(ts[i] - ts[i - 1]);
  const n = iv.length;
  const mean = n ? iv.reduce((s, v) => s + v, 0) / n : NaN;
  const med = median(iv);
  const max = n ? Math.max(...iv) : NaN;
  let dropped = 0, gaps = 0, maxGapFrame = null;
  // maxGapFrame: 1-based number of the frame that ENDS the longest interval (2 = the first interval),
  // so a drop at stimulus onset shows as 2 and one just before the response as nFrames
  if (n) maxGapFrame = iv.indexOf(max) + 2;
  for (const v of iv) {
    if (nominal > 0 && v > 1.5 * nominal) dropped += Math.max(1, Math.round(v / nominal) - 1);
    if (v > maxGapMs) gaps++;
  }
  return { nFrames: ts.length, meanMs: mean, medianMs: med, maxMs: max,
    meanHz: 1000 / mean, medianHz: 1000 / med, dropped, gaps, maxGapFrame, intervals: iv };
}

/** 0.1.25: number of frame intervals at the end of `ts` (frame times, ms) that are longer than gapMs, in a row. */
export function missedInARow(ts, gapMs, max = 10) {
  let k = 0;
  for (let i = ts.length - 1; i > 0 && k < max; i--) { if (ts[i] - ts[i - 1] > gapMs) k++; else break; }
  return k;
}
