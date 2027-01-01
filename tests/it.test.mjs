// js/it.js (masked inspection time, 0.1.35) against the independent numpy reference tools/it_ref.py
// (fixtures tests/fixtures/it_cases.json), plus the session flow.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeItPsi, itEstimate, pCorrect, ItSession } from '../js/it.js';
import { DEFAULTS, readConfig } from '../js/config.js';
import { mulberry32 } from '../js/trials.js';

const F = JSON.parse(readFileSync(new URL('./fixtures/it_cases.json', import.meta.url)));
const cfg = { ...DEFAULTS, ...F.cfg };

test('IT: placement entropies, chosen duration and estimate match tools/it_ref.py', () => {
  for (const c of F.cases) {
    const psi = makeItPsi(cfg);
    for (const [x, y] of c.data) psi.update(x, y);
    const e = psi.expectedEntropies();
    assert.equal(e.length, c.entropies.length);
    for (let i = 0; i < e.length; i++) assert.ok(Math.abs(e[i] - c.entropies[i]) < 1e-8, `entropy ${i}: ${e[i]} vs ${c.entropies[i]}`);
    const n = psi.next();
    assert.ok(n.x === c.nextX || Math.abs(c.entropies[n.index] - c.minEntropy) < 1e-9, `next ${n.x} vs ${c.nextX}`);
    const est = itEstimate(c.data.map(d => d[0]), c.data.map(d => d[1]), cfg);
    for (const k of Object.keys(c.estimate)) {
      assert.ok(Math.abs(est[k] - c.estimate[k]) < 1e-7 * Math.max(1, Math.abs(c.estimate[k])), `${k} ${est[k]} vs ${c.estimate[k]}`);
    }
  }
});

test('IT: model has guess 1/2, 75% at a without lapse, ceiling 1 - lapse', () => {
  assert.equal(pCorrect(5, 5, 3, 0), 0.75);
  assert.ok(Math.abs(pCorrect(0.01, 5, 3, 0.04) - 0.5) < 1e-6);
  assert.ok(Math.abs(pCorrect(1e4, 5, 3, 0.04) - 0.96) < 1e-6);
});

test('IT session (0.1.54): 2 warm-up, 78 main trials (every 16th easy), long side balanced, recovers a simulated IT', () => {
  const { cfg: c } = readConfig('?test=1');
  const rng = mulberry32(7), sim = mulberry32(99);
  const s = new ItSession(c, rng, 60);
  while (!s.done) {
    const t = s.next();
    const correct = sim() < pCorrect(t.itFrames, 7, 4, 0.02);
    s.record({ frameOk: true, rtMs: 800, frames: {}, response: correct === (t.dir === 1) ? 'cw' : 'ccw' });
  }
  const ph = p => s.attempts.filter(a => a.phase === p);
  assert.equal(ph('warmup').length, 2); assert.equal(ph('easy').length, 4); assert.equal(ph('psi').length, 74);
  assert.ok(ph('warmup').every(a => a.itFrames === 24));
  assert.ok(ph('psi').every(a => Number.isInteger(a.itFrames) && a.itFrames >= 1 && a.itFrames <= 30));
  const left = s.attempts.filter(a => a.dir === 1).length;
  assert.ok(Math.abs(left - 40) <= 2, `left ${left}`);   // 0.1.58: balanced per duration, run total 40 +- 2
  const { x, y } = s.fitData();
  const est = itEstimate(x, y, c);
  assert.ok(est.validCurve && est.itLo < 7 && est.itHi > 7, JSON.stringify(est));
});

