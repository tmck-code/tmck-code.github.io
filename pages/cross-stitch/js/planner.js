// Stitch path planner. Pure functions, no DOM. See spec-stitch-path.md.
//
// Coordinates: cell (x, y) has corner holes (x, y) .. (x+1, y+1).
// Hole distances are Euclidean, in stitch units.

const SQRT2 = Math.SQRT2;
const CONTIGUOUS = 1.5; // carries up to this length are always allowed
const CONTIGUOUS_D2 = 2; // squared hole distance at most 1.5 (integer holes)
const SAMPLE_STEP = 0.25;
const TAIL_CM = 6;
const SLACK = 1.15;
const MIN_SPLIT = 3; // smallest part of a run worth leaving on a thread that is nearly full

export const DEFAULT_SETTINGS = Object.freeze({
  start: 'centre',
  maxCarry: 4,
  topLeg: '\\',
  fabricCount: 14,
  strands: 2,
  cutLengthCm: 45,
  fabricLab: null,
});

function normalise(user = {}) {
  const s = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    if (user[key] !== undefined && user[key] !== null) s[key] = user[key];
  }
  s.start = s.start === 'top-left' ? 'top-left' : 'centre';
  s.topLeg = s.topLeg === '/' ? '/' : '\\';
  const mc = Math.round(Number(s.maxCarry));
  s.maxCarry = Number.isFinite(mc) ? Math.min(7, Math.max(0, mc)) : DEFAULT_SETTINGS.maxCarry;
  for (const key of ['fabricCount', 'strands', 'cutLengthCm']) {
    const v = Number(s[key]);
    s[key] = Number.isFinite(v) && v > 0 ? v : DEFAULT_SETTINGS[key];
  }
  return s;
}

// ---------------------------------------------------------------- geometry

// topLeg '/' flips every cross top to bottom inside its cell (hole y -> 2y+1-y).
// Travel direction (dir) is unchanged, so back travel stays vertical.
export function needlePath(run, topLeg = '\\') {
  const { y, x0, x1, dir, method } = run;
  const flip = topLeg === '/';
  const fy = (hy) => (flip ? 2 * y + 1 - hy : hy);
  const leg = (x, kind) => {
    let up;
    let down;
    if (dir > 0) {
      if (kind === 'bottom') [up, down] = [[x, y + 1], [x + 1, y]];
      else [up, down] = [[x + 1, y + 1], [x, y]];
    } else if (kind === 'bottom') {
      [up, down] = [[x + 1, y], [x, y + 1]];
    } else {
      [up, down] = [[x, y], [x + 1, y + 1]];
    }
    return { up: [up[0], fy(up[1])], down: [down[0], fy(down[1])], cell: [x, y], leg: kind };
  };
  const xs = [];
  if (dir > 0) for (let x = x0; x <= x1; x++) xs.push(x);
  else for (let x = x1; x >= x0; x--) xs.push(x);
  const out = [];
  if (method === 'english') {
    for (const x of xs) out.push(leg(x, 'bottom'), leg(x, 'top'));
  } else {
    for (const x of xs) out.push(leg(x, 'bottom'));
    for (let i = xs.length - 1; i >= 0; i--) out.push(leg(xs[i], 'top'));
  }
  return out;
}

export function* planEvents(plan) {
  const topLeg = plan.settings.topLeg;
  for (let colourIndex = 0; colourIndex < plan.colours.length; colourIndex++) {
    const { threads } = plan.colours[colourIndex];
    for (let threadIndex = 0; threadIndex < threads.length; threadIndex++) {
      for (const run of threads[threadIndex].runs) {
        for (const step of needlePath(run, topLeg)) {
          yield { colourIndex, threadIndex, cell: step.cell, leg: step.leg };
        }
      }
    }
  }
}

// Hole where the first bottom leg of a run comes up.
function startHole(run, dir, flip) {
  const hx = dir > 0 ? run.x0 : run.x1 + 1;
  const hy = dir > 0 ? run.y + 1 : run.y;
  return [hx, flip ? 2 * run.y + 1 - hy : hy];
}

