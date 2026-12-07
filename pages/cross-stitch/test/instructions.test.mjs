import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planStitchPath, progressTable } from '../js/planner.js';
import { estimateThread } from '../js/thread.js';
import { buildInstructionsHtml, chartPages, escapeHtml, formatCount } from '../js/instructions.js';

const PALETTE = [
  { code: '310', name: 'Black', hex: '#000000', rgb: [0, 0, 0], lab: [0, 0, 0], symbol: 'A' },
  { code: '321', name: 'Red <b>&"bold"</b>', hex: '#c72b3b', rgb: [199, 43, 59], lab: [44, 60, 30], symbol: '<' },
  { code: 'B5200', name: 'Snow White', hex: '#ffffff', rgb: [255, 255, 255], lab: [100, 0, 0], symbol: '&' },
];

// 12 x 10 by hand: black 6 x 10 on the left, red 4 x 10, white 2 x 5 top right, the rest unstitched.
function threeColour() {
  const width = 12;
  const height = 10;
  const cells = new Int16Array(width * height).fill(-1);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x < 6) cells[y * width + x] = 0;
      else if (x < 10) cells[y * width + x] = 1;
      else if (y < 5) cells[y * width + x] = 2;
    }
  }
  return { width, height, cells, palette: PALETTE.map((p) => ({ ...p })) };
}

function build(pattern, options) {
  const plan = planStitchPath(pattern);
  const estimates = estimateThread(plan);
  return { plan, estimates, html: buildInstructionsHtml(pattern, plan, estimates, options) };
}

const count = (text, needle) => text.split(needle).length - 1;