test('IT session (0.1.58, D65): long side balanced at every duration, run total within 40 +- 2', () => {
  for (const seed of [3, 11, 25, 40]) {
    const { cfg: c } = readConfig('?test=1');
    const s = new ItSession(c, mulberry32(seed), 60), sim = mulberry32(seed + 500);
    while (!s.done) {
      const t = s.next();
      const right = sim() < (t.dir === -1 ? 0.75 : 0.45);   // biased toward answering right
      s.record({ frameOk: true, rtMs: 700, frames: {}, response: right ? 'ccw' : 'cw' });
    }
    const lv = new Map();
    for (const a of s.attempts) lv.set(a.itFrames, (lv.get(a.itFrames) ?? 0) + a.dir);
    for (const [f, d] of lv) assert.ok(Math.abs(d) <= 1, `seed ${seed}: ${f} frames left-right ${d}`);
    const left = s.attempts.filter(a => a.dir === 1).length;
    assert.ok(Math.abs(left - 40) <= 2, `seed ${seed}: left ${left}`);
  }
  const { cfg: c0 } = readConfig('?test=1&itSideBalance=0');   // old behaviour: exact 40/40 over the run
  const s0 = new ItSession(c0, mulberry32(3), 60);
  while (!s0.done) s0.record({ frameOk: true, rtMs: 700, frames: {}, response: 'ccw' });
  assert.equal(s0.attempts.filter(a => a.dir === 1).length, 40);
  assert.throws(() => readConfig('?test=1&itSideBalance=2'));
});

test('IT session: invalid trials are shown again, not counted', () => {
  const { cfg: c } = readConfig('?test=1&itTrials=8&itWarmup=2&itEqual=0');
  const s = new ItSession(c, mulberry32(1), 60);
  s.record({ frameOk: false, rtMs: 500, frames: {}, response: 'cw' });   // dropped frame
  let n = 1;
  while (!s.done) { s.record({ frameOk: true, rtMs: 500, frames: {}, response: 'cw' }); n++; }
  assert.equal(n, 11); assert.equal(s.fitData().x.length, 10);
});

test('IT session (0.1.45): a trial with a dropped frame counts at the duration actually shown', () => {
  const { cfg: c } = readConfig('?test=1&itTrials=4&itWarmup=1&itEqual=0');
  const s = new ItSession(c, mulberry32(2), 60);
  const t = s.next();
  s.record({ frameOk: true, shownFrames: t.itFrames + 1, rtMs: 500, frames: { gaps: 1 }, response: 'cw' });
  assert.equal(s.attempts[0].valid, true);
  assert.equal(s.fitData().x[0], t.itFrames + 1);
  assert.equal(s.psi.nObs, 1);
});

test('IT noise mask (0.1.59, D66): covers both legs and the bar, new seeded pattern per figure, same within a mask', async () => {
  const { itFigureFrom, ItFigure } = await import('../js/it.js');
  const { cfg: c } = readConfig('?test=1&itMask=1');
  assert.equal(readConfig('?test=1').cfg.itMask, 5);   // 0.1.85 default: balanced line pieces (same outline as the patch)
  for (const shape of [0, 1]) {
    const g = itFigureFrom({ ...c, itShape: shape });
    const x0 = -g.nx * g.cellMm / 2, x1 = -x0, y0 = g.noiseTopMm, y1 = y0 + g.ny * g.cellMm;
    const a = g.tiltDeg * Math.PI / 180, w = g.lineMm;
    for (const side of [-1, 1]) for (const along of [0, g.longMm]) for (const across of [-w / 2, w / 2]) {
      // leg frame (js/it.js _leg): origin at side*gap/2, -long/2, rotated by -side*tilt; point (across, along)
      const r = -side * a, px = side * g.gapMm / 2 + across * Math.cos(r) - along * Math.sin(r);
      const py = -g.longMm / 2 + across * Math.sin(r) + along * Math.cos(r);
      assert.ok(px > x0 + 1 && px < x1 - 1 && py > y0 + 1 && py < y1 - 1, `shape ${shape} leg corner ${px},${py} outside the mask`);
    }
    assert.ok(-g.longMm / 2 > y0 + 1 && g.gapMm / 2 + w / 2 < x1 - 1, 'cross bar outside the mask');
  }
  const g = itFigureFrom(c);
  const fake = { o: { fig: g } };
  const m1 = ItFigure.prototype.noiseCells.call(fake), m1b = ItFigure.prototype.noiseCells.call(fake);
  assert.equal(m1, m1b);                       // same pattern on every frame of one mask
  fake._noise = null;                          // what target() does
  const m2 = ItFigure.prototype.noiseCells.call(fake);
  assert.notDeepEqual(m1, m2);                 // new pattern after the next figure
  const share = m2.reduce((s, v) => s + v, 0) / m2.length;
  assert.ok(share > 0.4 && share < 0.6, `black share ${share}`);
  const again = ItFigure.prototype.noiseCells.call({ o: { fig: g } });
  assert.deepEqual(again, m1);                 // reproducible: the n-th mask of a run is always the same
  assert.equal(itFigureFrom({ ...c, itMask: 0 }).mask, 0);
  assert.throws(() => readConfig('?test=1&itMask=2'));
});

