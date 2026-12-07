// Pattern model and edits. Pure functions, no DOM, no imports.
//
// Pattern: { width, height, cells: Int16Array, palette: [{code,name,hex,rgb,lab,symbol}] }
// Edits:   { swaps: Map<sourceCode, targetCode|null>, paints: Map<cellIndex, code|null> }
//
// Colour lookup and symbol assignment are injected so this module stays independent:
//   lookup(code) -> palette entry {code,name,hex,rgb,lab} or undefined
//   assignSymbols(palette) -> palette (entries get a `symbol`), in the given order

export function emptyEdits() {
  return { swaps: new Map(), paints: new Map() };
}

export function cloneEdits(edits) {
  return { swaps: new Map(edits.swaps), paints: new Map(edits.paints) };
}

// Follow swap chains (A->B, B->C gives A->C). A cycle stops at the repeated code.
export function resolveCode(code, swaps) {
  const seen = new Set();
  let cur = code;
  while (swaps.has(cur) && !seen.has(cur)) {
    seen.add(cur);
    cur = swaps.get(cur);
    if (cur === null) return null;
  }
  return cur;
}

// Set a swap. A swap to itself clears the swap.
export function setSwap(edits, source, target) {
  const next = cloneEdits(edits);
  if (target === source) next.swaps.delete(source);
  else next.swaps.set(source, target);
  return next;
}

export function removeSwap(edits, source) {
  const next = cloneEdits(edits);
  next.swaps.delete(source);
  return next;
}

// Set one painted cell. code null means unstitched.
export function setPaint(edits, index, code) {
  const next = cloneEdits(edits);
  next.paints.set(index, code);
  return next;
}

export function clearPaints(edits) {
  return { swaps: new Map(edits.swaps), paints: new Map() };
}

// Swaps whose source code is not in the base palette are kept but inactive.
export function activeSwaps(base, edits) {
  const present = new Set(base.palette.map((p) => p.code));
  return [...edits.swaps].filter(([source]) => present.has(source));
}

export function inactiveSwaps(base, edits) {
  const present = new Set(base.palette.map((p) => p.code));
  return [...edits.swaps].filter(([source]) => !present.has(source));
}

// Stitch count per palette index.
export function countStitches(pattern) {
  const counts = new Array(pattern.palette.length).fill(0);
  for (const c of pattern.cells) if (c >= 0) counts[c]++;
  return counts;
}

// Return a new pattern with swaps then paints applied and the palette compacted:
// duplicates merged, unused removed, ordered most stitches first (ties by first
// appearance), symbols reassigned via assignSymbols.
export function applyEdits(base, edits, lookup, assignSymbols) {
  const { width, height } = base;
  const entries = new Map(); // code -> entry
  for (const p of base.palette) entries.set(p.code, p);
  const entryFor = (code) => {
    if (entries.has(code)) return entries.get(code);
    const found = lookup ? lookup(code) : undefined;
    if (!found) throw new Error(`unknown colour code: ${code}`);
    entries.set(code, found);
    return found;
  };

  // Per-cell final code (null = unstitched).
  const codes = new Array(base.cells.length);
  const swaps = edits.swaps;
  for (let i = 0; i < codes.length; i++) {
    const c = base.cells[i];
    codes[i] = c < 0 ? null : resolveCode(base.palette[c].code, swaps);
  }
  for (const [index, code] of edits.paints) {
    if (index < 0 || index >= codes.length) continue;
    codes[index] = code;
  }

  const counts = new Map(); // code -> count, in first-appearance order
  for (const code of codes) {
    if (code !== null) counts.set(code, (counts.get(code) || 0) + 1);
  }
  const order = [...counts.keys()]
    .map((code, first) => ({ code, first, n: counts.get(code) }))
    .sort((a, b) => b.n - a.n || a.first - b.first);

  const indexOf = new Map();
  const palette = order.map((o, i) => {
    indexOf.set(o.code, i);
    const e = entryFor(o.code);
    return { code: e.code, name: e.name, hex: e.hex, rgb: e.rgb, lab: e.lab, symbol: undefined };
  });
  const assigned = assignSymbols ? assignSymbols(palette) : palette;

  const cells = new Int16Array(width * height);
  for (let i = 0; i < codes.length; i++) {
    cells[i] = codes[i] === null ? -1 : indexOf.get(codes[i]);
  }
  return { width, height, cells, palette: assigned };
}
