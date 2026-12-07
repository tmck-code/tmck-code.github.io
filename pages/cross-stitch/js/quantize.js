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
//   { shape:'rectangle'|'ellipse', background:'transparent'|'auto', tolerance:8,
//     maxColours:8, edges:'crisp'|'smooth', dither:false, minCluster:2 }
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
};

const SEED = 0x5eed1234;
const MAX_KMEANS_SAMPLES = 20000;
const KMEANS_ITERATIONS = 30;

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
  const bg = opts.background === 'auto' ? findBackground(data, W, H, S, labOf) : null;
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
  const byCode = new Map();
  for (const c of cents) {
    const m = nearestDmc(c, 1)[0];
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

function assignCrisp(data, mask, palette, w, h, S, labOf) {
  const cells = new Int16Array(w * h).fill(-1);
  const W = w * S;
  const near = new Map();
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
          const key = (data[p * 4] << 16) | (data[p * 4 + 1] << 8) | data[p * 4 + 2];
          let idx = near.get(key);
          if (idx === undefined) {
            idx = nearestIndex(labOf(data[p * 4], data[p * 4 + 1], data[p * 4 + 2]), palette);
            near.set(key, idx);
          }
          counts[idx]++;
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
export function removeConfetti(cells, w, h, minCluster) {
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
      if (group.length < minCluster) groups.push(group);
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
  if (!palette.length) cells = new Int16Array(w * h).fill(-1);
  else if (opts.edges === 'smooth') cells = assignSmooth(data, mask, palette, w, h, S, opts.dither, labOf);
  else cells = assignCrisp(data, mask, palette, w, h, S, labOf);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) if (!insideShape(x, y, w, h, opts.shape)) cells[y * w + x] = -1;
  }
  removeConfetti(cells, w, h, opts.minCluster);
  return compact(cells, palette, w, h);
}
