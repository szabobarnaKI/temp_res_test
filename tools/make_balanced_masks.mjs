// 0.1.85 (D96): makes the pattern list of js/masks.js. Random line-piece patterns (js/it.js linePattern) are tried seed by seed
// and kept only when left and right are about equally black in every zone below. Usage: node tools/make_balanced_masks.mjs
// Holds for the default figure (25/30 mm lines, 3 mm wide, 12 deg tilt). Independent check: tools/mask_balance_ref.py.
import fs from 'node:fs';
import { linePattern, itFigureFrom } from '../js/it.js';
import { readConfig } from '../js/config.js';
const N = 132, FIRST = 100001, STEP = 0.3;
const g = itFigureFrom(readConfig('?test=1').cfg), x1 = g.nx * g.cellMm / 2, y0 = g.noiseTopMm, y1 = y0 + g.ny * g.cellMm, a = g.tiltDeg * Math.PI / 180;
// right-hand zones as point lists; the left ones are their mirror images. Leg frame as in ItFigure._leg.
const leg = (from, to, half) => { const o = [];
  for (let v = from + STEP / 2; v < to; v += STEP) for (let u = -half + STEP / 2; u < half; u += STEP)
    o.push([g.gapMm / 2 + u * Math.cos(a) + v * Math.sin(a), -g.longMm / 2 - u * Math.sin(a) + v * Math.cos(a)]);
  return o; };
const box = (top) => { const o = [];
  for (let y = top + STEP / 2; y < y1; y += STEP) for (let x = STEP / 2; x < x1; x += STEP) if (Math.hypot(x, y) > g.fixMm / 2 + 0.8) o.push([x, y]);
  return o; };
const ZONES = [[leg(g.shortMm, g.longMm, 1.5), 0.08], [leg(g.shortMm - 1, g.longMm + 1, 2.5), 0.08], [leg(0, g.longMm, 1.5), 0.06], [box(5), 0.05], [box(y0), 0.03]];
const inPiece = (pcs, X, Y) => pcs.some(p => { const dx = X - p.x, dy = Y - p.y; return Math.abs(dx * p.c + dy * p.s) <= g.lineMm / 2 && Math.abs(-dx * p.s + dy * p.c) <= p.len / 2; });
const share = (pcs, pts, m) => pts.reduce((n, [x, y]) => n + inPiece(pcs, m * x, y), 0) / pts.length;
const seeds = []; let tried = 0;
for (let seed = FIRST; seeds.length < N; seed++) {
  tried++;
  const pcs = linePattern(g, seed).map(p => ({ ...p, c: Math.cos(p.deg * Math.PI / 180), s: Math.sin(p.deg * Math.PI / 180) }));
  const ok = ZONES.every(([pts, lim], i) => { const r = share(pcs, pts, 1), l = share(pcs, pts, -1);
    if (Math.abs(r - l) > lim) return false;
    if (i === 0 && ((r + l) / 2 < 0.35 || (r + l) / 2 > 0.73)) return false;   // leg ends neither bare nor solid, on average as black as the rest
    return i < 4 || Math.abs((r + l) / 2 - 0.555) < 0.05; });  // usual total black
  if (ok) seeds.push(seed);
}
const rows = []; for (let i = 0; i < N; i += 11) rows.push('  ' + seeds.slice(i, i + 11).join(', ') + ',');
fs.writeFileSync(new URL('../js/masks.js', import.meta.url), `// Made by tools/make_balanced_masks.mjs, do not edit. 0.1.85 (D96): seeds of the line-piece masks that are about equally
// black on the left and right (leg ends, whole legs, lower part, whole half); ${N} of ${tried} random patterns passed.
export const BALANCED_MASKS = Object.freeze([
${rows.join('\n')}
]);
`);
console.log(`${N} of ${tried}`);
