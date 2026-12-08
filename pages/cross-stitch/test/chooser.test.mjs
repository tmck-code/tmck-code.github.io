import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DMC } from '../js/dmc.js';
import { rgbToLab, hexToRgb, deltaE2000 } from '../js/color.js';
import {
  parseQuery, isUnfinishedColour, filterThreads, rankThreads, wheelPosition, wheelScale,
  labToRgb, describeThread, placeLabels, chooserView, WHEEL_COUNT, LIST_COUNT,
} from '../js/chooser.js';

const lab = (hex) => rgbToLab(...hexToRgb(hex));
const colour = (rgb, hex) => ({ kind: 'colour', rgb, hex });

test('the module can be imported without a DOM', () => {
  assert.equal(typeof globalThis.document, 'undefined');
  assert.equal(typeof parseQuery, 'function');
});

test('parseQuery: codes and names are text', () => {
  assert.deepEqual(parseQuery('989'), { kind: 'text', text: '989' });
  assert.deepEqual(parseQuery('321'), { kind: 'text', text: '321' });
  assert.deepEqual(parseQuery('  forest '), { kind: 'text', text: 'forest' });
  assert.deepEqual(parseQuery('Nile Green'), { kind: 'text', text: 'Nile Green' });
  assert.deepEqual(parseQuery('B5200'), { kind: 'text', text: 'B5200' });
  assert.deepEqual(parseQuery('blanc'), { kind: 'text', text: 'blanc' });
  assert.deepEqual(parseQuery(''), { kind: 'text', text: '' });
  assert.deepEqual(parseQuery(null), { kind: 'text', text: '' });
  assert.deepEqual(parseQuery(undefined), { kind: 'text', text: '' });
});

test('parseQuery: hex with # is always a colour', () => {
  assert.deepEqual(parseQuery('#87ae73'), colour([135, 174, 115], '#87AE73'));
  assert.deepEqual(parseQuery(' #87AE73 '), colour([135, 174, 115], '#87AE73'));
  assert.deepEqual(parseQuery('#8a7'), colour([0x88, 0xaa, 0x77], '#88AA77'));
  assert.deepEqual(parseQuery('#321'), colour([0x33, 0x22, 0x11], '#332211'));
  assert.deepEqual(parseQuery('#000000'), colour([0, 0, 0], '#000000'));
});

test('parseQuery: six hex digits without # are a colour', () => {
  assert.deepEqual(parseQuery('87ae73'), colour([135, 174, 115], '#87AE73'));
  assert.deepEqual(parseQuery('321000'), colour([0x32, 0x10, 0x00], '#321000'));
  assert.deepEqual(parseQuery('FFFFFF'), colour([255, 255, 255], '#FFFFFF'));
});

test('parseQuery: six hex digits that are an exact DMC code are text', () => {
  const dmc = [{ code: 'ABC123', name: 'Made up', hex: '#000000' }];
  assert.deepEqual(parseQuery('abc123', dmc), { kind: 'text', text: 'abc123' });
  assert.equal(parseQuery('#abc123', dmc).kind, 'colour');
  assert.equal(parseQuery('abc124', dmc).kind, 'colour');
});

test('parseQuery: three hex digits without # are text, so that codes win', () => {
  assert.equal(parseQuery('8a7').kind, 'text');
  assert.equal(parseQuery('310').kind, 'text');
  assert.equal(parseQuery('3347').kind, 'text');
});

test('parseQuery: RGB forms', () => {
  const want = colour([135, 174, 115], '#87AE73');
  assert.deepEqual(parseQuery('135,174,115'), want);
  assert.deepEqual(parseQuery('135, 174, 115'), want);
  assert.deepEqual(parseQuery('135 174 115'), want);
  assert.deepEqual(parseQuery('rgb(135, 174, 115)'), want);
  assert.deepEqual(parseQuery('RGB(135 174 115)'), want);
  assert.deepEqual(parseQuery('rgb( 135,174,115 )'), want);
  assert.deepEqual(parseQuery('0 0 0'), colour([0, 0, 0], '#000000'));
  assert.deepEqual(parseQuery('255,255,255'), colour([255, 255, 255], '#FFFFFF'));
});