test('IT solid square mask (0.1.61, D68): one black rectangle over the whole figure, no checks, same for both answers', async () => {
  const { ItFigure, itFigureFrom } = await import('../js/it.js');
  const { cfg: c } = readConfig('?test=1&itMask=3');
  for (const shape of [0, 1]) {
    const g = itFigureFrom({ ...c, itShape: shape });
    const drawn = [];
    for (const dir of [1, -1]) {
      const rects = [];
      const ctx = { fillStyle: '#000', setTransform() {}, save() {}, restore() {}, translate() {}, rotate() {}, beginPath() {}, arc() {}, fill() {},
        fillRect(x, y, w, h) { rects.push([this.fillStyle, x, y, w, h].join()); } };
      const fig = Object.create(ItFigure.prototype);
      Object.assign(fig, { o: { fig: g, background: '#fff' } });
      fig._g = () => ctx;
      fig.target(dir); rects.length = 0;
      fig.mask();
      const black = rects.filter(r => r.startsWith('#000,'));
      const big = black.filter(r => Math.abs(Number(r.split(',')[3]) - g.nx * g.cellMm) < 1e-9);
      assert.equal(big.length, 1, 'one rectangle of the patch size');
      assert.ok(black.length <= 4, `no checks drawn (${black.length} black fills)`);   // the rest: fixation mark parts
      drawn.push(rects.join('|'));
    }
    assert.equal(drawn[0], drawn[1]);   // identical whichever leg was longer
  }
});

test('IT line-piece mask (0.1.65, D72): about half black over the patch, reproducible, new per figure, same for both answers', async () => {
  const { ItFigure, itFigureFrom, LINE_MIN, LINE_MAX } = await import('../js/it.js');
  const { cfg: c } = readConfig('?test=1&itMask=4');
  assert.throws(() => readConfig('?test=1&itMask=6'));
  const g = itFigureFrom(c), w = g.lineMm, x0 = -g.nx * g.cellMm / 2, y0 = g.noiseTopMm, W = g.nx * g.cellMm, H = g.ny * g.cellMm;
  const black = (pcs, X, Y) => pcs.some(p => {   // point inside a piece (rectangle w x len turned by deg about its centre)
    const t = p.deg * Math.PI / 180, dx = X - p.x, dy = Y - p.y;
    const u = dx * Math.cos(t) + dy * Math.sin(t), v = -dx * Math.sin(t) + dy * Math.cos(t);
    return Math.abs(u) <= w / 2 && Math.abs(v) <= p.len / 2;
  });
  const fake = { o: { fig: g } };
  const shares = [];
  for (let k = 0; k < 20; k++) {
    fake._lines = null;   // what target() does before each figure
    const pcs = ItFigure.prototype.linePieces.call(fake);
    assert.equal(pcs, ItFigure.prototype.linePieces.call(fake));   // same pieces on every frame of one mask
    assert.ok(pcs.every(p => p.len >= LINE_MIN && p.len <= LINE_MAX && p.deg >= 0 && p.deg < 180));
    let b = 0, n = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { n++; if (black(pcs, x0 + (i + 0.5) * W / 40, y0 + (j + 0.5) * H / 40)) b++; }
    shares.push(b / n);
  }
  const mean = shares.reduce((a, v) => a + v, 0) / shares.length;
  assert.ok(mean > 0.45 && mean < 0.65 && Math.min(...shares) > 0.35 && Math.max(...shares) < 0.75, `black shares ${shares.map(v => v.toFixed(2))}`);
  const first = ItFigure.prototype.linePieces.call({ o: { fig: g } }), again = ItFigure.prototype.linePieces.call({ o: { fig: g } });
  assert.deepEqual(first, again);   // the n-th mask of a run is always the same
  // drawing does not depend on which leg was longer
  const drawn = [];
  for (const dir of [1, -1]) {
    const ops = [];
    const ctx = { fillStyle: '#000', setTransform() {}, save() { ops.push('s'); }, restore() { ops.push('r'); }, beginPath() {}, rect() {}, clip() {}, arc() {}, fill() {},
      translate(x, y) { ops.push(`t${x.toFixed(3)},${y.toFixed(3)}`); }, rotate(a) { ops.push(`o${a.toFixed(4)}`); },
      fillRect(x, y, ww, h) { ops.push(`f${this.fillStyle}${x.toFixed(3)},${y.toFixed(3)},${ww.toFixed(3)},${h.toFixed(3)}`); } };
    const fig = Object.create(ItFigure.prototype);
    Object.assign(fig, { o: { fig: g, background: '#fff' } });
    fig._g = () => ctx;
    fig.target(dir); ops.length = 0; fig.mask();
    drawn.push(ops.join('|'));
  }
  assert.equal(drawn[0], drawn[1]);
});

