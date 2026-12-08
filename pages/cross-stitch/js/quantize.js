// Image samples to base pattern. Pure functions, no DOM.
//
// Input `samples` (what js/raster.js must produce):
//   { data: Uint8ClampedArray (RGBA, row-major, length = width*S * height*S * 4),
//     S: integer supersample factor,
//     width, height: grid size in stitches }
// Sample (sx, sy) belongs to cell (floor(sx/S), floor(sy/S)). The canvas has
// width*S columns and height*S rows. (A `Uint8Array` or plain RGBA array also works.)
//
// Options (all optional, defaults shown):
//   { shape:'rectangle'|'ellipse', background:'transparent'|'auto'|'colour', backgroundColour:'#rrggbb', tolerance:8,
//     matching:'closest'|'vivid',
//     maxColours:8, edges:'crisp'|'smooth', dither:false, minCluster:2,
//     tidySmallShapes:true }   (tidySmallShapes applies to crisp edges only)
import { hexToRgb, rgbToLab, deltaE2000, nearestDmc } from './color.js';
import { assignSymbols } from './symbols.js';

export const DEFAULTS = {
  shape: 'rectangle',
  background: 'transparent',
  tolerance: 8,
  maxColours: 8,
  edges: 'crisp',
  dither: false,
  minCluster: 2,
  tidySmallShapes: true,
  matching: 'closest',
};

const SEED = 0x5eed1234;
const MAX_KMEANS_SAMPLES = 20000;
const KMEANS_ITERATIONS = 30;
const THREAD_CANDIDATES = 60;

// Seeded PRNG (mulberry32). Returns floats in [0, 1).
export function makeRng(seed = SEED) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dist2(a, b) {
  const l = a[0] - b[0];
  const x = a[1] - b[1];
  const y = a[2] - b[2];
  return l * l + x * x + y * y;
}

// Cached rgb -> Lab, keyed by packed colour.
function makeLabCache() {
  const cache = new Map();
  return (r, g, b) => {
    const key = (r << 16) | (g << 8) | b;
    let lab = cache.get(key);
    if (!lab) {
      lab = rgbToLab(r, g, b);
      cache.set(key, lab);
    }
    return lab;
  };
}

// Most common colour among the four corner regions, as a Lab value, or null.
function findBackground(data, W, H, S, labOf) {
  const rw = Math.max(1, Math.round(W * 0.1));
  const rh = Math.max(1, Math.round(H * 0.1));
  const bins = new Map();
  const corners = [[0, 0], [W - rw, 0], [0, H - rh], [W - rw, H - rh]];
  for (const [x0, y0] of corners) {
    for (let y = y0; y < y0 + rh; y++) {
      for (let x = x0; x < x0 + rw; x++) {
        const i = (y * W + x) * 4;
        if (data[i + 3] < 128) continue;
        const key = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
        const bin = bins.get(key) || { n: 0, r: 0, g: 0, b: 0 };
        bin.n++;
        bin.r += data[i];
        bin.g += data[i + 1];
        bin.b += data[i + 2];
        bins.set(key, bin);
      }
    }
  }
  let best = null;
  for (const bin of bins.values()) if (!best || bin.n > best.n) best = bin;
  if (!best) return null;
  return labOf(Math.round(best.r / best.n), Math.round(best.g / best.n), Math.round(best.b / best.n));
}

// Returns Uint8Array, 1 when the sample is opaque and not background.
function opaqueMask(data, W, H, S, opts, labOf) {
  const n = W * H;
  const mask = new Uint8Array(n);
  let bg = null;
  if (opts.background === 'auto') bg = findBackground(data, W, H, S, labOf);
  else if (opts.background === 'colour' && opts.backgroundColour) {
    const rgb = hexToRgb(opts.backgroundColour);
    if (rgb) bg = labOf(rgb[0], rgb[1], rgb[2]);
  }
  const bgCache = new Map();
  for (let p = 0; p < n; p++) {
    const i = p * 4;
    if (data[i + 3] < 128) continue;
    if (bg) {
      const key = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2];
      let isBg = bgCache.get(key);
      if (isBg === undefined) {
        isBg = deltaE2000(labOf(data[i], data[i + 1], data[i + 2]), bg) <= opts.tolerance;
        bgCache.set(key, isBg);
      }
      if (isBg) continue;
    }
    mask[p] = 1;
  }
  return mask;
}

