import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planStitchPath, planEvents, needlePath, progressTable } from '../js/planner.js';

// ---------------------------------------------------------------- builders

function makePalette(n, lightness = []) {
  const palette = [];
  for (let i = 0; i < n; i++) {
    palette.push({
      code: String(100 + i),
      name: `c${i}`,
      hex: '#000000',
      rgb: [0, 0, 0],
      lab: [lightness[i] ?? 10 + i * 10, 0, 0],
      symbol: String.fromCharCode(65 + i),
    });
  }
  return palette;
}

function makePattern(width, height, fn, nColours, lightness) {
  const cells = new Int16Array(width * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) cells[y * width + x] = fn(x, y);
  return { width, height, cells, palette: makePalette(nColours, lightness) };
}

// rows: array of strings, '.' = unstitched, digit = palette index
function fromRows(rows, lightness) {
  const n = Math.max(...rows.join('').split('').filter((c) => c !== '.').map(Number)) + 1;
  return makePattern(rows[0].length, rows.length, (x, y) => (rows[y][x] === '.' ? -1 : Number(rows[y][x])), n, lightness);
}

function mulberry32(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const solidBlock = () => makePattern(10, 10, () => 0, 1);
const ring = () =>
  makePattern(14, 14, (x, y) => {
    const d = Math.max(Math.abs(x - 6.5), Math.abs(y - 6.5));
    return d >= 3.5 && d <= 6.5 ? 0 : -1;
  }, 1);
const diagonals = () => makePattern(12, 12, (x, y) => (x === y ? 0 : x + y === 11 ? 1 : -1), 2);
const twoBlobs = () =>
  makePattern(40, 20, (x, y) => (x < 6 && y < 6 ? 0 : x >= 34 && y >= 14 ? 0 : -1), 1);
const twoBlobsTwoColours = () =>
  makePattern(40, 20, (x, y) => (x < 6 && y < 6 ? 0 : x >= 34 && y >= 14 ? 1 : -1), 2);
function randomPattern(width, height, nColours, bareChance, seed) {
  const rnd = mulberry32(seed);
  return makePattern(width, height, () => (rnd() < bareChance ? -1 : Math.floor(rnd() * nColours)), nColours);
}
const random40 = () => randomPattern(40, 40, 5, 0, 12345);
const random40Gaps = () => randomPattern(40, 40, 5, 0.2, 777);

const NAMED = {
  'solid block': solidBlock,
  ring,
  'diagonal single cells': diagonals,
  'two distant blobs': twoBlobs,
  'two distant blobs, two colours': twoBlobsTwoColours,
  'random 40x40, 5 colours': random40,
  'random 40x40, 5 colours with gaps': random40Gaps,
};

const SETTING_SETS = {
  default: {},
  'maxCarry 0': { maxCarry: 0 },
  'maxCarry 7': { maxCarry: 7 },
  'top-left': { start: 'top-left' },
  'topLeg /': { topLeg: '/' },
  'short threads': { cutLengthCm: 15 },
  '18 count': { fabricCount: 18 },
};

// ------------------------------------------------- independent reference code

function referenceStart(pattern, mode) {
  const { width: w, height: h, cells } = pattern;
  const stitched = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (cells[y * w + x] >= 0) stitched.push([x, y]);
  if (mode === 'top-left') return stitched[0];
  const cx = w / 2;
  const cy = h / 2;
  let best = null;
  let bestD = Infinity;
  for (const [x, y] of stitched) {
    const d = (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2;
    if (d < bestD - 1e-9 || (Math.abs(d - bestD) <= 1e-9 && (y < best[1] || (y === best[1] && x < best[0])))) {
      bestD = d;
      best = [x, y];
    }
  }
  return best;
}

// Sample the straight line at about 0.25 steps; every sampled point must be on a stitched cell.
function crossesBare(pattern, from, to) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const steps = Math.ceil(Math.hypot(dx, dy) / 0.25);
  for (let i = 1; i < steps; i++) {
    const x = Math.min(pattern.width - 1, Math.floor(from[0] + (dx * i) / steps));
    const y = Math.min(pattern.height - 1, Math.floor(from[1] + (dy * i) / steps));
    if (pattern.cells[y * pattern.width + x] < 0) return true;
  }
  return false;
}

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const same = (a, b) => a[0] === b[0] && a[1] === b[1];

// ------------------------------------------------------ shared invariant check

function checkInvariants(pattern, settings, label) {
  const plan = planStitchPath(pattern, settings);
  const { width: w, cells } = pattern;
  const eff = plan.settings;
  const tag = (m) => `${label}: ${m}`;
  const stitched = cells.reduce((n, c) => n + (c >= 0 ? 1 : 0), 0);

  // 1. Every stitched cell in exactly one run of the right colour; bare cells in none.
  const seen = new Int32Array(cells.length);
  const colourIds = new Set();
  let totalThreads = 0;
  let longest = 0;
  for (const colour of plan.colours) {
    assert.ok(!colourIds.has(colour.paletteIndex), tag('colour listed twice'));
    colourIds.add(colour.paletteIndex);
    let colourStitches = 0;
    for (const thread of colour.threads) {
      totalThreads++;
      let threadStitches = 0;
      for (const run of thread.runs) {
        assert.ok(run.x0 <= run.x1, tag('run x0 <= x1'));
        assert.ok(run.dir === 1 || run.dir === -1, tag('dir'));
        assert.equal(run.method, run.x0 === run.x1 ? 'english' : 'danish', tag('method'));
        for (let x = run.x0; x <= run.x1; x++) {
          const i = run.y * w + x;
          seen[i]++;
          assert.equal(cells[i], colour.paletteIndex, tag(`cell ${x},${run.y} colour`));
        }
        threadStitches += run.x1 - run.x0 + 1;
      }
      assert.equal(thread.stitches, threadStitches, tag('thread stitches'));
      colourStitches += threadStitches;
    }
    assert.equal(colour.stitches, colourStitches, tag('colour stitches'));
  }
  for (let i = 0; i < cells.length; i++) assert.equal(seen[i], cells[i] >= 0 ? 1 : 0, tag(`cell ${i} coverage`));
  assert.equal(plan.totals.stitches, stitched, tag('total stitches'));
  assert.equal(plan.totals.threads, totalThreads, tag('total threads'));

  // 2. Two events per stitched cell, bottom before top.
  const events = [...planEvents(plan)];
  assert.equal(events.length, 2 * stitched, tag('event count'));
  const first = new Map();
  for (let k = 0; k < events.length; k++) {
    const key = events[k].cell.join(',');
    if (events[k].leg === 'bottom') {
      assert.ok(!first.has(key), tag('two bottom legs'));
      first.set(key, k);
    } else {
      assert.equal(events[k].leg, 'top');
      assert.ok(first.has(key), tag('top leg before bottom leg'));
      assert.ok(first.get(key) < k, tag('bottom before top'));
      first.set(key, -1);
    }
  }
  assert.ok([...first.values()].every((v) => v === -1), tag('every cell finished'));

  // 3-5. Carries, bare cells, capacity.
  const pitch = 2.54 / eff.fabricCount;
  const allowed = Math.max(eff.maxCarry, 1.5);
  for (const colour of plan.colours) {
    for (const thread of colour.threads) {
      assert.equal(thread.carries.length, thread.runs.length - 1, tag('one carry per gap'));
      let front = 0;
      let back = 0;
      thread.runs.forEach((run, k) => {
        const n = run.x1 - run.x0 + 1;
        front += 2 * n * Math.SQRT2;
        back += 2 * n - 1;
        const path = needlePath(run, eff.topLeg);
        if (k > 0) {
          const carry = thread.carries[k - 1];
          const prev = needlePath(thread.runs[k - 1], eff.topLeg);
          assert.deepEqual(carry.fromHole, prev[prev.length - 1].down, tag('carry from'));
          assert.deepEqual(carry.toHole, path[0].up, tag('carry to'));
          assert.ok(Math.abs(carry.length - dist(carry.fromHole, carry.toHole)) < 1e-9, tag('carry length'));
          assert.ok(carry.length <= allowed + 1e-9, tag(`carry ${carry.length} > ${allowed}`));
          if (carry.length > 1.5) {
            assert.ok(!crossesBare(pattern, carry.fromHole, carry.toHole), tag('long carry crosses bare cell'));
          }
          back += carry.length;
          longest = Math.max(longest, carry.length);
        }
        // 6. Inside a run every back move is exactly 1 unit; every leg is a diagonal.
        for (let j = 0; j < path.length; j++) {
          assert.equal(Math.abs(path[j].up[0] - path[j].down[0]), 1, tag('leg dx'));
          assert.equal(Math.abs(path[j].up[1] - path[j].down[1]), 1, tag('leg dy'));
          if (j > 0) assert.equal(dist(path[j - 1].down, path[j].up), 1, tag('back move is 1 unit'));
        }
      });
      assert.ok(Math.abs(thread.pathUnits.front - front) < 1e-6, tag('front units'));
      assert.ok(Math.abs(thread.pathUnits.back - back) < 1e-6, tag('back units'));
      const cm = (thread.pathUnits.front + thread.pathUnits.back) * pitch * 1.15;
      assert.ok(cm <= eff.cutLengthCm - 6 + 1e-9, tag(`thread too long: ${cm} cm`));
    }
  }
  assert.ok(Math.abs(plan.totals.longestCarry - longest) < 1e-9, tag('longestCarry'));

  // 7. Deterministic.
  assert.deepEqual(planStitchPath(pattern, settings), plan, tag('deterministic'));

  // 8. First event at the start cell; first colour is its colour.
  const start = referenceStart(pattern, eff.start);
  assert.deepEqual(plan.startCell, start, tag('startCell'));
  assert.deepEqual(events[0].cell, start, tag('first event at start cell'));
  assert.equal(events[0].leg, 'bottom');
  assert.equal(plan.colours[0].paletteIndex, cells[start[1] * w + start[0]], tag('first colour'));
  return plan;
}

for (const [name, build] of Object.entries(NAMED)) {
  for (const [setName, settings] of Object.entries(SETTING_SETS)) {
    test(`invariants: ${name} (${setName})`, () => {
      checkInvariants(build(), settings, `${name}/${setName}`);
    });
  }
}

// ----------------------------------------------------------- specific tests

test('solid 10x10 block at 14 ct with maxCarry 0 has only contiguous carries', () => {
  const plan = planStitchPath(solidBlock(), { fabricCount: 14, maxCarry: 0 });
  assert.equal(plan.totals.stitches, 100);
  assert.ok(plan.totals.longestCarry <= 1.5);
  for (const t of plan.colours[0].threads) for (const c of t.carries) assert.ok(c.length <= 1.5);
  // runs are worked in row order from the start row downward, then upward
  const ys = plan.colours[0].threads.flatMap((t) => t.runs.map((r) => r.y));
  assert.equal(ys[0], 4);
});

test('maxCarry 0 still allows contiguous moves', () => {
  const plan = planStitchPath(solidBlock(), { maxCarry: 0 });
  const carries = plan.colours[0].threads.flatMap((t) => t.carries);
  assert.ok(carries.length > 0);
  assert.ok(carries.every((c) => c.length <= 1.5));
});

test('distant blobs are separate threads', () => {
  const plan = planStitchPath(twoBlobs(), {});
  assert.ok(plan.colours[0].threads.length >= 2);
  assert.ok(plan.totals.longestCarry <= 4);
});

test('a long carry over stitched cells is allowed up to maxCarry', () => {
  // two single cells 3 apart in a fully stitched row of colour 0, with colour 1 between
  const p = fromRows(['0111', '0000']);
  const plan = planStitchPath(p, { start: 'top-left', maxCarry: 4 });
  assert.equal(plan.colours[0].paletteIndex, 0);
  assert.equal(plan.totals.stitches, 8);
});

test('a carry never crosses bare fabric', () => {
  const p = fromRows(['0...0', '0...0', '0...0']);
  const plan = planStitchPath(p, { start: 'top-left', maxCarry: 7 });
  assert.equal(plan.colours[0].threads.length, 2);
});

test('long runs are split to fit one thread length', () => {
  const p = makePattern(100, 1, () => 0, 1);
  const plan = planStitchPath(p, { cutLengthCm: 20, start: 'top-left' });
  assert.ok(plan.colours[0].threads.length > 1);
  assert.equal(plan.colours[0].stitches, 100);
});

test('performance: 200 x 200 pattern with 20 colours under 2 seconds', () => {
  const rnd = mulberry32(99);
  const p = makePattern(200, 200, () => Math.floor(rnd() * 20), 20);
  const t0 = performance.now();
  const plan = planStitchPath(p, {});
  const ms = performance.now() - t0;
  assert.equal(plan.totals.stitches, 40000);
  assert.ok(ms < 2000, `took ${ms} ms`);
});

test('performance: blocky 200 x 200 pattern', () => {
  const p = makePattern(200, 200, (x, y) => (Math.floor(x / 7) * 3 + Math.floor(y / 5)) % 20, 20);
  const t0 = performance.now();
  planStitchPath(p, {});
  assert.ok(performance.now() - t0 < 2000);
});

// ------------------------------------------------------------- colour order

test('colour order: start colour first, then darkest touching colour', () => {
  const row = '222111000';
  const p = fromRows([row, row, row], [50, 80, 20]);
  // colour 1 (L 80) holds the centre; colour 2 (L 20) and colour 0 (L 50) both touch it
  const plan = planStitchPath(p, {});
  assert.deepEqual(plan.colours.map((c) => c.paletteIndex), [1, 2, 0]);
});

test('colour order: with no touching colour, the nearest goes next', () => {
  const p = fromRows(['0.....1...2..'], [10, 80, 50]);
  // start cell is index 6 (colour 1); colour 2 is 4 away, colour 0 is 6 away and darker
  const plan = planStitchPath(p, {});
  assert.deepEqual(plan.colours.map((c) => c.paletteIndex), [1, 2, 0]);
});

test('colour order: a background colour is planned last', () => {
  const p = makePattern(10, 10, (x, y) => {
    if (x < 2 || y < 2 || x > 7 || y > 7) return 0;
    return x >= 5 && x <= 6 && y >= 5 && y <= 6 ? 2 : 1;
  }, 3, [5, 60, 40]);
  // colour 0 is the darkest and touches the others, but it is the background
  const plan = planStitchPath(p, {});
  assert.deepEqual(plan.colours.map((c) => c.paletteIndex), [1, 2, 0]);
});

// -------------------------------------------------------------- needlePath

test('needlePath: danish, dir +1', () => {
  const path = needlePath({ y: 2, x0: 3, x1: 4, dir: 1, method: 'danish' });
  assert.deepEqual(path, [
    { up: [3, 3], down: [4, 2], cell: [3, 2], leg: 'bottom' },
    { up: [4, 3], down: [5, 2], cell: [4, 2], leg: 'bottom' },
    { up: [5, 3], down: [4, 2], cell: [4, 2], leg: 'top' },
    { up: [4, 3], down: [3, 2], cell: [3, 2], leg: 'top' },
  ]);
});

test('needlePath: danish, dir -1 keeps the leg slant', () => {
  const path = needlePath({ y: 2, x0: 3, x1: 4, dir: -1, method: 'danish' });
  assert.deepEqual(path, [
    { up: [5, 2], down: [4, 3], cell: [4, 2], leg: 'bottom' },
    { up: [4, 2], down: [3, 3], cell: [3, 2], leg: 'bottom' },
    { up: [3, 2], down: [4, 3], cell: [3, 2], leg: 'top' },
    { up: [4, 2], down: [5, 3], cell: [4, 2], leg: 'top' },
  ]);
});

test('needlePath: english finishes each cross in turn', () => {
  const path = needlePath({ y: 0, x0: 5, x1: 5, dir: 1, method: 'english' });
  assert.deepEqual(path, [
    { up: [5, 1], down: [6, 0], cell: [5, 0], leg: 'bottom' },
    { up: [6, 1], down: [5, 0], cell: [5, 0], leg: 'top' },
  ]);
});

test('needlePath: topLeg / mirrors the crosses and keeps back moves vertical', () => {
  for (const dir of [1, -1]) {
    const run = { y: 1, x0: 0, x1: 3, dir, method: 'danish' };
    const path = needlePath(run, '/');
    path.forEach((s, j) => {
      assert.equal(Math.abs(s.up[0] - s.down[0]), 1);
      if (j > 0) assert.equal(dist(path[j - 1].down, s.up), 1);
    });
    const plain = needlePath(run, '\\');
    // same set of crosses, but the bottom leg is now the other diagonal
    assert.notDeepEqual(path[0].up, plain[0].up);
  }
});

test('planEvents yields colour and thread indexes', () => {
  const plan = planStitchPath(diagonals(), {});
  const events = [...planEvents(plan)];
  assert.equal(events.length, 2 * plan.totals.stitches);
  assert.ok(events.every((e) => Number.isInteger(e.colourIndex) && Number.isInteger(e.threadIndex)));
  assert.equal(events[0].colourIndex, 0);
});

// ---------------------------------------------------------------- progressTable

test('progressTable: empty plan returns []', () => {
  const plan = planStitchPath(makePattern(5, 5, () => -1, 1));
  assert.deepEqual(progressTable(plan), []);
});

test('progressTable: three colours', () => {
  const pattern = fromRows(['0001112', '0001112', '0001...']);
  const plan = planStitchPath(pattern);
  const table = progressTable(plan);
  const total = plan.totals.stitches;
  assert.equal(table.length, 3);
  assert.ok(Math.abs(table.reduce((s, r) => s + r.share, 0) - 100) <= 0.2);
  let prev = 0;
  let prevPct = 0;
  for (const row of table) {
    assert.ok(row.cumulativeStitches >= prev);
    assert.ok(row.percentComplete >= prevPct);
    assert.ok(Number.isInteger(row.percentComplete));
    prev = row.cumulativeStitches;
    prevPct = row.percentComplete;
    let tPrev = 0;
    for (const t of row.threads) {
      assert.ok(t.cumulativeStitches >= tPrev);
      assert.ok(t.percentComplete <= 100);
      tPrev = t.cumulativeStitches;
    }
    const last = row.threads[row.threads.length - 1];
    assert.equal(last.cumulativeStitches, row.cumulativeStitches);
    assert.equal(row.threads.reduce((s, t) => s + t.stitches, 0), row.stitches);
  }
  assert.equal(prev, total);
  assert.equal(table[2].percentComplete, 100);
  assert.equal(table[2].threads.at(-1).percentComplete, 100);
});

// ------------------------------------------------------ thread fill (part-row splits)

// What a fresh thread holds for one straight Danish run, from the planner's own constants.
function capacityStitches(settings = {}) {
  const fabricCount = settings.fabricCount ?? 14;
  const cutLengthCm = settings.cutLengthCm ?? 45;
  const units = (cutLengthCm - 6) / ((2.54 / fabricCount) * 1.15);
  return Math.floor((units + 1) / (2 * Math.SQRT2 + 2));
}

const solid35x20 = () => makePattern(35, 20, () => 0, 1);

test('thread fill: 35 x 20 block fills every thread length except at forced breaks', () => {
  const settings = { fabricCount: 14, strands: 2, cutLengthCm: 45 };
  const plan = checkInvariants(solid35x20(), settings, 'fill 35x20');
  const cap = capacityStitches(settings);
  const threads = plan.colours[0].threads;
  assert.ok(threads.length <= Math.ceil(700 / (cap - 3)), `${threads.length} thread lengths`);
  let short = 0;
  for (let i = 0; i < threads.length - 1; i++) {
    if (threads[i].stitches >= cap - 3) continue;
    // A short thread is only allowed where the next run cannot be reached by a carry.
    const lastRun = threads[i].runs[threads[i].runs.length - 1];
    const path = needlePath(lastRun, plan.settings.topLeg);
    const from = path[path.length - 1].down;
    const to = needlePath(threads[i + 1].runs[0], plan.settings.topLeg)[0].up;
    assert.ok(dist(from, to) > plan.settings.maxCarry, `thread ${i} has only ${threads[i].stitches} stitches`);
    short++;
  }
  assert.ok(short <= 1, `${short} forced short threads`);
});

test('thread fill: a thread that ends part-way along a row continues the same row', () => {
  const plan = planStitchPath(solid35x20(), { fabricCount: 14, strands: 2, cutLengthCm: 45 });
  const threads = plan.colours[0].threads;
  let splits = 0;
  for (let i = 0; i < threads.length - 1; i++) {
    const last = threads[i].runs[threads[i].runs.length - 1];
    const first = threads[i + 1].runs[0];
    if (last.y !== first.y) continue;
    splits++;
    const adjacent = first.x0 === last.x1 + 1 || first.x1 === last.x0 - 1;
    assert.ok(adjacent, `thread ${i} -> ${i + 1}: ${last.x0}-${last.x1} then ${first.x0}-${first.x1}`);
  }
  assert.ok(splits > 0, 'expected some rows to be split across threads');
  // every row is covered exactly once, with no gap or overlap
  for (let y = 0; y < 20; y++) {
    const parts = threads.flatMap((t) => t.runs).filter((r) => r.y === y).sort((a, b) => a.x0 - b.x0);
    let x = 0;
    for (const r of parts) {
      assert.equal(r.x0, x, `row ${y} gap or overlap`);
      x = r.x1 + 1;
    }
    assert.equal(x, 35);
  }
});

test('thread fill: invariants on the random 40x40 fixture with default settings', () => {
  checkInvariants(random40(), { fabricCount: 14, strands: 2, cutLengthCm: 45 }, 'fill random40');
});