test('IT equal-line trials (0.1.68, D77): spread, both kinds, never in the estimate, placement or checks', async () => {
  const { equalPlan, equalSummary, EQUAL_LEAD, ItFigure, itFigureFrom } = await import('../js/it.js');
  const { runQc } = await import('../js/qc.js');
  const { trialRows, TRIAL_COLS } = await import('../js/csv.js');
  const { cfg: c } = readConfig('?test=1&itEqual=6');
  assert.equal(c.itEqual, 6); assert.equal(readConfig('').cfg.itEqual, 0);   // off by default since 0.1.73
  for (const bad of ['-1', '1.5', '40']) assert.throws(() => readConfig(`?test=1&itEqual=${bad}`));
  for (let seed = 1; seed <= 200; seed++) {
    const p = equalPlan(c.itTrials, c.itEqual, mulberry32(seed));
    assert.equal(p.length, 12);
    assert.equal(p.filter(e => e.kind === 'long').length, 6);
    p.forEach((e, i) => assert.ok(e.after >= EQUAL_LEAD && e.after < c.itTrials && (i === 0 || e.after > p[i - 1].after)));
    for (let i = 0; i < 12; i += 2) assert.notEqual(p[i].kind, p[i + 1].kind);
  }
  const run = (cc, always) => {
    const s = new ItSession(cc, mulberry32(9), 60), sim = mulberry32(77); let first = true;
    while (!s.done) {
      const t = s.next();
      if (t.equal && first) { first = false; s.record({ response: 'timeout', frameOk: true, rtMs: null, frames: {} }); continue; }   // shown again
      const right = t.equal ? always === 'right' : sim() < (t.dir === -1 ? pCorrect(t.itFrames, 3, 3, 0) : 1 - pCorrect(t.itFrames, 3, 3, 0));
      s.record({ response: right ? 'ccw' : 'cw', shownFrames: t.itFrames, frameOk: true, rtMs: 500, frames: { medianHz: 60 } });
    }
    return s;
  };
  const a = run(c, 'right'), b = run(c, 'left');
  assert.equal(a.total, 92); assert.equal(a.attempts.length, 93);   // one repeated after the time-out
  const eq = a.attempts.filter(t => t.equal && t.valid);
  assert.equal(eq.length, 12);
  assert.ok(eq.every(t => t.match === null && t.dir === 0));
  // what is answered on them changes nothing: same durations, same estimate, same checks
  assert.deepEqual(a.attempts.map(t => t.itFrames), b.attempts.map(t => t.itFrames));
  const fa = a.fitData(), fb = b.fitData();
  assert.equal(fa.x.length, 80); assert.deepEqual(fa, fb);
  assert.equal(a.psi.nObs, 80);
  const fit = itEstimate(fa.x, fa.y, c), meta = { protocol: JSON.stringify(c), buildHash: 'x', calibHz: 60 };
  const qa = runQc(meta, a.attempts, fit), qb = runQc(meta, b.attempts, fit);
  assert.deepEqual(qa, qb); assert.equal(qa.m.easyN, 6);
  assert.deepEqual(equalSummary(a.attempts), { long: { n: 6, right: 6 }, short: { n: 6, right: 6 } });
  assert.deepEqual(equalSummary(b.attempts), { long: { n: 6, right: 0 }, short: { n: 6, right: 0 } });
  // CSV: marked, without a side or a right answer
  const rows = trialRows(meta, a.attempts, fit), r = rows.filter(x => x.equal_lines);
  assert.equal(r.length, 13);
  assert.ok(r.every(x => x.long_side === undefined && x.true_dir === undefined && x.match === null && x.level_phase === `equal_${x.equal_lines}`));
  assert.ok(rows.every(x => x.eq_long_n === 6 && x.eq_short_right === 6));
  for (const k of ['equal_lines', 'eq_long_n', 'eq_long_right', 'eq_short_n', 'eq_short_right']) assert.ok(TRIAL_COLS.includes(k));
  // itEqual 0 = the 0.1.67 run
  const z = run({ ...c, itEqual: 0 }); assert.equal(z.total, 80); assert.ok(z.attempts.every(t => !t.equal));
  // drawing: both legs the same length, long or short
  for (const [kind, mm] of [['long', 30], ['short', c.itShortMm]]) {
    const legs = [], g = itFigureFrom(c), fig = Object.create(ItFigure.prototype); let inLeg = false;
    fig.o = { fig: g }; fig._fix = () => {};
    fig._g = () => ({ save() { inLeg = true; }, restore() { inLeg = false; }, translate() {}, rotate() {}, fillRect(x, y, w, h) { if (inLeg) legs.push(h); } });
    fig.target(0, kind); assert.deepEqual(legs, [mm, mm]);
  }
});

