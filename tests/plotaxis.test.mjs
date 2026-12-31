import test from 'node:test';
import assert from 'node:assert/strict';
import { accAxis } from '../js/plotaxis.js';

test('result plot axis starts at 0.5 when no point is lower', () => {
  assert.deepEqual(accAxis([0.5, 0.8, 1]), { lo: 0.5, ticks: [0.5, 0.75, 1] });
  assert.deepEqual(accAxis([]), { lo: 0.5, ticks: [0.5, 0.75, 1] });
});
test('result plot axis goes down to include every lower point, with a line and label there', () => {
  assert.deepEqual(accAxis([0.45, 1]), { lo: 0.4, ticks: [0.4, 0.5, 0.75, 1] });
  assert.deepEqual(accAxis([0.3, 1]), { lo: 0.3, ticks: [0.3, 0.5, 0.75, 1] });
  assert.deepEqual(accAxis([0, 1]), { lo: 0, ticks: [0, 0.25, 0.5, 0.75, 1] });
  for (let n = 1; n <= 40; n++) for (let k = 0; k <= n; k++) assert.ok(accAxis([k / n]).lo <= k / n + 1e-9);
});