// Hole where the last top leg goes down.
function endHole(run, dir, flip) {
  const hx = dir > 0 ? run.x0 : run.x1 + 1;
  const hy = dir > 0 ? run.y : run.y + 1;
  return [hx, flip ? 2 * run.y + 1 - hy : hy];
}

const runLength = (run) => run.x1 - run.x0 + 1;
const runFront = (n) => 2 * n * SQRT2;
const runBack = (n) => 2 * n - 1;
const runUnits = (n) => runFront(n) + runBack(n);

// ------------------------------------------------------- distance transform

// Squared Euclidean distance (in cells) to the nearest set cell of `mask`.
function distanceSquared(mask, w, h) {
  const INF = 1e20;
  const out = new Float64Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = mask[i] ? 0 : INF;
  const n = Math.max(w, h);
  const f = new Float64Array(n);
  const d = new Float64Array(n);
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  const pass = (len) => {
    let k = 0;
    v[0] = 0;
    z[0] = -INF;
    z[1] = INF;
    for (let q = 1; q < len; q++) {
      let s;
      for (;;) {
        s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
        if (s <= z[k]) k--;
        else break;
      }
      k++;
      v[k] = q;
      z[k] = s;
      z[k + 1] = INF;
    }
    k = 0;
    for (let q = 0; q < len; q++) {
      while (z[k + 1] < q) k++;
      d[q] = (q - v[k]) * (q - v[k]) + f[v[k]];
    }
  };
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = out[y * w + x];
    pass(h);
    for (let y = 0; y < h; y++) out[y * w + x] = d[y];
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = out[y * w + x];
    pass(w);
    for (let x = 0; x < w; x++) out[y * w + x] = d[x];
  }
  return out;
}

// ------------------------------------------------------------------- helpers

function findStartCell(pattern, mode) {
  const { width: w, height: h, cells } = pattern;
  let best = null;
  let bestScore = Infinity;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (cells[y * w + x] < 0) continue;
      if (mode === 'top-left') return [x, y];
      // doubled coordinates keep the comparison exact; scan order breaks ties
      const score = (2 * x + 1 - w) ** 2 + (2 * y + 1 - h) ** 2;
      if (score < bestScore) {
        bestScore = score;
        best = [x, y];
      }
    }
  }
  return best;
}

// Colour planned last when the pattern is a full rectangle and one colour is a background.
function findBackground(pattern, counts, total) {
  const { width: w, height: h, cells } = pattern;
  for (let i = 0; i < cells.length; i++) if (cells[i] < 0) return -1;
  const edge = new Map();
  let edgeCount = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (x !== 0 && y !== 0 && x !== w - 1 && y !== h - 1) continue;
      edgeCount++;
      edge.set(cells[y * w + x], (edge.get(cells[y * w + x]) ?? 0) + 1);
    }
  }
  for (const [c, n] of edge) {
    if (n * 2 > edgeCount && counts[c] > 0.3 * total) return c;
  }
  return -1;
}

function buildRuns(pattern) {
  const { width: w, height: h, cells } = pattern;
  const byColour = new Map();
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      const c = cells[y * w + x];
      if (c < 0) {
        x++;
        continue;
      }
      const x0 = x;
      while (x + 1 < w && cells[y * w + x + 1] === c) x++;
      if (!byColour.has(c)) byColour.set(c, new Array(h));
      const rows = byColour.get(c);
      (rows[y] ??= []).push({ y, x0, x1: x });
      x++;
    }
  }
  return byColour;
}

function splitRun(run, maxLen) {
  const out = [];
  for (let x = run.x0; x <= run.x1; x += maxLen) {
    out.push({ y: run.y, x0: x, x1: Math.min(run.x1, x + maxLen - 1) });
  }
  return out;
}

// True when every sampled point on the line lies on a stitched cell.
function lineCovered(pattern, from, to) {
  const { width: w, height: h, cells } = pattern;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const n = Math.ceil(Math.hypot(dx, dy) / SAMPLE_STEP);
  for (let i = 1; i < n; i++) {
    const px = from[0] + (dx * i) / n;
    const py = from[1] + (dy * i) / n;
    const cx = Math.min(w - 1, Math.max(0, Math.floor(px)));
    const cy = Math.min(h - 1, Math.max(0, Math.floor(py)));
    if (cells[cy * w + cx] < 0) return false;
  }
  return true;
}