// k-means with k-means++ seeding on Lab points (array of [L,a,b]). Returns centroids.
export function kmeans(points, k, rng) {
  const n = points.length;
  k = Math.min(k, n);
  if (k <= 0) return [];
  const cent = [points[Math.floor(rng() * n)].slice()];
  const d = new Float64Array(n).fill(Infinity);
  while (cent.length < k) {
    const last = cent[cent.length - 1];
    let total = 0;
    for (let i = 0; i < n; i++) {
      const v = dist2(points[i], last);
      if (v < d[i]) d[i] = v;
      total += d[i];
    }
    if (total === 0) break;
    let r = rng() * total;
    let pick = n - 1;
    for (let i = 0; i < n; i++) {
      r -= d[i];
      if (r < 0) { pick = i; break; }
    }
    cent.push(points[pick].slice());
  }
  const assign = new Int32Array(n).fill(-1);
  for (let it = 0; it < KMEANS_ITERATIONS; it++) {
    let changed = false;
    const sums = cent.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < n; i++) {
      let best = 0;
      let bd = Infinity;
      for (let c = 0; c < cent.length; c++) {
        const v = dist2(points[i], cent[c]);
        if (v < bd) { bd = v; best = c; }
      }
      if (assign[i] !== best) { assign[i] = best; changed = true; }
      const s = sums[best];
      s[0] += points[i][0]; s[1] += points[i][1]; s[2] += points[i][2]; s[3]++;
    }
    for (let c = 0; c < cent.length; c++) {
      const s = sums[c];
      if (s[3]) cent[c] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]];
    }
    if (!changed) break;
  }
  return cent;
}

// Pick a DMC thread from candidates (each {deltaE, lab, ...}, deltaE measured against `lab`).
// 'closest': among those within `window` of the best CIEDE2000 distance, the smallest
// hue-and-chroma error (Euclidean distance in the a*, b* plane). Ties go to the lower deltaE.
// 'vivid': among those within VIVID_WINDOW of the best, the lowest of
// deltaE + 0.5 * max(0, source chroma - thread chroma). DMC has gaps, so the closest thread
// can be greyer than the source.
const VIVID_WINDOW = 4;
export function chooseThread(lab, candidates, window = 2.0, matching = 'closest') {
  let best = Infinity;
  for (const c of candidates) if (c.deltaE < best) best = c.deltaE;
  let pick = null;
  let pickScore = Infinity;
  const vivid = matching === 'vivid';
  const srcChroma = Math.hypot(lab[1], lab[2]);
  for (const c of candidates) {
    if (c.deltaE > best + (vivid ? VIVID_WINDOW : window)) continue;
    const score = vivid
      ? c.deltaE + 0.5 * Math.max(0, srcChroma - Math.hypot(c.lab[1], c.lab[2]))
      : Math.hypot(c.lab[1] - lab[1], c.lab[2] - lab[2]);
    if (!pick || score < pickScore - 1e-9 || (Math.abs(score - pickScore) <= 1e-9 && c.deltaE < pick.deltaE)) {
      pick = c;
      pickScore = score;
    }
  }
  return pick;
}

// Represent each k-means cluster by its most frequent source colour instead of its mean.
// The mean is pulled toward grey by anti-aliased edge samples. Samples are binned to 5 bits
// per channel; the fullest bin wins (the first one met when counts tie), and its mean is used.
function dominantColours(chosen, data, points, cents, labOf) {
  const bins = cents.map(() => new Map());
  for (let i = 0; i < points.length; i++) {
    let best = 0;
    let bd = Infinity;
    for (let c = 0; c < cents.length; c++) {
      const v = dist2(points[i], cents[c]);
      if (v < bd) { bd = v; best = c; }
    }
    const p = chosen[i] * 4;
    const key = ((data[p] >> 3) << 10) | ((data[p + 1] >> 3) << 5) | (data[p + 2] >> 3);
    const map = bins[best];
    let bin = map.get(key);
    if (!bin) { bin = { n: 0, r: 0, g: 0, b: 0 }; map.set(key, bin); }
    bin.n++;
    bin.r += data[p];
    bin.g += data[p + 1];
    bin.b += data[p + 2];
  }
  return cents.map((cent, c) => {
    let top = null;
    for (const bin of bins[c].values()) if (!top || bin.n > top.n) top = bin;
    if (!top) return cent;
    return labOf(Math.round(top.r / top.n), Math.round(top.g / top.n), Math.round(top.b / top.n));
  });
}

