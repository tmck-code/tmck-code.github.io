import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SYMBOLS, assignSymbols } from '../js/symbols.js';

test('at least 60 distinct single-character symbols', () => {
  assert.ok(SYMBOLS.length >= 60);
  assert.equal(new Set(SYMBOLS).size, SYMBOLS.length);
  for (const s of SYMBOLS) {
    assert.equal([...s].length, 1, s);
    assert.ok(s.trim() !== '', 'not blank');
  }
});

test('assignSymbols returns one distinct symbol per palette entry', () => {
  const palette = Array.from({ length: 10 }, (_, i) => ({ code: String(i) }));
  const out = assignSymbols(palette);
  assert.equal(out.length, 10);
  assert.equal(new Set(out).size, 10);
  assert.deepEqual(assignSymbols([]), []);
});

test('assignSymbols throws when palette is too large', () => {
  assert.throws(() => assignSymbols(new Array(SYMBOLS.length + 1).fill(0)), RangeError);
});
