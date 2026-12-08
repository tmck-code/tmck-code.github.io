import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quantize, makeRng, chooseThread } from '../js/quantize.js';
import { rgbToLab, nearestDmc } from '../js/color.js';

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

// ---- chooseThread (2b) -------------------------------------------------------------

test('chooseThread prefers the closest hue and chroma within 2.0 of the best', () => {
  const target = [50, 40, 20];
  const grey = { code: 'grey', deltaE: 3, lab: [50, 10, 5] };
  const vivid = { code: 'vivid', deltaE: 4.5, lab: [50, 38, 22] };
  const far = { code: 'far', deltaE: 6, lab: [50, 40, 20] };
  assert.equal(chooseThread(target, [grey, vivid, far]).code, 'vivid');
  assert.equal(chooseThread(target, [far, vivid, grey]).code, 'vivid');
  // Outside the window the best CIEDE2000 match is kept.
  assert.equal(chooseThread(target, [grey, far]).code, 'grey');
  assert.equal(chooseThread(target, [grey]).code, 'grey');
});

test('chooseThread breaks hue-and-chroma ties with the lower deltaE', () => {
  const target = [50, 0, 0];
  const a = { code: 'a', deltaE: 2, lab: [50, 3, 4] };
  const b = { code: 'b', deltaE: 1, lab: [50, -4, 3] };
  assert.equal(chooseThread(target, [a, b]).code, 'b');
});

// ---- 2a: dominant colour represents a cluster --------------------------------------

test('a cluster maps to the thread nearest its dominant colour, not its mean', () => {
  const A = [200, 40, 40];
  const GREY = [128, 128, 128];
  const mean = A.map((v) => 0.8 * v + 0.2 * GREY[0]);
  const lab = (c) => rgbToLab(...c.map(Math.round));
  const want = chooseThread(lab(A), nearestDmc(lab(A), 60)).code;
  const meanCode = chooseThread(lab(mean), nearestDmc(lab(mean), 60)).code;
  assert.notEqual(want, meanCode, 'test colours must tell the two apart');
  // Left half of the image: 80% of samples exactly A, 20% grey. Right half: blue.
  const s = make(20, 10, 5, (sx, sy, cx) => {
    if (cx >= 10) return BLUE;
    return (sx + sy) % 5 === 0 ? [...GREY, 255] : [...A, 255];
  });
  const p = quantize(s, { maxColours: 2, minCluster: 0 });
  const codes = p.palette.map((e) => e.code);
  assert.ok(codes.includes(want), `expected ${want} in ${codes}`);
  assert.ok(!codes.includes(meanCode));
});

// ---- 2d: small shapes ----------------------------------------------------------------

function discSamples(w, h, S, discs, bg = WHITE, ink = RED) {
  return make(w, h, S, (sx, sy) => {
    for (const [cx, cy, d] of discs) {
      const dx = (sx + 0.5) / S - cx, dy = (sy + 0.5) / S - cy;
      if (dx * dx + dy * dy <= (d / 2) ** 2) return ink;
    }
    return bg;
  });
}

// Cells (as [x, y]) holding palette entry `idx`.
function cellsOf(p, idx) {
  const out = [];
  for (let i = 0; i < p.cells.length; i++) if (p.cells[i] === idx) out.push([i % p.width, Math.floor(i / p.width)]);
  return out;
}
// The index of the palette entry with the fewest stitches.
function rarest(p) {
  const n = p.palette.map((_, i) => cellsOf(p, i).length);
  return n.indexOf(Math.min(...n));
}
function isSymmetric(cells) {
  const x0 = Math.min(...cells.map((c) => c[0])), y0 = Math.min(...cells.map((c) => c[1]));
  const pts = cells.map(([x, y]) => [x - x0, y - y0]);
  const w = Math.max(...pts.map((c) => c[0])) + 1, h = Math.max(...pts.map((c) => c[1])) + 1;
  const key = (set) => set.map((c) => c.join(',')).sort().join(';');
  const base = key(pts);
  const variants = [
    pts.map(([x, y]) => [w - 1 - x, y]),
    pts.map(([x, y]) => [x, h - 1 - y]),
    pts.map(([x, y]) => [y, w - 1 - x]),
    pts.map(([x, y]) => [h - 1 - y, x]),
  ];
  return variants.every((v) => key(v) === base);
}

const OFFSETS = [[0, 0], [0.5, 0.5], [0.25, 0.25], [0.5, 0], [0.13, 0.37], [0.8, 0.6]];

test('a disc of 4.3 cells is symmetric at every sub-cell offset when tidied', () => {
  let asymmetricWithout = 0;
  for (const [ox, oy] of OFFSETS) {
    const s = discSamples(20, 20, 8, [[10 + ox, 10 + oy, 4.3]]);
    const on = quantize(s, { maxColours: 2, tidySmallShapes: true });
    const cells = cellsOf(on, rarest(on));
    assert.ok(isSymmetric(cells), `offset ${ox},${oy} is not symmetric`);
    assert.ok(Math.abs(cells.length - 14.5) <= 3, `offset ${ox},${oy} has ${cells.length} cells`);
    const off = quantize(s, { maxColours: 2, tidySmallShapes: false });
    if (!isSymmetric(cellsOf(off, rarest(off)))) asymmetricWithout++;
  }
  assert.ok(asymmetricWithout >= 1, 'untidied discs should show the problem');
});