// Choose palette: DMC entries {code,name,hex,rgb,lab}, merged by code.
function selectPalette(data, mask, opts, labOf) {
  const opaque = [];
  for (let p = 0; p < mask.length; p++) if (mask[p]) opaque.push(p);
  if (!opaque.length) return [];
  const rng = makeRng();
  let chosen = opaque;
  if (opaque.length > MAX_KMEANS_SAMPLES) {
    // Partial Fisher-Yates shuffle with the seeded PRNG.
    const idx = Uint32Array.from(opaque);
    for (let i = 0; i < MAX_KMEANS_SAMPLES; i++) {
      const j = i + Math.floor(rng() * (idx.length - i));
      const t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    chosen = idx.subarray(0, MAX_KMEANS_SAMPLES);
  }
  const points = Array.from(chosen, (p) => labOf(data[p * 4], data[p * 4 + 1], data[p * 4 + 2]));
  const cents = kmeans(points, opts.maxColours, rng);
  const reps = opts.edges === 'smooth' ? cents : dominantColours(chosen, data, points, cents, labOf);
  const byCode = new Map();
  for (const c of reps) {
    const m = chooseThread(c, nearestDmc(c, THREAD_CANDIDATES), 2.0, opts.matching);
    if (!byCode.has(m.code)) {
      byCode.set(m.code, { code: m.code, name: m.name, hex: m.hex, rgb: hexToRgb(m.hex), lab: m.lab });
    }
  }
  return [...byCode.values()];
}

function nearestIndex(lab, palette) {
  let best = 0;
  let bd = Infinity;
  for (let i = 0; i < palette.length; i++) {
    const v = dist2(lab, palette[i].lab);
    if (v < bd) { bd = v; best = i; }
  }
  return best;
}

function insideShape(x, y, w, h, shape) {
  if (shape !== 'ellipse') return true;
  const dx = (x + 0.5 - w / 2) / (w / 2);
  const dy = (y + 0.5 - h / 2) / (h / 2);
  return dx * dx + dy * dy <= 1;
}

// Palette index of each sample (-1 where the sample is not opaque).
function labelSamples(data, mask, palette, labOf) {
  const labels = new Int16Array(mask.length).fill(-1);
  const near = new Map();
  for (let p = 0; p < mask.length; p++) {
    if (!mask[p]) continue;
    const key = (data[p * 4] << 16) | (data[p * 4 + 1] << 8) | data[p * 4 + 2];
    let idx = near.get(key);
    if (idx === undefined) {
      idx = nearestIndex(labOf(data[p * 4], data[p * 4 + 1], data[p * 4 + 2]), palette);
      near.set(key, idx);
    }
    labels[p] = idx;
  }
  return labels;
}

// Each cell takes the most common label among its samples.
function assignCrisp(labels, mask, palette, w, h, S) {
  const cells = new Int16Array(w * h).fill(-1);
  const W = w * S;
  const counts = new Int32Array(palette.length);
  for (let cy = 0; cy < h; cy++) {
    for (let cx = 0; cx < w; cx++) {
      counts.fill(0);
      let opaque = 0;
      for (let sy = cy * S; sy < cy * S + S; sy++) {
        for (let sx = cx * S; sx < cx * S + S; sx++) {
          const p = sy * W + sx;
          if (!mask[p]) continue;
          opaque++;
          counts[labels[p]]++;
        }
      }
      if (opaque * 2 < S * S) continue;
      let best = 0;
      for (let i = 1; i < counts.length; i++) if (counts[i] > counts[best]) best = i;
      cells[cy * w + cx] = best;
    }
  }
  return cells;
}

// ---- Small round shapes -------------------------------------------------------------
// A small round shape (a rivet, a pupil) is rasterised differently depending on where it falls
// against the stitch grid, so each one comes out lopsided. Each such shape is found on the
// per-sample label map and redrawn as an axis-aligned ellipse template. Every template is
// symmetric under left-right and top-bottom mirror; a true circle is also symmetric under
// 90-degree rotation.
const SHAPE = { minArea: 2, maxArea: 50, maxSide: 8, minAspect: 0.5, maxAspect: 2.0, minFill: 0.62, maxFill: 0.92 };

// Cells whose centre is inside the ellipse at (sx, sy) with semi-axes rx, ry, as [x, y] pairs.
// When none is, the cell at (sx, sy).
function ellipseTemplate(sx, sy, rx, ry) {
  const cells = [];
  const x0 = Math.floor(sx - rx - 1), x1 = Math.ceil(sx + rx + 1);
  const y0 = Math.floor(sy - ry - 1), y1 = Math.ceil(sy + ry + 1);
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = (x + 0.5 - sx) / rx, dy = (y + 0.5 - sy) / ry;
      if (dx * dx + dy * dy <= 1 + 1e-9) cells.push([x, y]);
    }
  }
  if (!cells.length) cells.push([Math.floor(sx), Math.floor(sy)]);
  return cells;
}