test('parseQuery: text that is not a complete colour stays text', () => {
  for (const text of ['#87ae7', '#87', '#', '#gggggg', '#87ae731', '256 0 0', '135 174', '1 2 3 4',
    'rgb(135, 174)', '135,174,', '87ae7', '87ae733', '-1 2 3', '1.5 2 3']) {
    assert.equal(parseQuery(text).kind, 'text', text);
  }
  assert.equal(parseQuery('#87ae7').text, '#87ae7');
});

test('isUnfinishedColour', () => {
  for (const text of ['#', '#8', '#87ae7', 'rgb', 'rgb(', 'rgb(135, 17', '135 17', '135,174,']) {
    assert.equal(isUnfinishedColour(text), true, text);
  }
  for (const text of ['', '989', 'forest', '#87ae73', '#8a7', '135 174 115', 'red', '#zz']) {
    assert.equal(isUnfinishedColour(text), false, text);
  }
});

test('filterThreads: code search', () => {
  const found = filterThreads('321', DMC);
  assert.equal(found[0].code, '321');
  assert.ok(found.every((d) => `${d.code} ${d.name}`.toLowerCase().includes('321')));
  const prefix = filterThreads('98', DMC);
  assert.ok(prefix.length > 1);
  assert.ok(prefix.some((d) => d.code === '989'));
  const firstOther = prefix.findIndex((d) => !d.code.startsWith('98'));
  if (firstOther >= 0) assert.ok(prefix.slice(firstOther).every((d) => !d.code.startsWith('98')));
});

test('filterThreads: name search, any case, every word must match', () => {
  const forest = filterThreads('FOREST', DMC);
  assert.ok(forest.length >= 2);
  assert.ok(forest.every((d) => d.name.toLowerCase().includes('forest')));
  assert.ok(forest.some((d) => d.code === '989'));
  const two = filterThreads('green nile', DMC);
  assert.ok(two.length >= 1);
  assert.ok(two.every((d) => /nile/i.test(d.name) && /green/i.test(d.name)));
  assert.ok(two.some((d) => d.code === '913'));
  assert.deepEqual(filterThreads('no such thread name', DMC), []);
});

test('filterThreads: empty text gives every thread, as a new array', () => {
  const all = filterThreads('  ', DMC);
  assert.equal(all.length, DMC.length);
  assert.notEqual(all, DMC);
});

test('rankThreads: closest first, n results, with lab and deltaE', () => {
  const target = lab('#85ac72');
  const ranked = rankThreads(target, DMC, 24);
  assert.equal(ranked.length, 24);
  assert.equal(ranked[0].code, '989');
  for (let i = 1; i < ranked.length; i++) assert.ok(ranked[i].deltaE >= ranked[i - 1].deltaE);
  const nile = ranked.find((t) => t.code === '913');
  assert.ok(nile, '913 is one of the 24 closest threads to #85ac72');
  assert.ok(Math.abs(nile.deltaE - deltaE2000(target, lab(nile.hex))) < 1e-9);
  assert.ok(Math.abs(nile.deltaE - 5.0) < 0.1);
  assert.deepEqual(Object.keys(ranked[0]).sort(), ['code', 'deltaE', 'hex', 'lab', 'name']);
});

test('rankThreads: an exact thread colour has difference 0, and n limits apply', () => {
  const thread = DMC.find((d) => d.code === '321');
  const ranked = rankThreads(lab(thread.hex), DMC, 3);
  assert.equal(ranked.length, 3);
  assert.equal(ranked[0].deltaE, 0);
  assert.equal(ranked[0].hex, thread.hex);
  assert.equal(rankThreads(lab('#000000'), DMC).length, DMC.length);
  assert.deepEqual(rankThreads(lab('#000000'), DMC, 0), []);
  assert.deepEqual(rankThreads(lab('#000000'), [], 5), []);
  const small = rankThreads(lab('#ff0000'), [
    { code: 'A', name: 'Blue', hex: '#0000FF' },
    { code: 'B', name: 'Red', hex: '#F00000' },
  ], 5);
  assert.deepEqual(small.map((t) => t.code), ['B', 'A']);
});

