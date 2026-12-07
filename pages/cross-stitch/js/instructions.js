// Instruction page builder. Pure string building, no DOM.
// buildInstructionsHtml(pattern, plan, estimates, options) -> one self-contained HTML page.

import { progressTable } from './planner.js';
import { FABRICS, getFabric, finishedSize, fabricToCut, hoopSuggestion, DEFAULT_MARGIN_CM } from './thread.js';

export const CHART_PAGE_COLS = 60;
export const CHART_PAGE_ROWS = 80;
export const CHART_OVERLAP = 2;

export const DEFAULT_OPTIONS = Object.freeze({
  title: 'Cross-stitch pattern',
  fabricId: null, // null: the fabric whose stitch count matches the estimates
  strands: null, // null: from the estimates, then the plan settings
  needle: null, // null: from the fabric
  marginCm: DEFAULT_MARGIN_CM,
  shape: 'rect', // 'rect' | 'ellipse'
  chartStyle: 'tint', // 'tint' | 'full' | 'symbols'
  date: '', // optional text shown on the cover
});

const CELL = 10; // chart units per stitch
const CHART_MARGIN = { left: 30, top: 26, right: 14, bottom: 14 };
const CHART_MM_PER_UNIT = 0.3;
const TINT_TOWARD_WHITE = 0.55;
const SYMBOL_FONT = "'DejaVu Sans','Segoe UI Symbol','Arial Unicode MS',Arial,sans-serif";

// ---------- text helpers ----------

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
}

const esc = escapeHtml;