// The cells for an ellipse of area a (cells) with bounding box bw by bh (cells), centroid
// (cx, cy). Each axis centre snaps to a cell centre or a cell boundary. Lowest
// |cells - a| + 2 * distance wins; ties prefer cell-centre snapping.
export function snapEllipse(cx, cy, a, bw, bh) {
  const rx0 = bw / 2, ry0 = bh / 2;
  const k = Math.sqrt(a / (Math.PI * rx0 * ry0));
  let rx = rx0 * k, ry = ry0 * k;
  const round = Math.abs(rx - ry) < 0.25;
  if (round) rx = ry = (rx + ry) / 2;
  const xs = [Math.round(cx - 0.5) + 0.5, Math.round(cx)];
  const ys = [Math.round(cy - 0.5) + 0.5, Math.round(cy)];
  let best = null, bestScore = Infinity;
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      if (round && i !== j) continue; // keeps a circle 90-degree symmetric
      const t = ellipseTemplate(xs[i], ys[j], rx, ry);
      // A template that fills its whole bounding box (3 by 3 or larger) is a rectangle
      // with square corners. It does not look round, so it scores worse.
      let tx0 = Infinity, tx1 = -Infinity, ty0 = Infinity, ty1 = -Infinity;
      for (const [x, y] of t) { tx0 = Math.min(tx0, x); tx1 = Math.max(tx1, x); ty0 = Math.min(ty0, y); ty1 = Math.max(ty1, y); }
      const tw = tx1 - tx0 + 1, th = ty1 - ty0 + 1;
      const boxy = tw >= 3 && th >= 3 && t.length === tw * th ? 2 : 0;
      // A clearly taller (or wider) shape must stay taller (or wider).
      const flat = (bh - bw >= 0.5 && th <= tw) || (bw - bh >= 0.5 && tw <= th) ? 3 : 0;
      const score = Math.abs(t.length - a) + 2 * Math.hypot(xs[i] - cx, ys[j] - cy) + boxy + flat;
      if (score < bestScore - 1e-12) { best = t; bestScore = score; }
    }
  }
  return best;
}

// Find components of equal label on the sample map that look like small discs.
function findSmallShapes(labels, W, H, S, nLabels) {
  const N = W * H;
  const w = W / S;
  const seen = new Uint8Array(N);
  const queue = new Int32Array(N);
  const found = [];
  const minN = SHAPE.minArea * S * S;
  const maxN = SHAPE.maxArea * S * S;
  const maxSide = SHAPE.maxSide * S;
  for (let p0 = 0; p0 < N; p0++) {
    const L = labels[p0];
    if (L < 0 || seen[p0]) continue;
    let head = 0, tail = 0;
    queue[tail++] = p0;
    seen[p0] = 1;
    let x0 = W, x1 = -1, y0 = H, y1 = -1, open = false;
    while (head < tail) {
      const p = queue[head++];
      const x = p % W, y = (p - x) / W;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
      for (let k = 0; k < 4; k++) {
        let q;
        if (k === 0) q = x > 0 ? p - 1 : -1;
        else if (k === 1) q = x < W - 1 ? p + 1 : -1;
        else if (k === 2) q = y > 0 ? p - W : -1;
        else q = y < H - 1 ? p + W : -1;
        if (q < 0) { open = true; continue; }
        const lq = labels[q];
        if (lq < 0) { open = true; continue; }
        if (lq === L && !seen[q]) { seen[q] = 1; queue[tail++] = q; }
      }
    }
    if (open || tail < minN || tail > maxN) continue;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (bw > maxSide || bh > maxSide) continue;
    const aspect = bw / bh;
    const a = tail / (S * S);
    const fill = tail / (bw * bh);
    if (aspect < SHAPE.minAspect || aspect > SHAPE.maxAspect || fill < SHAPE.minFill || fill > SHAPE.maxFill) continue;
    let sx = 0, sy = 0;
    for (let i = 0; i < tail; i++) {
      const p = queue[i];
      const x = p % W;
      sx += x + 0.5;
      sy += (p - x) / W + 0.5;
    }
    const cx = sx / tail / S, cy = sy / tail / S;
    let rb = 0;
    const footprint = new Set();
    for (let i = 0; i < tail; i++) {
      const p = queue[i];
      const x = p % W, y = (p - x) / W;
      const d = Math.hypot((x + 0.5) / S - cx, (y + 0.5) / S - cy);
      if (d > rb) rb = d;
      footprint.add(Math.floor(y / S) * w + Math.floor(x / S));
    }
    // Most common other label in a ring one cell wide around the bounding circle.
    const tally = new Int32Array(nLabels);
    const rx0 = Math.max(0, Math.floor((cx - rb - 1) * S)), rx1 = Math.min(W - 1, Math.ceil((cx + rb + 1) * S));
    const ry0 = Math.max(0, Math.floor((cy - rb - 1) * S)), ry1 = Math.min(H - 1, Math.ceil((cy + rb + 1) * S));
    for (let y = ry0; y <= ry1; y++) {
      for (let x = rx0; x <= rx1; x++) {
        const l = labels[y * W + x];
        if (l < 0 || l === L) continue;
        const d = Math.hypot((x + 0.5) / S - cx, (y + 0.5) / S - cy);
        if (d >= rb && d <= rb + 1) tally[l]++;
      }
    }
    let surround = -1;
    for (let l = 0; l < nLabels; l++) if (tally[l] > 0 && (surround < 0 || tally[l] > tally[surround])) surround = l;
    if (surround < 0) continue;
    found.push({
      label: L, surround, area: a, footprint,
      box: [Math.floor(x0 / S) - 1, Math.floor(y0 / S) - 1, Math.floor(x1 / S) + 1, Math.floor(y1 / S) + 1],
      template: snapEllipse(cx, cy, a, bw / S, bh / S),
    });
  }
  return found;
}