test('wheelPosition: grey is the centre, hue is the angle, chroma is the radius', () => {
  assert.deepEqual(wheelPosition([50, 0, 0], 60), { x: 0, y: 0 });
  assert.deepEqual(wheelPosition([50, 30, 0], 60), { x: 0.5, y: 0 });
  assert.deepEqual(wheelPosition([50, 0, 30], 60), { x: 0, y: -0.5 }); // yellow is drawn at the top
  assert.deepEqual(wheelPosition([50, -60, 0], 60), { x: -1, y: 0 });
  assert.deepEqual(wheelPosition([50, 0, -15], 60), { x: 0, y: 0.25 });
  const p = wheelPosition([70, -20, 20], 40);
  assert.ok(Math.abs(Math.hypot(p.x, p.y) - Math.hypot(20, 20) / 40) < 1e-12);
  assert.ok(Math.abs(Math.atan2(-p.y, p.x) - Math.atan2(20, -20)) < 1e-12);
  assert.deepEqual(wheelPosition([10, 12, -7], 60), wheelPosition([90, 12, -7], 60)); // L* is not used
});

test('wheelPosition: a chroma above the maximum is placed on the rim', () => {
  const p = wheelPosition([50, 90, 120], 60);
  assert.ok(Math.abs(Math.hypot(p.x, p.y) - 1) < 1e-12);
  assert.ok(Math.abs(Math.atan2(-p.y, p.x) - Math.atan2(120, 90)) < 1e-12);
  for (const d of DMC) {
    const q = wheelPosition(lab(d.hex), 30);
    assert.ok(Math.hypot(q.x, q.y) <= 1 + 1e-12, d.code);
  }
});

test('wheelScale: at least 30, and 1.25 times the largest chroma rounded up to 5', () => {
  assert.equal(wheelScale([]), 30);
  assert.equal(wheelScale([[50, 0, 0], [50, 3, 4]]), 30);
  assert.equal(wheelScale([[50, 30, 40]]), 65); // chroma 50 -> 62.5 -> 65
  assert.equal(wheelScale([[50, 0, -80], [50, 10, 0]]), 100);
});

test('labToRgb is the inverse of rgbToLab', () => {
  for (const hex of ['#000000', '#FFFFFF', '#85AC72', '#DD2223', '#F5B325', '#0000FF', '#6DAB77']) {
    const rgb = hexToRgb(hex);
    assert.deepEqual(labToRgb(rgbToLab(...rgb)), rgb, hex);
  }
  const clamped = labToRgb([74, 120, -120]); // outside sRGB
  assert.ok(clamped.every((v) => Number.isInteger(v) && v >= 0 && v <= 255));
});

test('describeThread', () => {
  const thread = { code: '913', name: 'Nile Green Medium' };
  assert.equal(describeThread(thread, 5.004), 'DMC 913 Nile Green Medium, difference 5.0');
  assert.equal(describeThread(thread, NaN), 'DMC 913 Nile Green Medium');
  assert.equal(describeThread(thread, 0, true), 'DMC 913 Nile Green Medium, difference 0.0, in the pattern');
  assert.equal(describeThread(thread, 0, true, true), 'DMC 913 Nile Green Medium, difference 0.0, the current thread');
});

const boxOf = (label, text, charWidth = 6.4, lineHeight = 11) => {
  const w = text.length * charWidth;
  const x0 = label.anchor === 'start' ? label.x : label.anchor === 'end' ? label.x - w : label.x - w / 2;
  return { x0, y0: label.y - lineHeight / 2, x1: x0 + w, y1: label.y + lineHeight / 2 };
};
const overlap = (p, q) => p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;

test('placeLabels: a single dot has its label on the right', () => {
  const [label] = placeLabels([{ x: 100, y: 100, r: 7, text: '989' }]);
  assert.deepEqual(label, { x: 110, y: 100, anchor: 'start' });
});

