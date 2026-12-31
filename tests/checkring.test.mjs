import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ringShare } from '../js/checkring.js';

test('0.1.74 (D83) ring of the display check: empty at the start, full at the end, never beyond', () => {
  assert.equal(ringShare(0, 3000), 0);
  assert.equal(ringShare(1500, 3000), 0.5);
  assert.equal(ringShare(3000, 3000), 1);
  assert.equal(ringShare(3016, 3000), 1);   // the last frame can come a little late
  assert.equal(ringShare(-1, 3000), 0);
});

test('0.1.74 (D83) the new look is limited to the start, check, thank-you and result screens', () => {
  const css = readFileSync(new URL('../css/app.css', import.meta.url), 'utf8');
  const part = css.slice(css.indexOf('0.1.74 (D83): look of'));
  assert.ok(part.length > 1000);
  assert.doesNotMatch(part, /#scr-(test|instr|practice|break|pause)|#stim|\.resp|\.arrow|#bar|(^|\s)(html|body)\b/m);
});
