import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quantize, makeRng } from '../js/quantize.js';

// Build samples from a function (x, y) -> [r,g,b,a] over cell coordinates.
function make(w, h, S, fn) {
  const data = new Uint8ClampedArray(w * S * h * S * 4);
  for (let sy = 0; sy < h * S; sy++) {
    for (let sx = 0; sx < w * S; sx++) {
      const [r, g, b, a] = fn(sx, sy, Math.floor(sx / S), Math.floor(sy / S));
      data.set([r, g, b, a], (sy * w * S + sx) * 4);
    }
  }
  return { data, S, width: w, height: h };
}
const RED = [255, 0, 0, 255], BLUE = [0, 0, 255, 255], WHITE = [255, 255, 255, 255], NONE = [0, 0, 0, 0];

test('rng is deterministic', () => {
  const a = makeRng(), b = makeRng();
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
});

test('two flat halves give two colours and a valid pattern', () => {
  const s = make(10, 4, 4, (sx, sy, cx) => (cx < 5 ? RED : BLUE));
  const p = quantize(s, { maxColours: 2 });
  assert.equal(p.width, 10);
  assert.equal(p.cells.length, 40);
  assert.equal(p.palette.length, 2);
  assert.equal(new Set(p.palette.map((e) => e.code)).size, 2);
  assert.ok(p.palette.every((e) => e.symbol && e.rgb.length === 3 && e.lab.length === 3));
  assert.equal(p.cells[0], p.cells[4]);
  assert.notEqual(p.cells[0], p.cells[5]);
});

test('same input gives same output', () => {
  const s = make(8, 8, 2, (sx, sy) => [(sx * 37) % 256, (sy * 91) % 256, (sx * sy) % 256, 255]);
  const a = quantize(s, { maxColours: 5 }), b = quantize(s, { maxColours: 5 });
  assert.deepEqual([...a.cells], [...b.cells]);
  assert.deepEqual(a.palette, b.palette);
});

test('transparent cells are unstitched; half rule', () => {
  const s = make(4, 1, 2, (sx, sy, cx) => (cx === 0 ? NONE : cx === 1 ? (sx % 2 ? RED : NONE) : RED));
  // cell 1: exactly half of samples opaque in each row -> 2 of 4 -> stitched (not fewer than half)
  const p = quantize(s, { maxColours: 1, minCluster: 0 });
  assert.equal(p.cells[0], -1);
  assert.equal(p.cells[1], 0);
  assert.equal(p.cells[2], 0);
});

test('fewer than half opaque is unstitched', () => {
  const s = make(2, 1, 2, (sx, sy, cx) => (cx === 1 && sx === 2 && sy === 0 ? RED : cx === 0 ? RED : NONE));
  const p = quantize(s, { maxColours: 1, minCluster: 0 });
  assert.equal(p.cells[0], 0);
  assert.equal(p.cells[1], -1);
});

test('ellipse masks corners', () => {
  const s = make(9, 9, 1, () => RED);
  const p = quantize(s, { shape: 'ellipse', maxColours: 1, minCluster: 0 });
  assert.equal(p.cells[0], -1);
  assert.equal(p.cells[40], 0);
  assert.equal(p.cells[8], -1);
});

test('auto background removes border colour', () => {
  const s = make(10, 10, 2, (sx, sy, cx, cy) => (cx >= 3 && cx < 7 && cy >= 3 && cy < 7 ? RED : WHITE));
  const p = quantize(s, { background: 'auto', maxColours: 4 });
  assert.equal(p.cells[0], -1);
  assert.equal(p.palette.length, 1);
  assert.ok(p.cells[5 * 10 + 5] >= 0);
});

test('confetti is removed and minCluster 0 keeps it', () => {
  const s = make(7, 7, 2, (sx, sy, cx, cy) => (cx === 3 && cy === 3 ? BLUE : RED));
  const off = quantize(s, { maxColours: 2, minCluster: 0 });
  assert.equal(off.palette.length, 2);
  const on = quantize(s, { maxColours: 2, minCluster: 2 });
  assert.equal(on.palette.length, 1);
  assert.equal(on.cells[24], 0);
});

test('smooth edges and dither run and keep palette compact', () => {
  const s = make(12, 6, 2, (sx) => { const v = Math.round((sx / 23) * 255); return [v, v, v, 255]; });
  const p = quantize(s, { edges: 'smooth', dither: true, maxColours: 4, minCluster: 0 });
  assert.ok(p.palette.length >= 2 && p.palette.length <= 4);
  const used = new Set(p.cells);
  for (let i = 0; i < p.palette.length; i++) assert.ok(used.has(i));
});

test('palette ordered by stitch count', () => {
  const s = make(10, 1, 1, (sx, sy, cx) => (cx < 7 ? BLUE : RED));
  const p = quantize(s, { maxColours: 2, minCluster: 0 });
  assert.equal(p.palette.length, 2);
  assert.equal(p.cells[0], 0);
  assert.equal(p.cells[9], 1);
});

test('fully transparent image gives empty pattern', () => {
  const p = quantize(make(3, 3, 2, () => NONE));
  assert.equal(p.palette.length, 0);
  assert.ok([...p.cells].every((v) => v === -1));
});
