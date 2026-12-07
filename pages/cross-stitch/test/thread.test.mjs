import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planStitchPath } from '../js/planner.js';
import {
  FABRICS,
  DEFAULT_FABRIC_ID,
  getFabric,
  finishedSize,
  fabricToCut,
  hoopSuggestion,
  threadUsage,
  estimateThread,
} from '../js/thread.js';

function block(width, height) {
  return {
    width,
    height,
    cells: new Int16Array(width * height),
    palette: [{ code: '310', name: 'Black', hex: '#000000', rgb: [0, 0, 0], lab: [0, 0, 0], symbol: 'A' }],
  };
}

test('fabric table', () => {
  assert.deepEqual(FABRICS.map((f) => f.id), ['aida-11', 'aida-14', 'aida-16', 'aida-18', 'evenweave-28', 'linen-32']);
  assert.equal(DEFAULT_FABRIC_ID, 'aida-14');
  assert.deepEqual(
    FABRICS.map((f) => [f.count, f.over, f.stitchCount, f.defaultStrands, f.needle]),
    [[11, 1, 11, 3, 22], [14, 1, 14, 2, 24], [16, 1, 16, 2, 26], [18, 1, 18, 2, 26], [28, 2, 14, 2, 24], [32, 2, 16, 2, 26]],
  );
  for (const f of FABRICS) assert.deepEqual(Object.keys(f).sort(), ['count', 'defaultStrands', 'id', 'label', 'needle', 'over', 'stitchCount']);
  assert.equal(getFabric('nope').id, 'aida-14');
});

test('finished size of 70 x 70 at 14 ct is 5 in = 12.7 cm', () => {
  const s = finishedSize(70, 70, 14);
  assert.equal(s.widthIn, 5);
  assert.equal(s.heightIn, 5);
  assert.equal(s.widthCm, 12.7);
  assert.equal(s.heightCm, 12.7);
});

test('sizes round to 1 decimal cm and 1/4 inch', () => {
  const s = finishedSize(50, 33, 14);
  assert.equal(s.widthIn, 3.5);
  assert.equal(s.heightIn, 2.25);
  assert.equal(s.widthCm, 9.1);
  assert.equal(s.heightCm, 6.0);
});

test('fabric to cut adds the margin on every side', () => {
  const f = fabricToCut(70, 70, 14);
  assert.equal(f.widthCm, 27.7);
  assert.equal(f.heightCm, 27.7);
  assert.equal(f.widthIn, 11);
  const g = fabricToCut(70, 70, 14, 5);
  assert.equal(g.widthCm, 22.7);
});

test('hoop suggestion', () => {
  assert.equal(hoopSuggestion(70, 70, 14).hoopIn, 6);
  assert.equal(hoopSuggestion(28, 14, 14).hoopIn, 3);
  assert.equal(hoopSuggestion(42, 14, 14).hoopIn, 4);
  assert.equal(hoopSuggestion(400, 100, 14).hoopIn, null);
  assert.equal(hoopSuggestion(400, 100, 14).label, 'frame it flat');
  assert.equal(hoopSuggestion(70, 70, 14).label, '6 inch hoop');
});

test('1 850 stitches at 14 ct, 2 strands is about one skein', () => {
  const plan = planStitchPath(block(37, 50), { fabricCount: 14, strands: 2 });
  const est = estimateThread(plan);
  assert.equal(est.totals.stitches, 1850);
  assert.ok(est.colours[0].skeinsExact > 0.85 && est.colours[0].skeinsExact < 1.15, String(est.colours[0].skeinsExact));
});

test('2 300 stitches at 18 ct, 2 strands is about one skein', () => {
  const plan = planStitchPath(block(46, 50), { fabricCount: 18, strands: 2 });
  const est = estimateThread(plan);
  assert.equal(est.totals.stitches, 2300);
  assert.ok(est.colours[0].skeinsExact > 0.85 && est.colours[0].skeinsExact < 1.15, String(est.colours[0].skeinsExact));
});

test('threadUsage formula, skein rounding and minimum', () => {
  const u = threadUsage(1000, 14, 2);
  assert.ok(Math.abs(u.strandMetres - ((1000 * (2.54 / 14)) / 100) * 2 * 1.5) < 1e-9);
  assert.ok(Math.abs(u.metres - u.strandMetres / 2) < 1e-12);
  assert.equal(u.skeins, 1);
  assert.equal(threadUsage(0, 14, 2).skeins, 1);
  assert.equal(threadUsage(100000, 14, 2).skeins, Math.ceil(threadUsage(100000, 14, 2).strandMetres / 48));
});

test('estimateThread honours options', () => {
  const plan = planStitchPath(block(10, 10), {});
  const a = estimateThread(plan, { strands: 4 });
  const b = estimateThread(plan, { strands: 2 });
  assert.ok(Math.abs(a.colours[0].strandMetres - 2 * b.colours[0].strandMetres) < 1e-9);
  assert.equal(a.colours[0].paletteIndex, 0);
});