// ------------------------------------------------------------ one colour

function planColour(ctx, rowsIn, startCell, d2) {
  const { pattern, settings: s, nmax, pitchCm } = ctx;
  const { width: w, height: h } = pattern;
  const flip = s.topLeg === '/';
  const capacityOk = (units) => units * pitchCm * SLACK <= s.cutLengthCm - TAIL_CM;

  // Split runs: at the start cell, then by thread capacity.
  const rows = new Array(h);
  let remaining = 0;
  for (let y = 0; y < h; y++) {
    if (!rowsIn[y]) continue;
    const list = [];
    for (const run of rowsIn[y]) {
      let parts = [run];
      if (startCell && y === startCell[1] && run.x0 < startCell[0] && startCell[0] <= run.x1) {
        parts = [
          { y, x0: run.x0, x1: startCell[0] - 1 },
          { y, x0: startCell[0], x1: run.x1 },
        ];
      }
      for (const part of parts) list.push(...splitRun(part, nmax));
    }
    rows[y] = list;
    remaining += list.length;
  }

  const remove = (run) => {
    const list = rows[run.y];
    list.splice(list.indexOf(run), 1);
    remaining--;
  };

  const option = (run, needle) => {
    const a = startHole(run, 1, flip);
    const b = startHole(run, -1, flip);
    const da = (a[0] - needle[0]) ** 2 + (a[1] - needle[1]) ** 2;
    const db = (b[0] - needle[0]) ** 2 + (b[1] - needle[1]) ** 2;
    return db < da ? { run, dir: -1, d2: db, hole: b } : { run, dir: 1, d2: da, hole: a };
  };
  const better = (a, b) =>
    a.d2 < b.d2 || (a.d2 === b.d2 && (a.run.y < b.run.y || (a.run.y === b.run.y && a.run.x0 < b.run.x0)));

  // First run.
  let cur;
  let dir;
  if (startCell) {
    cur = rows[startCell[1]].find((r) => r.x0 === startCell[0]);
    dir = 1;
  } else {
    let bestD = Infinity;
    let bestCell = null;
    for (let y = 0; y < h; y++) {
      for (const run of rows[y] ?? []) {
        for (let x = run.x0; x <= run.x1; x++) {
          const d = d2[y * w + x];
          if (d < bestD) {
            bestD = d;
            cur = run;
            bestCell = x;
          }
        }
      }
    }
    dir = bestCell - cur.x0 <= cur.x1 - bestCell ? 1 : -1;
  }
  remove(cur);

  const record = (run, d) => ({ y: run.y, x0: run.x0, x1: run.x1, dir: d, method: runLength(run) === 1 ? 'english' : 'danish' });
  const cellsAt = (run, d) => {
    const first = d > 0 ? run.x0 : run.x1;
    return [first, run.y];
  };
  const newThread = (run, d) => {
    const n = runLength(run);
    return { runs: [record(run, d)], carries: [], front: runFront(n), back: runBack(n), stitches: n, startRun: run, startDir: d };
  };
  const finish = (t, lastRun, lastDir) => ({
    runs: t.runs,
    carries: t.carries,
    startCell: cellsAt(t.startRun, t.startDir),
    endCell: cellsAt(lastRun, lastDir),
    stitches: t.stitches,
    pathUnits: { front: t.front, back: t.back },
  });

  // Rank of the best contiguous continuation after working `run` in direction d:
  // 0 same row, 1 row below, 2 row above, 3 none. Used to pick the direction of a
  // run that has no needle position (the start of a thread length).
  const continuation = (run, d) => {
    const needle = endHole(run, d, flip);
    const order = [0, 1, -1];
    for (let k = 0; k < order.length; k++) {
      const list = rows[run.y + order[k]];
      if (!list) continue;
      for (const other of list) {
        if (other.x1 < run.x0 - 1 || other.x0 > run.x1 + 1) continue;
        if (option(other, needle).d2 <= CONTIGUOUS_D2) return k;
      }
    }
    return 3;
  };
  const startDir = (run, preferred) => (continuation(run, -preferred) < continuation(run, preferred) ? -preferred : preferred);
  if (!startCell) dir = startDir(cur, dir);

  const findNext = (needle) => {
    // Contiguous move: same row (split pieces), row below, row above.
    for (const dy of [0, 1, -1]) {
      const list = rows[cur.y + dy];
      if (!list) continue;
      let best = null;
      for (const run of list) {
        if (run.x1 < cur.x0 - 1 || run.x0 > cur.x1 + 1) continue;
        const o = option(run, needle);
        if (o.d2 > CONTIGUOUS_D2) continue;
        if (!best || better(o, best)) best = o;
      }
      if (best) return best;
    }
    // Otherwise the nearest run, searching rows outward from the needle.
    let best = null;
    const hy = needle[1];
    for (let d = 0; d <= h + 1; d++) {
      if (best && d * d > best.d2) break;
      for (const r of [hy + d, hy - 1 - d]) {
        const list = rows[r];
        if (!list) continue;
        for (const run of list) {
          const o = option(run, needle);
          if (!best || better(o, best)) best = o;
        }
      }
    }
    return best;
  };

  // Largest k < n whose k-stitch run fits on thread `th` after a carry of length `len`.
  const fitCount = (th, len, n) => {
    for (let k = n - 1; k >= MIN_SPLIT; k--) {
      if (capacityOk(th.front + th.back + len + runUnits(k))) return k;
    }
    return 0;
  };

  const threads = [];
  let t = newThread(cur, dir);
  let k = 0;
  while (remaining > 0) {
    const needle = endHole(cur, dir, flip);
    const next = findNext(needle);
    const len = Math.sqrt(next.d2);
    const n = runLength(next.run);
    const carry = len <= CONTIGUOUS || (len <= s.maxCarry && lineCovered(pattern, needle, next.hole));
    remove(next.run);
    if (carry && capacityOk(t.front + t.back + len + runUnits(n))) {
      t.carries.push({ fromHole: needle, toHole: next.hole, length: len });
      t.runs.push(record(next.run, next.dir));
      t.front += runFront(n);
      t.back += runBack(n) + len;
      t.stitches += n;
    } else if (carry && (k = fitCount(t, len, n)) >= MIN_SPLIT) {
      // Use up the thread: stitch the first k cells, then continue the rest on a new thread.
      const head = next.dir > 0 ? { y: next.run.y, x0: next.run.x0, x1: next.run.x0 + k - 1 } : { y: next.run.y, x0: next.run.x1 - k + 1, x1: next.run.x1 };
      const tail = next.dir > 0 ? { y: next.run.y, x0: next.run.x0 + k, x1: next.run.x1 } : { y: next.run.y, x0: next.run.x0, x1: next.run.x1 - k };
      t.carries.push({ fromHole: needle, toHole: next.hole, length: len });
      t.runs.push(record(head, next.dir));
      t.front += runFront(k);
      t.back += runBack(k) + len;
      t.stitches += k;
      threads.push(finish(t, head, next.dir));
      const list = rows[tail.y];
      let at = 0;
      while (at < list.length && list[at].x0 < tail.x0) at++;
      list.splice(at, 0, tail);
      remaining++;
      const o = option(tail, endHole(head, next.dir, flip));
      remove(tail);
      // The new thread may start at either end; take the end that leaves the needle nearest the next run.
      const reach = (d) => {
        cur = tail;
        const found = remaining > 0 ? findNext(endHole(tail, d, flip)) : null;
        return found ? found.d2 : Infinity;
      };
      const ra = reach(o.dir);
      const rb = reach(-o.dir);
      const tailDir = rb < ra ? -o.dir : ra < rb ? o.dir : startDir(tail, o.dir);
      t = newThread(tail, tailDir);
      next.run = tail;
      next.dir = tailDir;
    } else {
      threads.push(finish(t, cur, dir));
      next.dir = startDir(next.run, next.dir);
      t = newThread(next.run, next.dir);
    }
    cur = next.run;
    dir = next.dir;
  }
  threads.push(finish(t, cur, dir));
  return threads;
}

