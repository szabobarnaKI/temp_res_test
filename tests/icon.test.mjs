import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// 0.1.81 (D90): home-screen icon (REQ-L5)
const root = new URL('../', import.meta.url), html = readFileSync(new URL('index.html', root), 'utf8');
test('icon: every linked icon exists, is opaque and has the size it states', () => {
  const links = [...html.matchAll(/<link rel="(icon|apple-touch-icon)"[^>]*sizes="(\d+)x\2" href="([^"]+)"/g)];
  assert.deepEqual(links.map(m => m[1] + m[2]), ['icon192', 'icon512', 'apple-touch-icon180']);
  for (const [, , size, href] of links) {
    const b = readFileSync(new URL(href, root));
    assert.equal(b.toString('latin1', 1, 4), 'PNG');
    assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [+size, +size]);
    assert.equal(b[25], 2, 'RGB without transparency');   // iPhone paints transparent parts black
  }
});
test('icon: no web app manifest (it could change how the app opens)', () => assert.doesNotMatch(html, /rel="manifest"/));