test('helpers', () => {
  assert.equal(formatCount(4812), '4,812');
  assert.equal(formatCount(999), '999');
  assert.equal(formatCount(1234567), '1,234,567');
  assert.equal(escapeHtml(`<a href="x">&'</a>`), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
});

test('page is complete and has every section in order', () => {
  const { html } = build(threeColour(), { title: 'Test piece' });
  assert.ok(html.startsWith('<!DOCTYPE html>'));
  assert.ok(html.trimEnd().endsWith('</html>'));
  const order = ['class="cover"', 'Materials</h2>', 'Thread key</h2>', 'class="chart-page"', 'How to stitch</h2>', 'Stitching order</h2>', 'Finishing</h2>'];
  let last = -1;
  for (const marker of order) {
    const at = html.indexOf(marker);
    assert.ok(at > last, `${marker} is missing or out of order`);
    last = at;
  }
  assert.match(html, /@page\{size:A4;margin:12mm\}/);
  assert.match(html, /print-color-adjust:exact/);
  assert.match(html, /\.print-bar\{display:none\}/);
  assert.match(html, /\.step\{[^}]*break-inside:avoid/);
  assert.match(html, /\.chart-page\{break-before:page\}/);
});

test('thread key: one row per colour, shares and totals row', () => {
  const pattern = threeColour();
  const { html, estimates } = build(pattern);
  assert.equal(count(html, '<tr class="key-row">'), 3);
  for (const entry of pattern.palette) assert.ok(html.includes(`<td class="code">${entry.code}</td>`));
  // 60 + 40 + 10 = 110 stitches
  assert.ok(html.includes('<td class="n">60</td><td class="n">54.5%</td>'));
  assert.ok(html.includes('<td class="n">40</td><td class="n">36.4%</td>'));
  assert.ok(html.includes('<td class="n">10</td><td class="n">9.1%</td>'));
  const total = html.match(/<tr class="key-total">.*?<\/tr>/s);
  assert.ok(total, 'totals row');
  assert.ok(total[0].includes('<td class="n">110</td><td class="n">100%</td>'));
  assert.ok(total[0].includes(`<td class="n">${estimates.totals.skeins}</td>`));
});

test('stitching order: progress table and per-step percentages', () => {
  const pattern = threeColour();
  const { html, plan } = build(pattern);
  const progress = progressTable(plan);
  assert.equal(progress.length, 3);
  assert.equal(count(html, '<section class="step"'), 3);
  assert.equal(count(html, '<tr class="progress-row">'), 3);
  assert.equal(count(html, '☐'), 3);
  assert.ok(html.indexOf('Progress summary') < html.indexOf('<section class="step"'));
  assert.ok(html.indexOf('Stitching order</h2>') < html.indexOf('Progress summary'));

  progress.forEach((row, i) => {
    const start = html.indexOf(`<section class="step" data-step="${i + 1}">`);
    assert.ok(start > 0);
    const block = html.slice(start, html.indexOf('</section>', start));
    const entry = pattern.palette[row.paletteIndex];
    assert.ok(block.includes(`<span class="step-pct">${row.percentComplete}% complete</span>`), `step ${i + 1} percentage`);
    assert.ok(block.includes(`${row.cumulativeStitches} of 110 stitches`), `step ${i + 1} running count`);
    assert.ok(block.includes(`${row.share.toFixed(1)}% of the design`));
    assert.ok(block.includes(`DMC ${entry.code} `));
    assert.equal(count(block, '<tr><td class="n">'), plan.colours[i].threads.length);
    for (const thread of row.threads) {
      assert.ok(block.includes(`<td class="n">${thread.cumulativeStitches}</td><td class="n">${thread.percentComplete.toFixed(1)}%</td>`));
    }
    assert.ok(html.includes(`<td class="n">${row.cumulativeStitches}</td><td class="n strong">${row.percentComplete}%</td>`));
  });
  assert.equal(progress.at(-1).percentComplete, 100);
  assert.ok(html.includes('<span class="step-pct">100% complete</span>'));
  assert.ok(html.includes('<strong>110 of 110 stitches</strong>'));
});

test('running count uses thousands separators', () => {
  const width = 70;
  const height = 70;
  const cells = new Int16Array(width * height);
  for (let i = 0; i < cells.length; i++) cells[i] = i % width < 30 ? 0 : i % width < 55 ? 1 : 2;
  const { html, plan } = build({ width, height, cells, palette: PALETTE.map((p) => ({ ...p })) });
  for (const row of progressTable(plan)) {
    assert.ok(html.includes(`${formatCount(row.cumulativeStitches)} of 4,900 stitches`));
  }
  assert.ok(html.includes('4,900 of 4,900 stitches'));
});

test('text is escaped', () => {
  const { html } = build(threeColour(), { title: '<script>alert("x")</script> & co', date: '<i>today</i>' });
  assert.ok(!html.includes('<script'));
  assert.ok(!html.includes('<i>today'));
  assert.ok(!html.includes('<b>&"bold"'));
  assert.ok(html.includes('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; co'));
  assert.ok(html.includes('Red &lt;b&gt;&amp;&quot;bold&quot;&lt;/b&gt;'));
  assert.ok(html.includes('<span class="symbol">&lt;</span>'));
  assert.ok(html.includes('>&amp;</text>'));
  assert.ok(html.includes('>&lt;</text>'));
});

test('a bad hex value cannot inject markup', () => {
  const pattern = threeColour();
  pattern.palette[0].hex = '"/><script>x</script>';
  const { html } = build(pattern);
  assert.ok(!html.includes('<script'));
  assert.ok(html.includes('#000000'));
});

test('no external resource references', () => {
  const { html } = build(threeColour());
  const refs = (html.match(/https?:\/\/[^"'\s<)]*/g) ?? []).filter((url) => url !== 'http://www.w3.org/2000/svg');
  assert.deepEqual(refs, []);
  assert.ok(!/<(script|link|img|iframe)\b/i.test(html));
  assert.ok(!/@import|url\(/i.test(html));
});

test('chart pages: 130 x 90 gives 6 pages with a 2-cell overlap', () => {
  const pages = chartPages(130, 90);
  assert.equal(pages.length, 6);
  assert.deepEqual(pages.map((p) => [p.x0, p.x1, p.y0, p.y1]), [
    [0, 60, 0, 80], [58, 118, 0, 80], [116, 130, 0, 80],
    [0, 60, 78, 90], [58, 118, 78, 90], [116, 130, 78, 90],
  ]);
  for (const p of pages) assert.ok(p.x1 - p.x0 <= 60 && p.y1 - p.y0 <= 80);
  assert.equal(chartPages(60, 80).length, 1);
  assert.equal(chartPages(61, 80).length, 2);

  const width = 130;
  const height = 90;
  const cells = new Int16Array(width * height);
  for (let i = 0; i < cells.length; i++) cells[i] = Math.floor((i % width) / 44);
  const pattern = { width, height, cells, palette: PALETTE.map((p) => ({ ...p })) };
  const { html } = build(pattern);
  assert.equal(count(html, '<section class="chart-page"'), 6);
  assert.equal(count(html, 'class="page-map"'), 6);
  assert.ok(html.includes('Chart, page 6 of 6'));
  assert.ok(html.includes('Columns 117 to 130, rows 79 to 90.'));
  assert.equal(count(html, '<section class="step"'), 3);
});

test('chart styles and one symbol per stitched cell', () => {
  const pattern = threeColour();
  const chartOf = (html) => html.match(/<svg class="chart-svg".*?<\/svg>/s)[0];
  const symbolCount = (svg) => count(svg, 'dominant-baseline="central" fill="#000">') && count(svg.split('font-size="7.4"')[1].split('</g>')[0], '<text');

  const tint = chartOf(build(pattern).html);
  assert.equal(symbolCount(tint), 110);
  assert.ok(tint.includes('fill="#8c8c8c"'), 'black blended 55% toward white');
  assert.ok(tint.includes('class="centre-arrows"'));
  assert.equal(count(tint.match(/<g class="centre-arrows".*?<\/g>/s)[0], '<path'), 4);
  assert.ok(tint.includes('>10</text>'));

  const full = chartOf(build(pattern, { chartStyle: 'full' }).html);
  assert.ok(full.includes('fill="#000000"'));
  assert.ok(full.includes(' fill="#fff">A</text>'));

  const symbols = chartOf(build(pattern, { chartStyle: 'symbols' }).html);
  assert.ok(!symbols.includes('shape-rendering="crispEdges"'));
  assert.equal(symbolCount(symbols), 110);
});

test('materials and method text follow the settings', () => {
  const pattern = threeColour();
  const base = build(pattern).html;
  assert.ok(base.includes('14 count Aida'));
  assert.ok(base.includes('Tapestry needle, size 24'));
  assert.ok(base.includes('Use 2 strands of floss in a size 24 tapestry needle.'));
  assert.ok(base.includes('Find the centre of the fabric'));
  assert.ok(base.includes('at most 4 stitches'));
  assert.ok(base.includes('bottom leg as / and the top leg as \\.'));
  // 12 / 14 in = 2.2 cm, plus 15 cm margin = 17.2 cm
  assert.ok(base.includes('2.2 × 1.8 cm'));
  assert.ok(base.includes('17.2 × 16.8 cm'));
  assert.ok(base.includes('3 inch hoop'));

  const plan = planStitchPath(pattern, { start: 'top-left', maxCarry: 2, topLeg: '/', fabricCount: 18, strands: 3 });
  const html = buildInstructionsHtml(pattern, plan, estimateThread(plan), { fabricId: 'aida-18', marginCm: 5 });
  assert.ok(html.includes('18 count Aida'));
  assert.ok(html.includes('Measure the margin in from the top-left corner'));
  assert.ok(!html.includes('Find the centre of the fabric'));
  assert.ok(html.includes('Use 3 strands of floss in a size 26 tapestry needle.'));
  assert.ok(html.includes('at most 2 stitches'));
  assert.ok(html.includes('bottom leg as \\ and the top leg as /.'));
  assert.ok(html.includes('plus 5.0 cm on every side'));
});

test('empty pattern still gives a page', () => {
  const pattern = { width: 4, height: 4, cells: new Int16Array(16).fill(-1), palette: [] };
  const { html } = build(pattern);
  assert.ok(html.includes('This pattern has no stitches.'));
  assert.equal(count(html, '<section class="step"'), 0);
  assert.ok(html.includes('<td class="n">0</td><td class="n">0%</td>'));
});