test('0.1.70 fixation pulse: off by default, over before the figure, recorded, nothing else changes', async () => {
  const { PULSE_MS } = await import('../js/config.js'), { pulseScale, ItFigure, itFigureFrom } = await import('../js/it.js');
  const { trialRows, TRIAL_COLS } = await import('../js/csv.js');
  const off = readConfig('').cfg, { cfg: on, overrides } = readConfig('?itPulse=1');
  assert.equal(off.itPulse, 0); assert.equal(on.itPulse, 1); assert.deepEqual(overrides, { itPulse: 1 });
  assert.deepEqual({ ...on, itPulse: 0 }, off);   // equal lines and everything else the same in both conditions
  for (const bad of ['itPulse=3', 'itPulse=0.5', 'itPulse=2&itFix=0', 'itPulse=1&itFix=0', 'itPulse=1&itFixation=800', 'itPulse=2&itPulseMm=13', 'itPulse=2&itPulseGapMs=600']) assert.throws(() => readConfig(`?${bad}`));
  assert.equal(on.itPulseMm, 7); assert.equal(on.itPulseGapMs, 400);
  const from = on.itPulseGapMs + PULSE_MS, ps = ms => pulseScale(ms, on);
  for (const ms of [1000, from, on.itPulseGapMs, 200, 0, -20]) assert.equal(ps(ms), 1);
  assert.ok(Math.abs(6 * ps(on.itPulseGapMs + PULSE_MS / 2) - 7) < 1e-9);
  for (let ms = 0; ms <= 1000; ms++) assert.ok(ps(ms) >= 1 && 6 * ps(ms) <= 7 + 1e-9);
  // drawing: radius follows the scale and stays inside the gap between the legs; figure and mask keep the normal mark
  const g = itFigureFrom(on), fig = Object.create(ItFigure.prototype), r = [];
  assert.ok(12 / 2 < g.gapMm / 2 - g.lineMm / 2);
  const ctx = new Proxy({}, { get: (_, k) => (k === 'arc' ? (x, y, R) => r.push([x, y, R]) : () => {}), set: () => true });
  fig.o = { fig: g }; fig._g = () => ctx;
  fig.clear(true); assert.deepEqual(r[0], [0, 0, 3]); r.length = 0;
  fig.clear(true, 1.5); assert.deepEqual(r[0], [0, 0, 4.5]); r.length = 0;
  fig.target(1); assert.deepEqual(r[0], [0, 0, 3]);
  assert.ok(TRIAL_COLS.includes('it_pulse'));
  const run = (c, seed) => { const s = new ItSession(c, mulberry32(seed)), r = mulberry32(seed + 9); if (!s.queue.length) s.extend();
    while (!s.done) { const t = s.next(); s.record({ response: r() < 0.5 ? 'cw' : 'ccw', rtMs: 1, stimMs: 0, shownFrames: t.itFrames, frameOk: r() > 0.03, frameTimes: [] }); } return s; };
  // 0 and 1: the same run, only the mark differs
  const a = run(off, 3), b = run(on, 3), strip = s => s.attempts.map(({ pulse, ...t }) => t);
  assert.deepEqual(strip(a), strip(b)); assert.ok(a.attempts.every(t => t.pulse === false)); assert.ok(b.attempts.every(t => t.pulse === true));
  assert.ok(trialRows({ protocol: '{}', calibHz: 60 }, b.attempts, { units: 'itframes', it: 2 }).every(r => r.it_pulse === 1));
});

