import test from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyEdits, setSwap, removeSwap, setPaint, clearPaints, resolveCode,
  activeSwaps, inactiveSwaps, countStitches, applyEdits,
} from '../js/pattern.js';

const entry = (code, name) => ({ code, name, hex: '#000000', rgb: [0, 0, 0], lab: [0, 0, 0], symbol: '' });
const E = { A: entry('A', 'Alpha'), B: entry('B', 'Beta'), C: entry('C', 'Gamma'), D: entry('D', 'Delta') };
const lookup = (code) => E[code];
const symbols = ['1', '2', '3', '4'];
const assign = (pal) => pal.map((p, i) => ({ ...p, symbol: symbols[i] }));

// 3x2 grid: A A B / A C -1
const base = () => ({
  width: 3, height: 2,
  cells: Int16Array.from([0, 0, 1, 0, 2, -1]),
  palette: [E.A, E.B, E.C].map((e) => ({ ...e })),
});
const codesOf = (p) => [...p.cells].map((c) => (c < 0 ? null : p.palette[c].code));

test('no edits keeps cells, orders by count, assigns symbols', () => {
  const p = applyEdits(base(), emptyEdits(), lookup, assign);
  assert.deepEqual(codesOf(p), ['A', 'A', 'B', 'A', 'C', null]);
  assert.deepEqual(p.palette.map((x) => x.code), ['A', 'B', 'C']);
  assert.deepEqual(p.palette.map((x) => x.symbol), ['1', '2', '3']);
  assert.ok(p.cells instanceof Int16Array);
});

test('swap to a new colour', () => {
  const p = applyEdits(base(), setSwap(emptyEdits(), 'B', 'D'), lookup, assign);
  assert.deepEqual(codesOf(p), ['A', 'A', 'D', 'A', 'C', null]);
  assert.ok(p.palette.some((x) => x.code === 'D' && x.name === 'Delta'));
  assert.ok(!p.palette.some((x) => x.code === 'B'));
});

test('merge into existing colour compacts palette', () => {
  const p = applyEdits(base(), setSwap(emptyEdits(), 'C', 'A'), lookup, assign);
  assert.deepEqual(p.palette.map((x) => x.code), ['A', 'B']);
  assert.deepEqual(codesOf(p), ['A', 'A', 'B', 'A', 'A', null]);
});

test('remove makes cells unstitched', () => {
  const p = applyEdits(base(), setSwap(emptyEdits(), 'A', null), lookup, assign);
  assert.deepEqual(codesOf(p), [null, null, 'B', null, 'C', null]);
  assert.deepEqual(p.palette.map((x) => x.code), ['B', 'C']);
});

test('palette order is most stitches first', () => {
  const p = applyEdits(base(), setSwap(emptyEdits(), 'A', 'C'), lookup, assign);
  assert.deepEqual(p.palette.map((x) => x.code), ['C', 'B']);
  assert.deepEqual(countStitches(p), [4, 1]);
});

test('paint sets, adds colour and unstitches; applied after swaps', () => {
  let e = setSwap(emptyEdits(), 'A', 'D');
  e = setPaint(e, 0, 'B');
  e = setPaint(e, 2, null);
  e = setPaint(e, 5, 'C');
  const p = applyEdits(base(), e, lookup, assign);
  assert.deepEqual(codesOf(p), ['B', 'D', null, 'D', 'C', 'C']);
});

test('painting the only cell of a colour removes it from the palette', () => {
  const p = applyEdits(base(), setPaint(emptyEdits(), 4, 'A'), lookup, assign);
  assert.deepEqual(p.palette.map((x) => x.code), ['A', 'B']);
});

test('inactive swap is kept but has no effect', () => {
  const e = setSwap(emptyEdits(), 'D', 'A');
  const b = base();
  assert.deepEqual(activeSwaps(b, e), []);
  assert.deepEqual(inactiveSwaps(b, e), [['D', 'A']]);
  const p = applyEdits(b, e, lookup, assign);
  assert.deepEqual(codesOf(p), ['A', 'A', 'B', 'A', 'C', null]);
  assert.equal(e.swaps.size, 1);
});

test('swap chains resolve and cycles terminate', () => {
  const swaps = new Map([['A', 'B'], ['B', 'C']]);
  assert.equal(resolveCode('A', swaps), 'C');
  const cyc = new Map([['A', 'B'], ['B', 'A']]);
  assert.ok(['A', 'B'].includes(resolveCode('A', cyc)));
  const p = applyEdits(base(), setSwap(setSwap(emptyEdits(), 'A', 'B'), 'B', 'C'), lookup, assign);
  assert.deepEqual(p.palette.map((x) => x.code), ['C']);
});

test('edit helpers do not mutate their input', () => {
  const e = emptyEdits();
  const e2 = setPaint(setSwap(e, 'A', 'B'), 1, 'C');
  assert.equal(e.swaps.size, 0);
  assert.equal(e.paints.size, 0);
  assert.equal(removeSwap(e2, 'A').swaps.size, 0);
  assert.equal(clearPaints(e2).paints.size, 0);
  assert.equal(clearPaints(e2).swaps.size, 1);
  assert.equal(setSwap(e2, 'A', 'A').swaps.size, 0);
});

test('applyEdits does not mutate the base pattern', () => {
  const b = base();
  applyEdits(b, setSwap(emptyEdits(), 'A', null), lookup, assign);
  assert.deepEqual([...b.cells], [0, 0, 1, 0, 2, -1]);
  assert.equal(b.palette.length, 3);
});

test('unknown target code throws', () => {
  assert.throws(() => applyEdits(base(), setSwap(emptyEdits(), 'A', 'ZZ'), lookup, assign));
});