test('a small disc inside a larger one is snapped and the outer disc is left alone', () => {
  const GREEN = [0, 160, 0, 255];
  const s = make(30, 30, 8, (sx, sy) => {
    const x = (sx + 0.5) / 8, y = (sy + 0.5) / 8;
    if ((x - 15.3) ** 2 + (y - 15.2) ** 2 <= 1.8 ** 2) return RED;
    if ((x - 15) ** 2 + (y - 15) ** 2 <= 7 ** 2) return GREEN;
    return WHITE;
  });
  const on = quantize(s, { maxColours: 3, minCluster: 0, tidySmallShapes: true });
  const off = quantize(s, { maxColours: 3, minCluster: 0, tidySmallShapes: false });
  const inner = rarest(on);
  assert.ok(isSymmetric(cellsOf(on, inner)));
  // Outside the inner disc's box (grown by 2 cells) both runs agree.
  let differ = 0;
  for (let y = 0; y < 30; y++) {
    for (let x = 0; x < 30; x++) {
      if (x >= 12 && x <= 19 && y >= 12 && y <= 19) continue;
      if (on.palette[on.cells[y * 30 + x]].code !== off.palette[off.cells[y * 30 + x]].code) differ++;
    }
  }
  assert.equal(differ, 0);
  // Inside the inner disc's box no stray inner-colour cells remain apart from the template.
  assert.ok(cellsOf(on, inner).length >= 9);
});

test('a thin line and a rectangle are not changed by the option', () => {
  const line = make(20, 20, 8, (sx, sy, cx, cy) => (cy === 8 && cx >= 5 && cx < 11 ? RED : WHITE));
  const rect = make(20, 20, 8, (sx, sy, cx, cy) => (cx >= 5 && cx < 8 && cy >= 4 && cy < 11 ? RED : WHITE));
  for (const s of [line, rect]) {
    const on = quantize(s, { maxColours: 2, minCluster: 0, tidySmallShapes: true });
    const off = quantize(s, { maxColours: 2, minCluster: 0, tidySmallShapes: false });
    assert.deepEqual([...on.cells], [...off.cells]);
  }
});

test('a disc touching the border or a transparent area is not snapped', () => {
  const border = discSamples(20, 20, 8, [[2.2, 10.3, 4.3]]);
  const clipped = make(20, 20, 8, (sx, sy, cx) => {
    if (cx === 9) return NONE;
    const x = (sx + 0.5) / 8, y = (sy + 0.5) / 8;
    return (x - 7.3) ** 2 + (y - 10.2) ** 2 <= 2.15 ** 2 ? RED : WHITE;
  });
  for (const s of [border, clipped]) {
    const on = quantize(s, { maxColours: 2, minCluster: 0, tidySmallShapes: true });
    const off = quantize(s, { maxColours: 2, minCluster: 0, tidySmallShapes: false });
    assert.deepEqual([...on.cells], [...off.cells]);
  }
});

test('snapped cells survive minCluster 6', () => {
  const s = discSamples(20, 20, 8, [[10.4, 10.3, 2.6]]);
  const p = quantize(s, { maxColours: 2, minCluster: 6, tidySmallShapes: true });
  assert.equal(p.palette.length, 2);
  const cells = cellsOf(p, rarest(p));
  assert.ok(cells.length >= 4 && cells.length < 6);
  assert.ok(isSymmetric(cells));
});

test('300 x 300 cells at S = 8 with 200 small discs quantises in under 4 seconds', () => {
  const w = 300, S = 8, W = w * S;
  const colours = [[220, 40, 40], [40, 160, 60], [40, 60, 200], [240, 200, 30], [255, 255, 255], [20, 20, 20], [150, 80, 180], [90, 90, 90]];
  const data = new Uint8ClampedArray(W * W * 4);
  for (let sy = 0; sy < W; sy++) {
    const band = colours[Math.floor(sy / S / 75)];
    for (let sx = 0; sx < W; sx++) data.set([...band, 255], (sy * W + sx) * 4);
  }
  let n = 0;
  for (let gy = 0; gy < 14; gy++) {
    for (let gx = 0; gx < 15 && n < 200; gx++, n++) {
      const cx = 12 + gx * 19.3 + (n % 7) * 0.13, cy = 12 + gy * 20.1 + (n % 5) * 0.21;
      const ink = colours[4 + (n % 4)];
      for (let sy = Math.floor((cy - 3) * S); sy < (cy + 3) * S; sy++) {
        for (let sx = Math.floor((cx - 3) * S); sx < (cx + 3) * S; sx++) {
          const dx = (sx + 0.5) / S - cx, dy = (sy + 0.5) / S - cy;
          if (dx * dx + dy * dy <= 2.1 * 2.1) data.set([...ink, 255], (sy * W + sx) * 4);
        }
      }
    }
  }
  const t0 = performance.now();
  const p = quantize({ data, S, width: w, height: w }, { maxColours: 8 });
  const ms = performance.now() - t0;
  assert.equal(p.cells.length, w * w);
  assert.ok(ms < 4000, `took ${Math.round(ms)} ms`);
});