test('0.1.69 mixed fixation pulse (itPulse 2): balanced for side within a run, equal lines steady', () => {
  const c = readConfig('?itPulse=2&itEqual=12').cfg;
  let same = 0, n = 0;
  for (let seed = 1; seed <= 25; seed++) {
    const s = new ItSession(c, mulberry32(seed)), r = mulberry32(seed + 9); if (!s.queue.length) s.extend();
    while (!s.done) { const t = s.next(), z = 1 / (1 + (t.itFrames / 2) ** -3.5), ok = r() < 0.5 + 0.48 * z;
      s.record({ response: (t.dir === 1) === ok ? 'cw' : 'ccw', rtMs: 1, stimMs: 0, shownFrames: t.itFrames, frameOk: r() > 0.03, frameTimes: [] }); }
    const v = s.attempts.filter(t => t.valid && !t.equal), k = (d, p) => v.filter(t => t.dir === d && t.pulse === p).length;
    assert.equal(v.length, 80); assert.equal(s.total, 104);
    for (const d of [1, -1]) assert.ok(Math.abs(k(d, true) - k(d, false)) <= 3, `seed ${seed}`);
    for (const f of new Set(v.map(t => t.itFrames))) for (const d of [1, -1]) {
      const w = v.filter(t => t.itFrames === f && t.dir === d); assert.ok(Math.abs(w.filter(t => t.pulse).length * 2 - w.length) <= 1); }
    assert.ok(s.attempts.filter(t => t.equal).every(t => t.pulse === false));
    for (const t of v) { n++; same += (t.dir === 1) === t.pulse; }
  }
  assert.ok(Math.abs(same / n - 0.5) < 0.03);   // the pulse does not tell the side
});

test('0.1.72 drawing in memory first (itPredraw): settings, balance, same trials, recorded', async () => {
  const { trialRows, TRIAL_COLS } = await import('../js/csv.js');
  const run = (q, seed) => { const s = new ItSession(readConfig(q).cfg, mulberry32(seed)); if (!s.queue.length) s.extend(); const r = mulberry32(seed + 9);
    while (!s.done) { const t = s.next(); s.record({ response: r() < 0.5 ? 'cw' : 'ccw', rtMs: 1, stimMs: 0, shownFrames: t.itFrames, frameOk: true, frameTimes: [], maskDrawMs: 0.5 }); } return s; };
  assert.equal(readConfig('').cfg.itPredraw, 1); assert.throws(() => readConfig('?itPredraw=3'));
  const a = run('', 5), b = run('?itPredraw=0', 5), strip = s => s.attempts.map(({ predraw, ...t }) => t);
  assert.deepEqual(strip(a), strip(b)); assert.ok(a.attempts.every(t => t.predraw)); assert.ok(b.attempts.every(t => !t.predraw));
  // the check run: 1-frame trials only, both ways balanced over the sides
  for (let seed = 1; seed <= 10; seed++) {
    const c = run('?itPredraw=2&itWarmFrames=1&itEasyEvery=1&itWarmup=2&itTrials=38&itEqual=0&itShortMm=5', seed).attempts;
    assert.equal(c.length, 40); assert.ok(c.every(t => t.itFrames === 1));
    for (const d of [1, -1]) for (const p of [true, false]) assert.equal(c.filter(t => t.dir === d && t.predraw === p).length, 10);
  }
  const row = trialRows({ protocol: '{}', calibHz: 60 }, a.attempts, { units: 'itframes', it: 2 })[0];
  assert.equal(row.it_predraw, 1); assert.equal(row.it_mask_draw_ms, 0.5);
  for (const k of ['it_predraw', 'it_fig_draw_ms', 'it_mask_draw_ms']) assert.ok(TRIAL_COLS.includes(k));
});