test('placeLabels: labels do not cover each other, other dots or the edges', () => {
  const dots = [];
  for (let i = 0; i < 24; i++) {
    dots.push({ x: 120 + (i % 6) * 17, y: 120 + Math.floor(i / 6) * 15, r: 7, text: String(900 + i) });
  }
  const labels = placeLabels(dots, { width: 320, height: 320 });
  assert.equal(labels.length, dots.length);
  const shown = [];
  labels.forEach((label, i) => {
    if (!label) return;
    const box = boxOf(label, dots[i].text);
    assert.ok(box.x0 >= 0 && box.y0 >= 0 && box.x1 <= 320 && box.y1 <= 320);
    dots.forEach((d, j) => {
      if (j !== i) assert.ok(!overlap(box, { x0: d.x - d.r, y0: d.y - d.r, x1: d.x + d.r, y1: d.y + d.r }));
    });
    for (const other of shown) assert.ok(!overlap(box, other));
    shown.push(box);
  });
  assert.ok(shown.length >= 4, 'dots on the outside of the group keep their labels');
  assert.ok(labels.some((label) => label === null), 'a label with no free place is hidden');
});

test('placeLabels: earlier dots get the first choice, and obstacles are avoided', () => {
  const twoDots = [{ x: 100, y: 100, r: 7, text: '989' }, { x: 100, y: 100, r: 7, text: '913' }];
  const [first, second] = placeLabels(twoDots);
  assert.equal(first.anchor, 'start');
  assert.equal(second.anchor, 'end');
  const blocked = placeLabels([{ x: 100, y: 100, r: 7, text: '989' }],
    { obstacles: [{ x0: 108, y0: 90, x1: 140, y1: 110 }] });
  assert.equal(blocked[0].anchor, 'end');
  const corner = placeLabels([{ x: 310, y: 8, r: 7, text: '989' }], { width: 320, height: 320 });
  assert.equal(corner[0].anchor, 'end');
});

test('chooserView: a colour query ranks the candidates and has a target', () => {
  const view = chooserView('#85ac72', DMC);
  assert.equal(view.mode, 'colour');
  assert.equal(view.target.hex, '#85AC72');
  assert.deepEqual(view.target.rgb, [0x85, 0xac, 0x72]);
  assert.equal(view.plotted.length, WHEEL_COUNT);
  assert.equal(view.list.length, LIST_COUNT);
  assert.equal(view.list[0].code, '989');
  assert.deepEqual(view.plotted, view.list.slice(0, WHEEL_COUNT));
  assert.ok(view.plotted.some((t) => t.code === '913'));
  const largest = Math.max(...[view.target, ...view.plotted].map((t) => Math.hypot(t.lab[1], t.lab[2])));
  assert.ok(view.maxChroma >= largest * 1.25 && view.maxChroma < largest * 1.25 + 5);
});

test('chooserView: empty text uses the reference colour as the target', () => {
  const view = chooserView('', DMC, { hex: '#8DA675' });
  assert.equal(view.mode, 'colour');
  assert.equal(view.target.hex, '#8DA675');
  assert.equal(view.list[0].deltaE, 0);
  const none = chooserView('', DMC, null);
  assert.equal(none.mode, 'text');
  assert.equal(none.target, null);
  assert.equal(none.list.length, DMC.length);
  assert.equal(none.plotted.length, WHEEL_COUNT);
  assert.ok(Number.isNaN(none.list[0].deltaE));
});

test('chooserView: a text query has no target and plots at most 24 matches', () => {
  const view = chooserView('green', DMC, { hex: '#8DA675' });
  assert.equal(view.mode, 'text');
  assert.equal(view.target, null);
  assert.ok(view.list.length > WHEEL_COUNT);
  assert.equal(view.plotted.length, WHEEL_COUNT);
  assert.ok(view.list.every((t) => /green/i.test(t.name) && Number.isFinite(t.deltaE)));
  const one = chooserView('989', DMC);
  assert.equal(one.list[0].code, '989');
  assert.equal(one.maxChroma, wheelScale(one.plotted.map((t) => t.lab)));
  const nothing = chooserView('no such thread', DMC);
  assert.deepEqual(nothing.list, []);
  assert.equal(nothing.maxChroma, 30);
});

test('chooserView: only the candidates can be shown', () => {
  const candidates = DMC.filter((d) => ['913', '989', '310'].includes(d.code));
  const view = chooserView('#85ac72', candidates);
  assert.deepEqual(view.list.map((t) => t.code), ['989', '913', '310']);
  assert.equal(chooserView('', [], { hex: '#85ac72' }).list.length, 0);
});