export function formatCount(n) {
  return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

const fixed1 = (x) => (Number(x) || 0).toFixed(1);
const plural = (n, one, many) => `${formatCount(n)} ${n === 1 ? one : many}`;
const num = (x) => String(Math.round(x * 100) / 100);

const QUARTERS = ['', '¼', '½', '¾'];

function formatInches(value) {
  const quarters = Math.round(value * 4);
  const whole = Math.floor(quarters / 4);
  const frac = QUARTERS[quarters % 4];
  if (whole === 0 && frac) return frac;
  return `${whole}${frac}`;
}

// ---------- colour helpers ----------

function safeHex(entry) {
  const hex = entry && typeof entry.hex === 'string' ? entry.hex.trim() : '';
  if (/^#[0-9a-fA-F]{6}$/.test(hex)) return hex.toLowerCase();
  const rgb = entry && entry.rgb;
  if (rgb && rgb.length === 3) return rgbHex(rgb);
  return '#888888';
}

function rgbOf(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

function rgbHex(rgb) {
  return `#${rgb.map((c) => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, '0')).join('')}`;
}

function tintHex(hex) {
  return rgbHex(rgbOf(hex).map((c) => c + (255 - c) * TINT_TOWARD_WHITE));
}

function luminance(hex) {
  const [r, g, b] = rgbOf(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

// ---------- pattern helpers ----------

// Horizontal runs of equal palette index inside a window. Unstitched cells are skipped.
// Returns [y, xStart, xEndExclusive, paletteIndex].
function colourRuns(pattern, x0, y0, x1, y1) {
  const runs = [];
  const { width, cells } = pattern;
  for (let y = y0; y < y1; y++) {
    let x = x0;
    while (x < x1) {
      const idx = cells[y * width + x];
      let end = x + 1;
      while (end < x1 && cells[y * width + end] === idx) end++;
      if (idx >= 0) runs.push([y, x, end, idx]);
      x = end;
    }
  }
  return runs;
}

function pageStarts(size, max, overlap) {
  const starts = [0];
  while (starts[starts.length - 1] + max < size) starts.push(starts[starts.length - 1] + max - overlap);
  return starts;
}

// Chart pages for a design. Each page is at most 60 columns by 80 rows.
// Pages after the first repeat the last 2 columns or rows of the previous page.
export function chartPages(width, height) {
  const xs = pageStarts(width, CHART_PAGE_COLS, CHART_OVERLAP);
  const ys = pageStarts(height, CHART_PAGE_ROWS, CHART_OVERLAP);
  const pages = [];
  ys.forEach((y0, pageRow) => {
    xs.forEach((x0, pageCol) => {
      pages.push({
        index: pages.length,
        pageCol,
        pageRow,
        pageCols: xs.length,
        pageRows: ys.length,
        x0,
        y0,
        x1: Math.min(width, x0 + CHART_PAGE_COLS),
        y1: Math.min(height, y0 + CHART_PAGE_ROWS),
        overlapCols: x0 > 0 ? CHART_OVERLAP : 0,
        overlapRows: y0 > 0 ? CHART_OVERLAP : 0,
      });
    });
  });
  return pages;
}

// ---------- SVG parts ----------

function swatch(hex) {
  return `<span class="swatch" style="background:${hex}"></span>`;
}

function symbolBox(symbol) {
  return `<span class="symbol">${esc(symbol)}</span>`;
}

function coverSvg(pattern, hexes) {
  const { width, height } = pattern;
  const rects = colourRuns(pattern, 0, 0, width, height)
    .map(([y, xs, xe, idx]) => `<rect x="${xs}" y="${y}" width="${xe - xs}" height="1" fill="${hexes[idx]}"/>`)
    .join('');
  const mm = Math.round(Math.min(150, Math.max(60, width * 2)));
  return (
    `<svg class="cover-preview" role="img" aria-label="Colour preview of the design" width="${mm}mm" ` +
    `viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">` +
    `<rect x="0" y="0" width="${width}" height="${height}" fill="#fbfaf4"/>${rects}</svg>`
  );
}

function chartSvg(pattern, hexes, page, chartStyle) {
  const { width, height, cells, palette } = pattern;
  const { x0, y0, x1, y1 } = page;
  const cols = x1 - x0;
  const rows = y1 - y0;
  const w = cols * CELL;
  const h = rows * CELL;
  const totalW = w + CHART_MARGIN.left + CHART_MARGIN.right;
  const totalH = h + CHART_MARGIN.top + CHART_MARGIN.bottom;
  const out = [];

  // Cell backgrounds, one rect per run.
  if (chartStyle !== 'symbols') {
    const fills = hexes.map((hex) => (chartStyle === 'full' ? hex : tintHex(hex)));
    const rects = colourRuns(pattern, x0, y0, x1, y1)
      .map(
        ([y, xs, xe, idx]) =>
          `<rect x="${(xs - x0) * CELL}" y="${(y - y0) * CELL}" width="${(xe - xs) * CELL}" height="${CELL}" fill="${fills[idx]}"/>`,
      )
      .join('');
    out.push(`<g shape-rendering="crispEdges">${rects}</g>`);
  }

  // Symbols. In full colour mode the symbol is white on dark thread and black on light thread.
  const whiteSymbol = hexes.map((hex) => chartStyle === 'full' && luminance(hex) < 0.6);
  const texts = [];
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const idx = cells[y * width + x];
      if (idx < 0) continue;
      const fill = whiteSymbol[idx] ? ' fill="#fff"' : '';
      texts.push(
        `<text x="${(x - x0) * CELL + CELL / 2}" y="${(y - y0) * CELL + CELL / 2}"${fill}>${esc(palette[idx].symbol)}</text>`,
      );
    }
  }
  out.push(
    `<g font-family="${SYMBOL_FONT}" font-size="7.4" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#000">${texts.join('')}</g>`,
  );

  // Shaded overlap repeated from the previous page.
  if (page.overlapCols) out.push(`<rect x="0" y="0" width="${page.overlapCols * CELL}" height="${h}" fill="#000" fill-opacity="0.14"/>`);
  if (page.overlapRows) out.push(`<rect x="0" y="0" width="${w}" height="${page.overlapRows * CELL}" fill="#000" fill-opacity="0.14"/>`);

  // Grid: thin line every stitch, bold line every 10 (counted from the top-left of the whole design).
  let thin = '';
  let bold = '';
  for (let x = x0; x <= x1; x++) {
    const d = `M${(x - x0) * CELL} 0V${h}`;
    if (x % 10 === 0) bold += d;
    else thin += d;
  }
  for (let y = y0; y <= y1; y++) {
    const d = `M0 ${(y - y0) * CELL}H${w}`;
    if (y % 10 === 0) bold += d;
    else thin += d;
  }
  out.push(`<path d="${thin}" fill="none" stroke="#6b6b6b" stroke-width="0.35"/>`);
  if (bold) out.push(`<path d="${bold}" fill="none" stroke="#000" stroke-width="1.1"/>`);
  out.push(`<rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="#000" stroke-width="1.4"/>`);

  // Axis numbers at every 10. The number is the 1-based count of the column or row that ends at the bold line.
  const labels = [];
  for (let x = Math.ceil(x0 / 10) * 10; x <= x1; x += 10) {
    if (x > x0) labels.push(`<text x="${(x - x0) * CELL}" y="-4" text-anchor="middle">${x}</text>`);
  }
  for (let y = Math.ceil(y0 / 10) * 10; y <= y1; y += 10) {
    if (y > y0) labels.push(`<text x="-4" y="${(y - y0) * CELL}" text-anchor="end" dominant-baseline="central">${y}</text>`);
  }
  out.push(`<g font-family="Arial,Helvetica,sans-serif" font-size="7" fill="#000">${labels.join('')}</g>`);

  // Centre arrows on all four edges, when the centre line is on this page.
  const cx = width / 2;
  const cy = height / 2;
  const arrows = [];
  if (cx >= x0 && cx <= x1) {
    const px = (cx - x0) * CELL;
    arrows.push(`<path d="M${px} -13l-4.5 -9h9z"/>`);
    arrows.push(`<path d="M${px} ${h + 3}l-4.5 9h9z"/>`);
  }
  if (cy >= y0 && cy <= y1) {
    const py = (cy - y0) * CELL;
    arrows.push(`<path d="M-19 ${py}l-9 -4.5v9z"/>`);
    arrows.push(`<path d="M${w + 3} ${py}l9 -4.5v9z"/>`);
  }
  if (arrows.length) out.push(`<g class="centre-arrows" fill="#c1121f">${arrows.join('')}</g>`);

  return (
    `<svg class="chart-svg" role="img" aria-label="Chart, columns ${x0 + 1} to ${x1}, rows ${y0 + 1} to ${y1}" ` +
    `width="${num(totalW * CHART_MM_PER_UNIT)}mm" viewBox="0 0 ${totalW} ${totalH}">` +
    `<g transform="translate(${CHART_MARGIN.left} ${CHART_MARGIN.top})">${out.join('')}</g></svg>`
  );
}

function pageMapSvg(pattern, pages, current) {
  const { width, height } = pattern;
  const scale = 26 / Math.max(width, height);
  const rects = pages
    .map((p) => {
      const on = p.index === current.index;
      return (
        `<rect x="${num(p.x0 * scale)}" y="${num(p.y0 * scale)}" width="${num((p.x1 - p.x0) * scale)}" height="${num((p.y1 - p.y0) * scale)}" ` +
        `fill="${on ? '#1f2933' : '#fff'}" fill-opacity="${on ? 1 : 0.6}" stroke="#1f2933" stroke-width="0.4"/>` +
        `<text x="${num(((p.x0 + p.x1) / 2) * scale)}" y="${num(((p.y0 + p.y1) / 2) * scale)}" fill="${on ? '#fff' : '#1f2933'}">${p.index + 1}</text>`
      );
    })
    .join('');
  return (
    `<svg class="page-map" role="img" aria-label="Page map" width="${num(width * scale + 1)}mm" ` +
    `viewBox="-0.5 -0.5 ${num(width * scale + 1)} ${num(height * scale + 1)}">` +
    `<g font-family="Arial,Helvetica,sans-serif" font-size="4" font-weight="700" text-anchor="middle" dominant-baseline="central">${rects}</g></svg>`
  );
}

const runStartX = (run) => (run.dir === -1 ? run.x1 : run.x0);

function routeSvg(pattern, colour, hex) {
  const { width, height } = pattern;
  let own = '';
  let other = '';
  for (const [y, xs, xe, idx] of colourRuns(pattern, 0, 0, width, height)) {
    const d = `M${xs} ${y}h${xe - xs}v1h${xs - xe}z`;
    if (idx === colour.paletteIndex) own += d;
    else other += d;
  }
  const r = Math.max(0.8, Math.min(4, Math.max(width, height) / 40));
  let line = '';
  const markers = [];
  colour.threads.forEach((thread, i) => {
    thread.runs.forEach((run, j) => {
      line += `${j === 0 ? 'M' : 'L'}${runStartX(run) + 0.5} ${run.y + 0.5}`;
    });
    const [sx, sy] = thread.startCell;
    const label = String(i + 1);
    const size = num(r * (label.length > 2 ? 0.8 : 1.15));
    markers.push(
      `<circle cx="${sx + 0.5}" cy="${sy + 0.5}" r="${num(r)}"/>` + `<text x="${sx + 0.5}" y="${sy + 0.5}" font-size="${size}">${label}</text>`,
    );
  });
  const light = luminance(hex) > 0.82;
  const ownStroke = light ? ` stroke="#555" stroke-width="${num(r * 0.08)}"` : '';
  const pad = num(r + 0.5);
  const mm = Math.round(Math.min(95, Math.max(50, width * 2.5)));
  return (
    `<svg class="route" role="img" aria-label="Route diagram" width="${mm}mm" ` +
    `viewBox="${-pad} ${-pad} ${num(width + 2 * pad)} ${num(height + 2 * pad)}">` +
    `<rect x="0" y="0" width="${width}" height="${height}" fill="#fff" stroke="#888" stroke-width="${num(r * 0.1)}"/>` +
    (other ? `<path d="${other}" fill="#dedede"/>` : '') +
    (own ? `<path d="${own}" fill="${hex}"${ownStroke}/>` : '') +
    (line
      ? `<path d="${line}" fill="none" stroke="#fff" stroke-width="${num(r * 0.34)}" stroke-linejoin="round" stroke-opacity="0.85"/>` +
        `<path d="${line}" fill="none" stroke="#111" stroke-width="${num(r * 0.13)}" stroke-linejoin="round"/>`
      : '') +
    `<g font-family="Arial,Helvetica,sans-serif" font-weight="700" text-anchor="middle" dominant-baseline="central">` +
    `<g fill="#fff" stroke="#111" stroke-width="${num(r * 0.14)}">${markers.map((m) => m.slice(0, m.indexOf('<text'))).join('')}</g>` +
    `<g fill="#111">${markers.map((m) => m.slice(m.indexOf('<text'))).join('')}</g></g></svg>`
  );
}

// ---------- sections ----------

function resolveFabric(options, estimates, plan) {
  if (options.fabricId) return getFabric(options.fabricId);
  const count = estimates?.fabricCount ?? plan?.settings?.fabricCount;
  return FABRICS.find((f) => f.stitchCount === count && f.over === 1) ?? getFabric(null);
}

function sizeText(size) {
  return `${fixed1(size.widthCm)} × ${fixed1(size.heightCm)} cm (${formatInches(size.widthIn)} × ${formatInches(size.heightIn)} in)`;
}

function coverSection(ctx) {
  const { pattern, hexes, title, options, totalStitches } = ctx;
  return (
    `<header class="cover">` +
    `<p class="eyebrow">Cross-stitch pattern</p>` +
    `<h1>${esc(title)}</h1>` +
    `<div class="cover-art">${coverSvg(pattern, hexes)}</div>` +
    `<p class="cover-facts">${formatCount(pattern.width)} × ${formatCount(pattern.height)} stitches (width × height)<br>` +
    `${plural(pattern.palette.length, 'colour', 'colours')}, ${plural(totalStitches, 'stitch', 'stitches')}</p>` +
    (options.date ? `<p class="cover-date">${esc(options.date)}</p>` : '') +
    `</header>`
  );
}

function materialsSection(ctx) {
  const { pattern, fabric, strands, needle, options, totalStitches } = ctx;
  const finished = finishedSize(pattern.width, pattern.height, fabric.stitchCount);
  const cut = fabricToCut(pattern.width, pattern.height, fabric.stitchCount, options.marginCm);
  const hoop = hoopSuggestion(pattern.width, pattern.height, fabric.stitchCount);
  const hoopText = hoop.hoopIn === null ? 'No standard hoop is large enough. Frame it flat.' : `${hoop.hoopIn} inch hoop`;
  const rows = [
    ['Fabric', `${fabric.label} (${fabric.stitchCount} stitches per inch)`],
    ['Design size', `${formatCount(pattern.width)} × ${formatCount(pattern.height)} stitches`],
    ['Finished design size', sizeText(finished)],
    ['Fabric piece to cut', `${sizeText(cut)}. This is the design plus ${fixed1(options.marginCm)} cm on every side.`],
    [options.shape === 'ellipse' ? 'Suggested hoop (round design)' : 'Suggested hoop', hoopText],
    ['Strands', `${strands} of the 6 strands of stranded cotton`],
    ['Needle', `Tapestry needle, size ${needle}`],
    ['Colours', formatCount(pattern.palette.length)],
    ['Total stitches', formatCount(totalStitches)],
  ];
  return (
    `<section class="materials"><h2><span class="sec-num">1</span>Materials</h2>` +
    `<table class="facts"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></section>`
  );
}

function keySection(ctx) {
  const { pattern, hexes, estimates, counts, totalStitches } = ctx;
  const byPalette = new Map((estimates?.colours ?? []).map((c) => [c.paletteIndex, c]));
  let metres = 0;
  let skeins = 0;
  const rows = pattern.palette
    .map((entry, i) => {
      const est = byPalette.get(i);
      if (est) {
        metres += est.metres;
        skeins += est.skeins;
      }
      const share = totalStitches ? (counts[i] / totalStitches) * 100 : 0;
      return (
        `<tr class="key-row"><td class="c">${symbolBox(entry.symbol)}</td><td class="c">${swatch(hexes[i])}</td>` +
        `<td class="code">${esc(entry.code)}</td><td>${esc(entry.name)}</td>` +
        `<td class="n">${formatCount(counts[i])}</td><td class="n">${fixed1(share)}%</td>` +
        `<td class="n">${est ? fixed1(est.metres) : '–'}</td><td class="n">${est ? est.skeins : '–'}</td></tr>`
      );
    })
    .join('');
  return (
    `<section class="key"><h2><span class="sec-num">2</span>Thread key</h2>` +
    `<p class="note">All colours are DMC stranded cotton. Lengths are estimates.</p>` +
    `<table class="data key-table"><thead><tr><th class="c">Symbol</th><th class="c">Colour</th><th>DMC</th><th>Name</th>` +
    `<th class="n">Stitches</th><th class="n">Share</th><th class="n">Length (m)</th><th class="n">Skeins</th></tr></thead>` +
    `<tbody>${rows}</tbody>` +
    `<tfoot><tr class="key-total"><th scope="row" colspan="4">Total</th><td class="n">${formatCount(totalStitches)}</td>` +
    `<td class="n">${totalStitches ? '100%' : '0%'}</td><td class="n">${fixed1(metres)}</td><td class="n">${skeins}</td></tr></tfoot></table></section>`
  );
}

function chartSection(ctx) {
  const { pattern, hexes, options } = ctx;
  const pages = chartPages(pattern.width, pattern.height);
  const styleNote =
    options.chartStyle === 'symbols'
      ? 'Each symbol is one cross. The thread key gives the colour for each symbol.'
      : 'Each symbol on a coloured cell is one cross. The thread key gives the colour for each symbol.';
  return pages
    .map((page) => {
      const many = pages.length > 1;
      const heading = many ? `Chart, page ${page.index + 1} of ${pages.length}` : 'Chart';
      const range = `Columns ${page.x0 + 1} to ${page.x1}, rows ${page.y0 + 1} to ${page.y1}.`;
      const overlap =
        page.overlapCols || page.overlapRows
          ? ` The shaded cells repeat the last ${CHART_OVERLAP} columns or rows of the previous page. Do not stitch them twice.`
          : '';
      return (
        `<section class="chart-page" data-chart-page="${page.index + 1}">` +
        `<div class="chart-head"><div><h2><span class="sec-num">3</span>${heading}</h2>` +
        `<p class="note">${range} ${styleNote} Bold lines are 10 stitches apart. Red arrows mark the centre of the design.${overlap}</p></div>` +
        (many ? `<div class="page-map-box">${pageMapSvg(pattern, pages, page)}<span>Page map</span></div>` : '') +
        `</div>${chartSvg(pattern, hexes, page, options.chartStyle)}</section>`
      );
    })
    .join('');
}

function methodSection(ctx) {
  const { plan, strands, needle } = ctx;
  const settings = plan?.settings ?? {};
  const cut = settings.cutLengthCm ?? 45;
  const maxCarry = settings.maxCarry ?? 4;
  const mirrored = settings.topLeg === '/';
  const bottom = mirrored ? '\\' : '/';
  const top = mirrored ? '/' : '\\';
  const start =
    settings.start === 'top-left'
      ? 'Measure the margin in from the top-left corner of the fabric and begin there. This is where step 1 of the stitching order starts.'
      : 'Find the centre of the fabric by folding it in half both ways. The chart marks its centre with arrows. Begin where step 1 of the stitching order starts.';
  const loop =
    strands % 2 === 0
      ? `You are using an even number of strands, so use a loop start: fold ${strands === 4 ? 'two long strands' : 'one long strand'} in half, thread the cut ends, and catch the loop on the back with the first stitch.`
      : 'You are using an odd number of strands, so hold a 2 cm tail on the back and stitch over it. (With an even number of strands you can use a loop start: fold one long strand in half, or two for 4 strands, thread the cut ends, and catch the loop on the back with the first stitch.)';
  const points = [
    start,
    `Use ${plural(strands, 'strand', 'strands')} of floss in a size ${needle} tapestry needle. Cut lengths of about ${cut} cm. Longer lengths tangle and fray.`,
    `Do not use knots. ${loop} Finish by running the needle under 3 to 5 stitches on the back and trimming.`,
    `Every cross has the same leg on top. This chart is planned with the bottom leg as ${bottom} and the top leg as ${top}.`,
    'Rows of one colour are worked in two passes (Danish method): bottom legs along the row, then top legs on the way back. Single stitches are completed one at a time (English method).',
    'Work one colour at a time in the order given. Each colour starts next to stitches that are already in place, so you count from finished work and not across empty fabric. Darker colours come first where there is a choice.',
    `The plan carries thread across the back for at most ${plural(maxCarry, 'stitch', 'stitches')} and never behind bare fabric, where it would show through. For longer gaps it finishes the thread and starts again. Each of these is listed as a new thread length.`,
    'Thread quantities are estimates and include an allowance for tails. Buy one extra skein of any colour that is close to a whole number of skeins.',
  ];
  return (
    `<section class="method"><h2><span class="sec-num">4</span>How to stitch</h2>` +
    `<p class="note">These are common defaults, not fixed rules.</p>` +
    `<ol>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ol></section>`
  );
}

function progressSummary(ctx) {
  const { pattern, hexes, progress, totalStitches } = ctx;
  const rows = progress
    .map((row, i) => {
      const entry = pattern.palette[row.paletteIndex];
      return (
        `<tr class="progress-row"><td class="n">${i + 1}</td><td class="c">${symbolBox(entry.symbol)}</td><td class="c">${swatch(hexes[row.paletteIndex])}</td>` +
        `<td class="code">${esc(entry.code)}</td><td>${esc(entry.name)}</td><td class="n">${formatCount(row.stitches)}</td>` +
        `<td class="n">${fixed1(row.share)}%</td><td class="n">${formatCount(row.cumulativeStitches)}</td>` +
        `<td class="n strong">${row.percentComplete}%</td><td class="c tick">☐</td></tr>`
      );
    })
    .join('');
  return (
    `<div class="progress"><h3>Progress summary</h3>` +
    `<p class="note">Tick the box when a step is finished. The design has ${plural(totalStitches, 'stitch', 'stitches')}.</p>` +
    `<table class="data progress-table"><thead><tr><th class="n">Step</th><th class="c">Symbol</th><th class="c">Colour</th><th>DMC</th><th>Name</th>` +
    `<th class="n">Stitches</th><th class="n">Share</th><th class="n">Stitches done</th><th class="n">Complete</th><th class="c">Done</th></tr></thead>` +
    `<tbody>${rows}</tbody></table></div>`
  );
}

const cellText = (cell) => `${cell[0] + 1}, ${cell[1] + 1}`;

function stepBlock(ctx, row, i) {
  const { pattern, hexes, plan, totalStitches } = ctx;
  const colour = plan.colours[row.colourIndex ?? i];
  const entry = pattern.palette[row.paletteIndex];
  const hex = hexes[row.paletteIndex];
  const threadRows = colour.threads
    .map((thread, t) => {
      const p = row.threads[t] ?? {};
      return (
        `<tr><td class="n">${t + 1}</td><td class="n">${cellText(thread.startCell)}</td><td class="n">${formatCount(thread.stitches)}</td>` +
        `<td class="n">${cellText(thread.endCell)}</td><td class="n">${formatCount(p.cumulativeStitches)}</td><td class="n">${fixed1(p.percentComplete)}%</td></tr>`
      );
    })
    .join('');
  return (
    `<section class="step" data-step="${i + 1}">` +
    `<header class="step-head"><span class="step-num">Step ${i + 1}</span>${swatch(hex)}${symbolBox(entry.symbol)}` +
    `<span class="step-name">DMC ${esc(entry.code)} ${esc(entry.name)}</span>` +
    `<span class="step-pct">${row.percentComplete}% complete</span></header>` +
    `<p class="step-facts">${plural(row.stitches, 'stitch', 'stitches')} in this colour. ${fixed1(row.share)}% of the design. ` +
    `${plural(colour.threads.length, 'thread length', 'thread lengths')}.<br>` +
    `After this colour: <strong>${formatCount(row.cumulativeStitches)} of ${formatCount(totalStitches)} stitches</strong>, ` +
    `<strong>${row.percentComplete}% complete</strong>.</p>` +
    `<div class="bar" aria-hidden="true"><span style="width:${row.percentComplete}%"></span></div>` +
    `<div class="step-body"><figure>${routeSvg(pattern, colour, hex)}` +
    `<figcaption>Each numbered circle is the first stitch of that thread length. The line shows the order of the rows.</figcaption></figure>` +
    `<table class="data thread-table"><thead><tr><th class="n">Thread length</th><th class="n">Start (column, row)</th><th class="n">Stitches</th>` +
    `<th class="n">End (column, row)</th><th class="n">Stitches done</th><th class="n">Complete</th></tr></thead><tbody>${threadRows}</tbody></table></div>` +
    `</section>`
  );
}

function orderSection(ctx) {
  const { progress } = ctx;
  if (!progress.length) {
    return `<section class="order"><h2><span class="sec-num">5</span>Stitching order</h2><p>This pattern has no stitches.</p></section>`;
  }
  return (
    `<section class="order"><h2><span class="sec-num">5</span>Stitching order</h2>` +
    `<p class="note">Work the steps in order. Columns and rows are counted from the top-left corner, starting at 1. They match the numbers on the chart.</p>` +
    progressSummary(ctx) +
    progress.map((row, i) => stepBlock(ctx, row, i)).join('') +
    `</section>`
  );
}

function finishingSection() {
  const points = [
    'Wash the finished piece in lukewarm water with mild soap.',
    'Rinse it. Do not wring it.',
    'Lay it face down on a clean towel and press it with a warm iron.',
    'Mount it in a hoop or a frame.',
  ];
  return `<section class="finishing"><h2><span class="sec-num">6</span>Finishing</h2><ol>${points.map((p) => `<li>${p}</li>`).join('')}</ol></section>`;
}

const CSS = `
*,*::before,*::after{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
@page{size:A4;margin:12mm}
html{font-size:11pt}
body{margin:0;background:#eceae4;color:#1f2933;font-family:"Helvetica Neue",Helvetica,Arial,"Liberation Sans",sans-serif;line-height:1.45;font-variant-numeric:tabular-nums}
.sheet{max-width:210mm;margin:8mm auto;padding:12mm;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.18)}
h1,h2,h3{font-family:Georgia,"Times New Roman",serif;line-height:1.2;margin:0;color:#111}
h1{font-size:26pt;font-weight:700;margin-bottom:8mm;overflow-wrap:anywhere}
h2{font-size:16pt;margin:0 0 3mm;padding-bottom:1.5mm;border-bottom:.6mm solid #1f2933;break-after:avoid}
h3{font-size:12.5pt;margin:0 0 2mm;break-after:avoid}
.sec-num{display:inline-block;min-width:7mm;margin-right:2.5mm;padding:0 1.5mm;background:#1f2933;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:11pt;text-align:center;border-radius:1mm;vertical-align:.12em}
section{margin-top:9mm}
p{margin:0 0 3mm}
.note{color:#52606d;font-size:9.5pt}
svg{display:block;max-width:100%;height:auto}
.print-bar{max-width:210mm;margin:6mm auto -4mm;text-align:right}
.print-bar button{font:inherit;font-weight:700;padding:2.5mm 6mm;border:.4mm solid #1f2933;border-radius:1.2mm;background:#1f2933;color:#fff;cursor:pointer}
.cover{text-align:center;padding-top:14mm;break-after:page}
.eyebrow{text-transform:uppercase;letter-spacing:.18em;font-size:9pt;color:#52606d;margin-bottom:3mm}
.cover-art{display:flex;justify-content:center;margin:0 0 8mm}
.cover-preview{border:.3mm solid #9aa5b1;max-height:165mm}
.cover-facts{font-size:13pt}
.cover-date{color:#52606d;font-size:9.5pt}
table{border-collapse:collapse;width:100%}
table.facts th{width:32%;text-align:left;font-weight:700;vertical-align:top}
table.facts th,table.facts td{padding:1.6mm 2mm;border-bottom:.2mm solid #cbd2d9}
table.data{font-size:9.5pt}
table.data thead{display:table-header-group}
table.data th,table.data td{padding:1.1mm 1.8mm;border-bottom:.2mm solid #cbd2d9;text-align:left;vertical-align:middle}
table.data thead th{border-bottom:.5mm solid #1f2933;font-size:8.5pt;text-transform:uppercase;letter-spacing:.04em;vertical-align:bottom}
table.data tbody tr:nth-child(even){background:#f5f4ef}
table.data tr{break-inside:avoid}
table.data .n{text-align:right;white-space:nowrap}
table.data .c{text-align:center}
table.data .code{font-weight:700;white-space:nowrap}
table.data .strong{font-weight:700}
table.data tfoot th,table.data tfoot td{border-top:.5mm solid #1f2933;border-bottom:none;font-weight:700;font-size:10pt}
.tick{font-size:15pt;line-height:1}
.swatch{display:inline-block;width:7mm;height:4.6mm;border:.25mm solid #1f2933;border-radius:.6mm;vertical-align:middle}
.symbol{display:inline-block;min-width:5mm;height:5mm;line-height:4.6mm;border:.25mm solid #1f2933;text-align:center;font-family:${SYMBOL_FONT};font-weight:700;font-size:10pt;vertical-align:middle;background:#fff;color:#000}
.chart-page{break-before:page}
.chart-head{display:flex;gap:6mm;align-items:flex-start;justify-content:space-between}
.chart-head>div:first-child{flex:1}
.page-map-box{flex:none;text-align:center;font-size:8pt;color:#52606d}
.chart-svg{margin:0 auto;max-height:232mm}
.method,.order{break-before:page}
.method ol,.finishing ol{margin:0;padding-left:6mm}
.method li,.finishing li{margin-bottom:2.2mm;padding-left:1mm}
.progress{margin-bottom:8mm}
.step{margin-top:7mm;padding:4mm;border:.3mm solid #9aa5b1;border-radius:1.5mm;break-inside:avoid}
.step-head{display:flex;flex-wrap:wrap;align-items:center;gap:2.5mm;margin-bottom:2mm}
.step-num{font-family:Georgia,"Times New Roman",serif;font-size:14pt;font-weight:700;color:#111}
.step-name{font-weight:700;font-size:12pt;flex:1;overflow-wrap:anywhere}
.step-pct{font-weight:700;font-size:12pt;padding:.6mm 2.5mm;border:.4mm solid #1f2933;border-radius:1mm;white-space:nowrap}
.step-facts{margin-bottom:2mm}
.bar{height:2.2mm;border:.25mm solid #1f2933;border-radius:1.1mm;overflow:hidden;margin-bottom:3.5mm;background:#fff}
.bar span{display:block;height:100%;background:#1f2933}
.step-body{display:flex;flex-wrap:wrap;gap:5mm;align-items:flex-start}
.step-body figure{margin:0;flex:0 1 auto;max-width:95mm}
.step-body figcaption{font-size:8.5pt;color:#52606d;margin-top:1.5mm}
.thread-table{flex:1 1 70mm;width:auto}
.finishing{break-inside:avoid}
footer{margin-top:10mm;padding-top:3mm;border-top:.2mm solid #cbd2d9;color:#52606d;font-size:8.5pt;text-align:center}
@media print{
  html{font-size:10pt}
  body{background:#fff}
  .sheet{max-width:none;margin:0;padding:0;box-shadow:none}
  .print-bar{display:none}
  a{color:inherit;text-decoration:none}
}
`;

// options: see DEFAULT_OPTIONS.
export function buildInstructionsHtml(pattern, plan, estimates, options = {}) {
  const opts = { ...DEFAULT_OPTIONS };
  for (const [key, value] of Object.entries(options ?? {})) {
    if (value !== undefined && value !== null && key in opts) opts[key] = value;
  }
  if (!['tint', 'full', 'symbols'].includes(opts.chartStyle)) opts.chartStyle = DEFAULT_OPTIONS.chartStyle;
  if (!Number.isFinite(Number(opts.marginCm)) || Number(opts.marginCm) < 0) opts.marginCm = DEFAULT_MARGIN_CM;
  opts.marginCm = Number(opts.marginCm);

  const fabric = resolveFabric(opts, estimates, plan);
  const strands = Number(opts.strands ?? estimates?.strands ?? plan?.settings?.strands ?? fabric.defaultStrands);
  const needle = Number(opts.needle ?? fabric.needle);
  const title = String(opts.title).trim() || DEFAULT_OPTIONS.title;

  const counts = new Array(pattern.palette.length).fill(0);
  let totalStitches = 0;
  for (const idx of pattern.cells) {
    if (idx < 0) continue;
    counts[idx]++;
    totalStitches++;
  }

  const ctx = {
    pattern,
    plan,
    estimates,
    options: opts,
    title,
    fabric,
    strands,
    needle,
    counts,
    totalStitches,
    hexes: pattern.palette.map(safeHex),
    progress: progressTable(plan),
  };

  return (
    `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<title>${esc(title)} - cross-stitch instructions</title><style>${CSS}</style></head><body>` +
    `<div class="print-bar"><button type="button" onclick="window.print()">Print</button></div>` +
    `<main class="sheet">` +
    coverSection(ctx) +
    materialsSection(ctx) +
    keySection(ctx) +
    chartSection(ctx) +
    methodSection(ctx) +
    orderSection(ctx) +
    finishingSection() +
    `<footer>${esc(title)}. ${formatCount(pattern.width)} × ${formatCount(pattern.height)} stitches.</footer>` +
    `</main></body></html>\n`
  );
}