// ------------------------------------------------------------------ the plan

export function planStitchPath(pattern, userSettings = {}) {
  const settings = normalise(userSettings);
  const { width: w, height: h, cells, palette } = pattern;
  const pitchCm = 2.54 / settings.fabricCount;
  const counts = new Array(palette.length).fill(0);
  let total = 0;
  for (let i = 0; i < cells.length; i++) {
    if (cells[i] >= 0) {
      counts[cells[i]]++;
      total++;
    }
  }
  const empty = { settings, colours: [], totals: { stitches: 0, threads: 0, longestCarry: 0 }, startCell: null };
  if (total === 0) return empty;

  const startCell = findStartCell(pattern, settings.start);
  const background = findBackground(pattern, counts, total);
  const runs = buildRuns(pattern);
  const capacityUnits = (settings.cutLengthCm - TAIL_CM) / (pitchCm * SLACK);
  const nmax = Math.max(1, Math.floor((capacityUnits + 1) / (2 * SQRT2 + 2)));
  const ctx = { pattern, settings, nmax, pitchCm };

  const left = new Set();
  counts.forEach((n, c) => n > 0 && left.add(c));
  const lightness = (c) => palette[c].lab[0];
  const planned = new Uint8Array(w * h);
  const colours = [];
  let totalThreads = 0;
  let longestCarry = 0;

  let colour = cells[startCell[1] * w + startCell[0]];
  let d2 = null;
  for (;;) {
    const threads = planColour(ctx, runs.get(colour), colours.length === 0 ? startCell : null, d2);
    colours.push({ paletteIndex: colour, stitches: counts[colour], threads });
    for (const t of threads) {
      totalThreads++;
      for (const c of t.carries) longestCarry = Math.max(longestCarry, c.length);
    }
    left.delete(colour);
    if (left.size === 0) break;
    for (let i = 0; i < cells.length; i++) if (cells[i] === colour) planned[i] = 1;
    d2 = distanceSquared(planned, w, h);

    // Nearest planned cell for each remaining colour.
    const near = new Map();
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i];
      if (c < 0 || !left.has(c)) continue;
      if (!(near.get(c) <= d2[i])) near.set(c, d2[i]);
    }
    let pool = [...left].filter((c) => c !== background);
    if (pool.length === 0) pool = [...left];
    const touching = pool.filter((c) => near.get(c) <= 2);
    const byDark = (a, b) => lightness(a) - lightness(b) || a - b;
    if (touching.length > 0) {
      colour = touching.sort(byDark)[0];
    } else {
      pool.sort((a, b) => near.get(a) - near.get(b) || byDark(a, b));
      colour = pool[0];
    }
  }

  return { settings, colours, totals: { stitches: total, threads: totalThreads, longestCarry }, startCell };
}

// Progress table for the instruction page and the SPA Order view.
// Values are stored already rounded: share and thread percentComplete to 1
// decimal, step percentComplete to a whole percent. They are computed from
// integer counts, so the last step is exactly 100. Empty plan -> [].
export function progressTable(plan) {
  const total = plan && plan.totals ? plan.totals.stitches : 0;
  if (!plan || !plan.colours || plan.colours.length === 0 || !(total > 0)) return [];
  const round1 = (v) => Math.round(v * 10) / 10;
  let done = 0;
  return plan.colours.map((colour, colourIndex) => {
    const threads = colour.threads.map((thread) => {
      done += thread.stitches;
      return {
        stitches: thread.stitches,
        cumulativeStitches: done,
        percentComplete: round1((done * 100) / total),
      };
    });
    return {
      colourIndex,
      paletteIndex: colour.paletteIndex,
      stitches: colour.stitches,
      share: round1((colour.stitches * 100) / total),
      cumulativeStitches: done,
      percentComplete: Math.round((done * 100) / total),
      threads,
    };
  });
}