// Redraw the shapes on the cell grid, largest first. Returns a mask of the template cells.
function applySmallShapes(cells, w, h, shapes) {
  const keep = new Uint8Array(w * h);
  shapes.sort((p, q) => q.area - p.area);
  for (const s of shapes) {
    const [bx0, by0, bx1, by1] = s.box;
    const inBox = (x, y) => x >= Math.max(0, bx0) && x <= Math.min(w - 1, bx1) && y >= Math.max(0, by0) && y <= Math.min(h - 1, by1);
    const stale = [];
    const seen = new Set();
    for (const c of s.footprint) {
      if (cells[c] === s.label) { seen.add(c); stale.push(c); }
    }
    for (let i = 0; i < stale.length; i++) {
      const c = stale[i];
      const x = c % w, y = (c - x) / w;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (!inBox(nx, ny)) continue;
          const m = ny * w + nx;
          if (!seen.has(m) && cells[m] === s.label) { seen.add(m); stale.push(m); }
        }
      }
    }
    for (const c of stale) cells[c] = s.surround;
    for (const [x, y] of s.template) {
      if (x < 0 || y < 0 || x >= w || y >= h || cells[y * w + x] < 0) continue;
      cells[y * w + x] = s.label;
      keep[y * w + x] = 1;
    }
  }
  return keep;
}

function assignSmooth(data, mask, palette, w, h, S, dither, labOf) {
  const cells = new Int16Array(w * h).fill(-1);
  const W = w * S;
  const labs = new Array(w * h).fill(null);
  for (let cy = 0; cy < h; cy++) {
    for (let cx = 0; cx < w; cx++) {
      let opaque = 0, r = 0, g = 0, b = 0;
      for (let sy = cy * S; sy < cy * S + S; sy++) {
        for (let sx = cx * S; sx < cx * S + S; sx++) {
          const p = sy * W + sx;
          if (!mask[p]) continue;
          const a = data[p * 4 + 3] / 255;
          opaque++;
          r += data[p * 4] * a; g += data[p * 4 + 1] * a; b += data[p * 4 + 2] * a;
        }
      }
      if (opaque * 2 < S * S) continue;
      let wsum = 0;
      // Alpha-weighted mean: recompute the weight total.
      for (let sy = cy * S; sy < cy * S + S; sy++) {
        for (let sx = cx * S; sx < cx * S + S; sx++) {
          const p = sy * W + sx;
          if (mask[p]) wsum += data[p * 4 + 3] / 255;
        }
      }
      labs[cy * w + cx] = labOf(Math.round(r / wsum), Math.round(g / wsum), Math.round(b / wsum)).slice();
    }
  }
  const spread = (x, y, err, f) => {
    if (x < 0 || x >= w || y >= h) return;
    const t = labs[y * w + x];
    if (!t) return;
    t[0] += err[0] * f; t[1] += err[1] * f; t[2] += err[2] * f;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const lab = labs[y * w + x];
      if (!lab) continue;
      const idx = nearestIndex(lab, palette);
      cells[y * w + x] = idx;
      if (!dither) continue;
      const pl = palette[idx].lab;
      const err = [lab[0] - pl[0], lab[1] - pl[1], lab[2] - pl[2]];
      spread(x + 1, y, err, 7 / 16);
      spread(x - 1, y + 1, err, 3 / 16);
      spread(x, y + 1, err, 5 / 16);
      spread(x + 1, y + 1, err, 1 / 16);
    }
  }
  return cells;
}

