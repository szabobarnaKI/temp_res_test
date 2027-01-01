import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { finishedTrials, progressShare, breakPoints, breakDue } from '../js/pacing.js';
import { ItSession } from '../js/it.js';
import { TojSession } from '../js/toj.js';
import { mulberry32 } from '../js/trials.js';
import { readConfig } from '../js/config.js';
import { trialRows, TRIAL_COLS } from '../js/csv.js';

const { cfg } = readConfig('');

// runs a whole session; every 9th presentation times out; returns what the bar and the breaks did
function run(S, c, seed, answer) {
  const s = new S(c, mulberry32(seed), 60), shares = [], breaks = []; let taken = 0;
  while (!s.done) {
    const due = breakDue(s.attempts, s.total, c.breaks, taken);
    if (due) { breaks.push(finishedTrials(s.attempts)); taken = due; }
    const t = s.next(), lost = s.attempts.length % 9 === 8;
    s.record({ response: lost ? 'timeout' : answer(t), rtMs: 500, frameOk: true, shownFrames: t.itFrames ?? t.tojFrames });
    shares.push(progressShare(s.attempts, s.total));
  }
  return { s, shares, breaks };
}

test('D69 break positions: two breaks cut 80 trials into 27 + 26 + 27', () => {
  assert.deepEqual(breakPoints(80, 2), [27, 53]);
  assert.deepEqual(breakPoints(80, 0), []);
});

test('D69 bar never goes back and ends full, breaks come once each, with repeated trials (IT and TOJ)', () => {
  // both tests 80 trials; IT with equal lines (0.1.68) 92
  for (const [S, c, at] of [[ItSession, cfg, [27, 53]], [ItSession, { ...cfg, itEqual: 6 }, [31, 61]], [TojSession, readConfig('?test=2').cfg, [27, 53]]]) {
    const { s, shares, breaks } = run(S, c, 5, () => 'cw');
    assert.ok(s.attempts.some(a => a.requeued));
    shares.forEach((v, i) => assert.ok(v >= (shares[i - 1] ?? 0) && v <= 1));
    assert.equal(shares.at(-1), 1);
    assert.deepEqual(breaks, at);
  }
});

test('D69 bar and breaks are neutral: identical for all-correct and all-wrong answers', () => {
  const right = run(ItSession, cfg, 7, t => (t.dir === 1 ? 'cw' : 'ccw'));
  const wrong = run(ItSession, cfg, 7, t => (t.dir === 1 ? 'ccw' : 'cw'));
  assert.deepEqual(right.shares, wrong.shares);
  assert.deepEqual(right.breaks, wrong.breaks);
});

test('D69 break length goes into the CSV; D70 no schedule columns or settings', () => {
  const row = trialRows({ protocol: '{}' }, [{ valid: true, itFrames: 3, breakBeforeMs: 4000 }], { units: 'itframes', it: 2 })[0];
  assert.ok(TRIAL_COLS.includes('break_before_ms')); assert.equal(row.break_before_ms, 4000);
  assert.ok(!TRIAL_COLS.some(c => /^plan_|^run_no$|^prev_run/.test(c)));
  assert.ok(!Object.keys(cfg).some(k => /^plan/.test(k)));
  assert.throws(() => readConfig('?breaks=1.5')); assert.throws(() => readConfig('?bar=2'));
});

test('D95 the highlight of the last answer is cleared before a break and when the test starts again', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const body = name => app.slice(app.indexOf(`async function ${name}(`)).split('\n}\n')[0];
  const brk = body('takeBreak'), run = body('runTrials');
  assert.ok(brk.includes('clearChosen()') && brk.indexOf('clearChosen()') < brk.indexOf("show('scr-break')"));
  assert.ok(run.includes('clearChosen()') && run.indexOf('clearChosen()') < run.indexOf('while (!s.done)'));
});

test('D95 the pause screen can show its text: no local variable t in runTrials or stopRun', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const run = app.slice(app.indexOf('async function runTrials(')).split('\n}\n')[0];
  const stop = app.slice(app.indexOf('function stopRun(')).split('\n}\n')[0];
  assert.ok(stop.includes("t('pauseHidden')") && run.includes('stopRun(hidden)'));
  for (const b of [run, stop]) assert.ok(!/\b(const|let|var) t\b/.test(b));
});

test('D97 app hidden in a trial, the blank after it or a break = the run starts again; wrong refresh rate = it goes on', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const run = app.slice(app.indexOf('async function runTrials(')).split('\n}\n')[0];
  assert.ok(run.includes('if (state.aborted) { stopRun(true); return; }'));                            // break
  assert.ok(run.includes("rec.reason === 'aborted' || (state.aborted && !s.done)"));                   // trial, blank
  assert.ok(app.includes("runCheck(restartNext ? 'restart' : 'test')"));
  assert.ok(app.includes("afterCheck === 'restart') startSession()"));
  assert.ok(app.includes('restartedAfter: state.restarts.join'));                                      // recorded
});
