import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hexToRgb, rgbToHex, rgbToLab, deltaE2000, nearestDmc } from '../js/color.js';

test('hex and rgb round trip', () => {
  assert.deepEqual(hexToRgb('#FF8000'), [255, 128, 0]);
  assert.deepEqual(hexToRgb('00ff00'), [0, 255, 0]);
  assert.equal(rgbToHex(255, 128, 0), '#FF8000');
  assert.equal(rgbToHex(-5, 300, 0.4), '#00FF00');
  assert.throws(() => hexToRgb('#12'));
});

test('rgbToLab known values', () => {
  const near = (a, b, tol = 0.05) => a.every((v, i) => Math.abs(v - b[i]) < tol);
  assert.ok(near(rgbToLab(255, 255, 255), [100, 0, 0]));
  assert.ok(near(rgbToLab(0, 0, 0), [0, 0, 0]));
  assert.ok(near(rgbToLab(255, 0, 0), [53.24, 80.09, 67.2], 0.1));
  assert.ok(near(rgbToLab(0, 0, 255), [32.3, 79.19, -107.86], 0.1));
});

// Sharma, Wu, Dalal (2005) published test data.
const SHARMA = [
  [[50, 2.6772, -79.7751], [50, 0, -82.7485], 2.0425],
  [[50, 3.1571, -77.2803], [50, 0, -82.7485], 2.8615],
  [[50, 2.8361, -74.02], [50, 0, -82.7485], 3.4412],
  [[50, -1.3802, -84.2814], [50, 0, -82.7485], 1.0],
  [[50, -1.1848, -84.8006], [50, 0, -82.7485], 1.0],
  [[50, -0.9009, -85.5211], [50, 0, -82.7485], 1.0],
  [[50, 0, 0], [50, -1, 2], 2.3669],
  [[50, -1, 2], [50, 0, 0], 2.3669],
  [[50, 2.49, -0.001], [50, -2.49, 0.0009], 7.1792],
  [[60.2574, -34.0099, 36.2677], [60.4626, -34.1751, 39.4387], 1.2644],
  [[63.0109, -31.0961, -5.8663], [62.8187, -29.7946, -4.0864], 1.263],
  [[61.2901, 3.7196, -5.3901], [61.4292, 2.248, -4.962], 1.8731],
  [[2.0776, 0.0795, -1.135], [0.9033, -0.0636, -0.5514], 0.9082],
  [[50, 2.5, 0], [73, 25, -18], 27.1492],
  [[50, 2.5, 0], [61, -5, 29], 22.8977],
];

test('deltaE2000 matches Sharma test pairs', () => {
  for (const [a, b, want] of SHARMA) {
    assert.ok(Math.abs(deltaE2000(a, b) - want) < 1e-4, `${a} vs ${b}: ${deltaE2000(a, b)} want ${want}`);
  }
});

test('nearestDmc', () => {
  const black = nearestDmc(rgbToLab(0, 0, 0));
  assert.equal(black.length, 1);
  assert.equal(black[0].code, '310');
  assert.ok(black[0].deltaE < 0.01);
  const three = nearestDmc(rgbToLab(0, 0, 0), 3);
  assert.equal(three.length, 3);
  assert.ok(three[0].deltaE <= three[1].deltaE && three[1].deltaE <= three[2].deltaE);
  const without = nearestDmc(rgbToLab(0, 0, 0), 1, new Set(['310']));
  assert.notEqual(without[0].code, '310');
  assert.equal(nearestDmc(rgbToLab(0, 0, 0), 1, ['310'])[0].code, without[0].code);
});