// Confetti removal. See spec section 4 step 6.
// `keep` (optional, 1 per cell) marks cells that must not change. A group holding one is left alone.
export function removeConfetti(cells, w, h, minCluster, keep) {
  if (minCluster < 2) return cells;
  for (let pass = 0; pass < 3; pass++) {
    const seen = new Uint8Array(w * h);
    const groups = [];
    for (let s = 0; s < w * h; s++) {
      if (seen[s] || cells[s] < 0) continue;
      const v = cells[s];
      const group = [s];
      seen[s] = 1;
      for (let q = 0; q < group.length; q++) {
        const p = group[q];
        const x = p % w, y = (p - x) / w;
        const nb = [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y > 0 ? p - w : -1, y < h - 1 ? p + w : -1];
        for (const m of nb) {
          if (m >= 0 && !seen[m] && cells[m] === v) { seen[m] = 1; group.push(m); }
        }
      }
      if (group.length < minCluster && !(keep && group.some((p) => keep[p]))) groups.push(group);
    }
    if (!groups.length) break;
    groups.sort((a, b) => a.length - b.length);
    for (const group of groups) {
      const inGroup = new Set(group);
      const tally = new Map();
      for (const p of group) {
        const x = p % w, y = (p - x) / w;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if ((!dx && !dy) || nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const m = ny * w + nx;
            if (inGroup.has(m)) continue;
            tally.set(cells[m], (tally.get(cells[m]) || 0) + 1);
          }
        }
      }
      let best = null;
      for (const [val, c] of tally) {
        if (best === null || c > tally.get(best) || (c === tally.get(best) && val < best)) best = val;
      }
      if (best === null) continue;
      for (const p of group) cells[p] = best;
    }
  }
  return cells;
}

// Drop unused entries, order by stitch count (most first), assign symbols.
function compact(cells, palette, w, h) {
  const counts = new Array(palette.length).fill(0);
  for (const v of cells) if (v >= 0) counts[v]++;
  const order = counts.map((c, i) => i).filter((i) => counts[i] > 0)
    .sort((a, b) => counts[b] - counts[a] || a - b);
  const remap = new Int16Array(palette.length).fill(-1);
  order.forEach((old, i) => { remap[old] = i; });
  for (let i = 0; i < cells.length; i++) if (cells[i] >= 0) cells[i] = remap[cells[i]];
  const pal = order.map((i) => ({ ...palette[i] }));
  const symbols = assignSymbols(pal);
  pal.forEach((p, i) => { p.symbol = symbols[i]; });
  return { width: w, height: h, cells, palette: pal };
}

// quantize(samples, options) -> Pattern { width, height, cells, palette }
export function quantize(samples, options = {}) {
  const opts = { ...DEFAULTS, ...options };
  const { data, S, width: w, height: h } = samples;
  const W = w * S, H = h * S;
  const labOf = makeLabCache();
  const mask = opaqueMask(data, W, H, S, opts, labOf);
  const palette = selectPalette(data, mask, opts, labOf);
  let cells;
  let keep = null;
  if (!palette.length) cells = new Int16Array(w * h).fill(-1);
  else if (opts.edges === 'smooth') cells = assignSmooth(data, mask, palette, w, h, S, opts.dither, labOf);
  else {
    const labels = labelSamples(data, mask, palette, labOf);
    cells = assignCrisp(labels, mask, palette, w, h, S);
    if (opts.tidySmallShapes) keep = applySmallShapes(cells, w, h, findSmallShapes(labels, W, H, S, palette.length));
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) if (!insideShape(x, y, w, h, opts.shape)) cells[y * w + x] = -1;
  }
  removeConfetti(cells, w, h, opts.minCluster, keep);
  return compact(cells, palette, w, h);
}