test('IT balanced line mask (0.1.85, D96): left and right equally black, shuffled per run, half mirrored, logged, no answer cue', async () => {
  const { ItFigure, itFigureFrom, linePattern } = await import('../js/it.js');
  const { BALANCED_MASKS } = await import('../js/masks.js');
  const { trialRows, TRIAL_COLS } = await import('../js/csv.js');
  const { cfg: c } = readConfig('');
  assert.equal(c.itMask, 5);
  assert.ok(BALANCED_MASKS.length >= c.itWarmup + c.itTrials + 25 && new Set(BALANCED_MASKS).size === BALANCED_MASKS.length);
  const g = itFigureFrom(c), a = g.tiltDeg * Math.PI / 180;
  const black = (pcs, X, Y) => pcs.some(p => { const t = p.deg * Math.PI / 180, dx = X - p.x, dy = Y - p.y;
    return Math.abs(dx * Math.cos(t) + dy * Math.sin(t)) <= g.lineMm / 2 && Math.abs(-dx * Math.sin(t) + dy * Math.cos(t)) <= p.len / 2; });
  const end = (pcs, side) => { let b = 0, n = 0;   // where only the longer leg reaches
    for (let u = -1.4; u < 1.5; u += 0.2) for (let v = g.shortMm + 0.1; v < g.longMm; v += 0.2) { n++;
      b += black(pcs, side * (g.gapMm / 2 + u * Math.cos(a) + v * Math.sin(a)), -g.longMm / 2 - u * Math.sin(a) + v * Math.cos(a)); }
    return b / n; };
  for (const seed of BALANCED_MASKS) {
    const p = linePattern(g, seed), L = end(p, -1), R = end(p, 1);
    assert.ok(Math.abs(R - L) < 0.12 && (L + R) / 2 > 0.3 && (L + R) / 2 < 0.8, `mask ${seed}: ${L} ${R}`);
    const q = linePattern(g, seed, true);
    assert.ok(Math.abs(end(q, 1) - L) < 0.02 && Math.abs(end(q, -1) - R) < 0.02, 'mirror exchanges the sides');
  }
  const run = seed => { const s = new ItSession(c, mulberry32(seed), 60); let i = 0;
    while (!s.done) { const bad = i++ === 5; s.record({ response: bad ? 'timeout' : 'cw', shownFrames: s.next().itFrames, frameOk: true, rtMs: 1, frames: {} }); }
    return s.attempts; };
  const r1 = run(1), r2 = run(2), id = r => r.map(t => `${t.mask.seed}${t.mask.mirror}`).join();
  assert.equal(new Set(r1.map(t => t.mask.seed)).size, r1.length);   // no pattern twice, also not for the repeated trial
  assert.equal(r1.length, c.itWarmup + c.itTrials + 1);
  assert.notEqual(id(r1), id(r2)); assert.equal(id(r1), id(run(1)));
  let same = 0, n = 0, mir = 0;   // mirroring tells nothing about the side
  for (let k = 1; k <= 40; k++) for (const t of run(k)) { n++; mir += t.mask.mirror; same += t.mask.mirror === (t.dir === 1); }
  assert.ok(Math.abs(mir / n - 0.5) < 0.04 && Math.abs(same / n - 0.5) < 0.04, `${mir / n} ${same / n}`);
  // the trial's pattern is the one drawn, for either side
  for (const dir of [1, -1]) {
    const fig = Object.create(ItFigure.prototype), ctx = new Proxy({}, { get: () => () => {}, set: () => true });
    Object.assign(fig, { o: { fig: g, background: '#fff' }, _g: () => ctx });
    fig.target(dir, undefined, r1[3].mask); fig.mask();
    assert.deepEqual(fig.linePieces(), linePattern(g, r1[3].mask.seed, r1[3].mask.mirror));
  }
  const row = trialRows({}, r1, { units: 'itframes' })[3];
  assert.equal(row.it_mask_seed, r1[3].mask.seed); assert.equal(row.it_mask_mirror, +r1[3].mask.mirror);
  for (const k of ['it_mask_seed', 'it_mask_mirror']) assert.ok(TRIAL_COLS.includes(k));
});