// ---- Round 2: ellipses, matching, chosen background ------------------------------------

function ovalSamples(cx, cy, w, h) {
  return make(20, 20, 8, (sx, sy) => {
    const dx = ((sx + 0.5) / 8 - cx) / (w / 2), dy = ((sy + 0.5) / 8 - cy) / (h / 2);
    return dx * dx + dy * dy <= 1 ? RED : WHITE;
  });
}
function mirrorsOk(cells) {
  const x0 = Math.min(...cells.map((c) => c[0])), y0 = Math.min(...cells.map((c) => c[1]));
  const pts = cells.map(([x, y]) => [x - x0, y - y0]);
  const w = Math.max(...pts.map((c) => c[0])) + 1, h = Math.max(...pts.map((c) => c[1])) + 1;
  const key = (set) => set.map((c) => c.join(',')).sort().join(';');
  const base = key(pts);
  return key(pts.map(([x, y]) => [w - 1 - x, y])) === base && key(pts.map(([x, y]) => [x, h - 1 - y])) === base;
}

test('an oval of 3.7 by 4.9 cells snaps to a symmetric, taller shape at every offset', () => {
  const area = Math.PI * 3.7 * 4.9 / 4;
  for (const [ox, oy] of OFFSETS) {
    const p = quantize(ovalSamples(10 + ox, 10 + oy, 3.7, 4.9), { maxColours: 2, minCluster: 0 });
    const cells = cellsOf(p, rarest(p));
    const w = Math.max(...cells.map((c) => c[0])) - Math.min(...cells.map((c) => c[0])) + 1;
    const h = Math.max(...cells.map((c) => c[1])) - Math.min(...cells.map((c) => c[1])) + 1;
    assert.ok(mirrorsOk(cells), `offset ${ox},${oy} not mirror-symmetric`);
    assert.ok(h > w, `offset ${ox},${oy} is ${w} by ${h}`);
    assert.ok(Math.abs(cells.length - area) <= 3, `offset ${ox},${oy} has ${cells.length} cells, want about ${area.toFixed(1)}`);
  }
});

test('chooseThread vivid prefers the stronger thread inside the window', () => {
  const target = rgbToLab(133, 172, 114);
  const grey = { code: 'grey', deltaE: 1, lab: [target[0], target[1] * 0.5, target[2] * 0.5] };
  const strong = { code: 'strong', deltaE: 3.5, lab: [target[0], target[1] * 1.2, target[2] * 1.2] };
  const far = { code: 'far', deltaE: 6, lab: [target[0], target[1] * 2, target[2] * 2] };
  assert.equal(chooseThread(target, [grey, strong, far], 2.0, 'vivid').code, 'strong');
  assert.equal(chooseThread(target, [grey, strong, far], 2.0, 'closest').code, 'grey');
  assert.equal(chooseThread(target, [grey, far], 2.0, 'vivid').code, 'grey');
});

test('vivid gives 913 for #85ac72 and closest gives 989; a grey gives the same either way', () => {
  const pick = (hex, m) => {
    const lab = rgbToLab(parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16));
    return chooseThread(lab, nearestDmc(lab, 60), 2.0, m).code;
  };
  assert.equal(pick('#85ac72', 'closest'), '989');
  assert.equal(pick('#85ac72', 'vivid'), '913');
  assert.equal(pick('#a6a8ab', 'vivid'), pick('#a6a8ab', 'closest'));
});

test('matching: vivid reaches quantize', () => {
  const s = make(8, 8, 2, () => [0x85, 0xac, 0x72, 255]);
  assert.equal(quantize(s, { maxColours: 1 }).palette[0].code, '989');
  assert.equal(quantize(s, { maxColours: 1, matching: 'vivid' }).palette[0].code, '913');
});

test('a chosen background colour is removed within the tolerance', () => {
  const s = make(10, 4, 2, (sx, sy, cx) => (cx < 5 ? [0x85, 0xac, 0x72, 255] : [0x86, 0xad, 0x73, 255]));
  const p = quantize(s, { maxColours: 2, background: 'colour', backgroundColour: '#85ac72', minCluster: 0 });
  assert.ok(p.cells.every((c) => c === -1));
  const q = quantize(make(10, 4, 2, (sx, sy, cx) => (cx < 5 ? [0x85, 0xac, 0x72, 255] : RED)),
    { maxColours: 2, background: 'colour', backgroundColour: '#85ac72', minCluster: 0 });
  assert.equal(q.cells[0], -1);
  assert.ok(q.cells[9] >= 0);
  const r = quantize(make(10, 4, 2, () => RED), { maxColours: 1, background: 'colour', backgroundColour: '#85ac72' });
  assert.ok(r.cells.every((c) => c >= 0));
});
