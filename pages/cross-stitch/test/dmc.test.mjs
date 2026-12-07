import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DMC } from '../js/dmc.js';

const by = (code) => DMC.find((c) => c.code === code);
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

test('row count in range', () => {
  assert.ok(DMC.length >= 440 && DMC.length <= 520, String(DMC.length));
});

test('codes are unique and hex values valid', () => {
  assert.equal(new Set(DMC.map((c) => c.code)).size, DMC.length);
  for (const c of DMC) {
    assert.match(c.hex, /^#[0-9A-F]{6}$/, c.code);
    assert.ok(c.name.length > 0, c.code);
  }
});

test('spot values', () => {
  assert.equal(by('310').hex, '#000000');
  for (const code of ['B5200', 'BLANC']) {
    assert.ok(rgb(by(code).hex).every((v) => v > 240), code);
  }
  const [r, g] = rgb(by('321').hex);
  assert.ok(r > 150 && g < 60);
  const [r7, , b7] = rgb(by('796').hex);
  assert.ok(b7 > r7 && b7 > 80);
});

test('floss.R corrections applied', () => {
  const fixed = { 309: '#BA4A4A', 3609: '#F4AED5', 225: '#FFDFD5', 210: '#C39FC3', 3755: '#93B4CE',
    3849: '#52B3AE', 3848: '#419392', 890: '#174923', 3830: '#B95544',
    221: '#883E43', 910: '#187E56', 699: '#056517', 869: '#835E39', 434: '#985E33' };
  for (const [code, hex] of Object.entries(fixed)) assert.equal(by(code).hex, hex, code);
});
