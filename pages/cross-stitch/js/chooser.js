// Thread chooser: search by code, name or colour, and pick a DMC thread from a colour wheel,
// a lightness strip or a list.
//
// The first half of this file is pure logic and runs under Node. The second half builds DOM
// and takes a `document`. Nothing here touches the DOM when the module is imported.
import { DMC } from './dmc.js';
import { hexToRgb, rgbToHex, rgbToLab, deltaE2000 } from './color.js';

export const WHEEL_COUNT = 24; // threads plotted on the wheel and the strip
export const LIST_COUNT = 60; // rows listed for a colour query
const MIN_WHEEL_CHROMA = 30;

// ---------- Pure logic ----------

const HEX6 = /^[0-9a-f]{6}$/i;
const HEX3 = /^[0-9a-f]{3}$/i;

function colourResult(r, g, b) {
  return { kind: 'colour', rgb: [r, g, b], hex: rgbToHex(r, g, b) };
}

function parseRgbTriple(text) {
  const wrapped = /^rgba?\(\s*(.*?)\s*\)$/i.exec(text);
  const body = wrapped ? wrapped[1] : text;
  const parts = body.split(/\s*,\s*|\s+/);
  if (parts.length !== 3 || !parts.every((p) => /^\d{1,3}$/.test(p))) return null;
  const values = parts.map(Number);
  return values.every((v) => v <= 255) ? values : null;
}

// Decide whether the search text is a thread search or a colour.
//   {kind:'text', text}            search DMC codes and names
//   {kind:'colour', rgb, hex}      rgb is [r, g, b], hex is '#RRGGBB'
// Rules: with '#' the text is always a colour (3 or 6 hex digits). Six hex digits without
// '#' are a colour unless they are an exact DMC code. Three numbers from 0 to 255 are a
// colour. Everything else is a thread search, so `321` finds DMC 321.
export function parseQuery(text, dmc = DMC) {
  const trimmed = String(text ?? '').trim();
  if (trimmed.startsWith('#')) {
    const digits = trimmed.slice(1).trim();
    if (HEX6.test(digits)) return colourResult(...hexToRgb(digits));
    if (HEX3.test(digits)) return colourResult(...[...digits].map((d) => parseInt(d + d, 16)));
    return { kind: 'text', text: trimmed };
  }
  if (HEX6.test(trimmed)) {
    const exact = dmc.some((d) => d.code.toLowerCase() === trimmed.toLowerCase());
    return exact ? { kind: 'text', text: trimmed } : colourResult(...hexToRgb(trimmed));
  }
  const triple = parseRgbTriple(trimmed);
  if (triple) return colourResult(...triple);
  return { kind: 'text', text: trimmed };
}

// True when the text is the start of a colour that is not complete yet, such as `#87a` being
// typed towards `#87ae73`. The chooser keeps its last result while this is true.
export function isUnfinishedColour(text) {
  const trimmed = String(text ?? '').trim();
  if (parseQuery(trimmed).kind === 'colour') return false;
  return /^#[0-9a-f]{0,5}$/i.test(trimmed)
    || /^rgba?\(?[\d\s,]*$/i.test(trimmed)
    || /^\d{1,3}(\s*,\s*|\s+)\d{0,3}((\s*,\s*|\s+)\d{0,3})?$/.test(trimmed);
}

// Threads whose code or name contains every word of the text. An exact code is first, then
// codes that start with the text, then the rest in the order of `dmc`. Empty text gives all.
export function filterThreads(text, dmc = DMC) {
  const query = String(text ?? '').toLowerCase().trim();
  const words = query.split(/\s+/).filter(Boolean);
  if (!words.length) return [...dmc];
  const groups = [[], [], []];
  for (const d of dmc) {
    const code = d.code.toLowerCase();
    const haystack = `${code} ${d.name.toLowerCase()}`;
    if (!words.every((word) => haystack.includes(word))) continue;
    groups[code === query ? 0 : code.startsWith(query) ? 1 : 2].push(d);
  }
  return groups.flat();
}

export const labOfHex = (hex) => rgbToLab(...hexToRgb(hex));
export const chromaOf = (lab) => Math.hypot(lab[1], lab[2]);
const labOfThread = (d) => d.lab || labOfHex(d.hex);

// The n threads closest to targetLab by CIEDE2000, closest first.
// Each result is {code, name, hex, lab, deltaE}.
export function rankThreads(targetLab, dmc = DMC, n = dmc.length) {
  const scored = dmc.map((d) => {
    const lab = labOfThread(d);
    return { code: d.code, name: d.name, hex: d.hex, lab, deltaE: deltaE2000(targetLab, lab) };
  });
  scored.sort((p, q) => p.deltaE - q.deltaE);
  return scored.slice(0, Math.max(0, n));
}

// Radius of the wheel in chroma units, so that the plotted colours use most of the wheel.
export function wheelScale(labs) {
  let largest = 0;
  for (const lab of labs) largest = Math.max(largest, chromaOf(lab));
  return Math.max(MIN_WHEEL_CHROMA, Math.ceil((largest * 1.25) / 5) * 5);
}

// Position of a colour on the wheel, in a unit circle. Grey is at (0, 0). x grows towards
// red (+a*). y uses screen direction: it grows downwards, so yellow (+b*) has a negative y
// and is drawn at the top. A chroma above maxChroma is placed on the rim.
export function wheelPosition(lab, maxChroma) {
  const scale = maxChroma > 0 ? maxChroma : 1;
  let x = lab[1] / scale;
  let y = -lab[2] / scale;
  const length = Math.hypot(x, y);
  if (length > 1) {
    x /= length;
    y /= length;
  }
  return { x: x + 0, y: y + 0 }; // + 0 turns -0 into 0
}

// CIELAB (D65) to sRGB, clamped to 0..255. Used to draw the wheel background.
export function labToRgb(lab) {
  const fy = (lab[0] + 16) / 116;
  const fx = fy + lab[1] / 500;
  const fz = fy - lab[2] / 200;
  const inverse = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));
  const x = 0.95047 * inverse(fx);
  const y = inverse(fy);
  const z = 1.08883 * inverse(fz);
  const gamma = (v) => {
    const c = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
    return Math.max(0, Math.min(255, Math.round(c * 255)));
  };
  return [
    gamma(3.2404542 * x - 1.5371385 * y - 0.4985314 * z),
    gamma(-0.969266 * x + 1.8760108 * y + 0.041556 * z),
    gamma(0.0556434 * x - 0.2040259 * y + 1.0572252 * z),
  ];
}

export function describeThread(thread, deltaE, inPattern, isCurrent) {
  let text = `DMC ${thread.code} ${thread.name}`;
  if (Number.isFinite(deltaE)) text += `, difference ${deltaE.toFixed(1)}`;
  if (isCurrent) text += ', the current thread';
  else if (inPattern) text += ', in the pattern';
  return text;
}

// Choose a place for each label so that labels do not cover dots or other labels.
// dots: [{x, y, r, text}] in drawing units, most important first.
// Returns one entry per dot: {x, y, anchor} for the label, or null when the label is hidden.
export function placeLabels(dots, options = {}) {
  const { width = 320, height = 320, charWidth = 6.4, lineHeight = 11, obstacles = [] } = options;
  const taken = obstacles.map((o) => ({ ...o }));
  for (const d of dots) taken.push({ x0: d.x - d.r, y0: d.y - d.r, x1: d.x + d.r, y1: d.y + d.r, owner: d });
  const overlaps = (p, q) => p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;
  return dots.map((d) => {
    const w = d.text.length * charWidth;
    const gap = d.r + 3;
    const half = lineHeight / 2;
    const candidates = [
      { x: d.x + gap, y: d.y, anchor: 'start', x0: d.x + gap, y0: d.y - half },
      { x: d.x - gap, y: d.y, anchor: 'end', x0: d.x - gap - w, y0: d.y - half },
      { x: d.x, y: d.y - gap - half, anchor: 'middle', x0: d.x - w / 2, y0: d.y - gap - lineHeight },
      { x: d.x, y: d.y + gap + half, anchor: 'middle', x0: d.x - w / 2, y0: d.y + gap },
    ];
    for (const c of candidates) {
      const box = { x0: c.x0, y0: c.y0, x1: c.x0 + w, y1: c.y0 + lineHeight };
      if (box.x0 < 0 || box.y0 < 0 || box.x1 > width || box.y1 > height) continue;
      if (taken.some((t) => t.owner !== d && overlaps(box, t))) continue;
      taken.push(box);
      return { x: c.x, y: c.y, anchor: c.anchor };
    }
    return null;
  });
}

// Work out what the chooser shows for a search text.
//   candidates: the threads that can be chosen
//   reference:  {hex} of the colour the chooser was opened for, or null
// Returns {mode, target, plotted, list, maxChroma}:
//   mode 'colour': target is {rgb, hex, lab}; plotted and list are ranked by difference.
//   mode 'text':   target is null; plotted and list are the matching threads. When there is
//                  a reference, each thread still carries its difference from the reference.
export function chooserView(text, candidates, reference = null, counts = {}) {
  const { wheel = WHEEL_COUNT, list = LIST_COUNT } = counts;
  let query = parseQuery(text);
  if (query.kind === 'text' && query.text === '' && reference) query = parseQuery(reference.hex);
  const referenceLab = reference ? labOfHex(reference.hex) : null;

  if (query.kind === 'colour') {
    const target = { rgb: query.rgb, hex: query.hex, lab: rgbToLab(...query.rgb) };
    const ranked = rankThreads(target.lab, candidates, Math.max(wheel, list));
    const plotted = ranked.slice(0, wheel);
    return {
      mode: 'colour', target, plotted, list: ranked.slice(0, list),
      maxChroma: wheelScale([target.lab, ...plotted.map((t) => t.lab)]),
    };
  }
  const matches = filterThreads(query.text, candidates).map((d) => {
    const lab = labOfThread(d);
    return {
      code: d.code, name: d.name, hex: d.hex, lab,
      deltaE: referenceLab ? deltaE2000(referenceLab, lab) : NaN,
    };
  });
  const plotted = matches.slice(0, wheel);
  return { mode: 'text', target: null, plotted, list: matches, maxChroma: wheelScale(plotted.map((t) => t.lab)) };
}

// ---------- DOM ----------

const SVG_NS = 'http://www.w3.org/2000/svg';
const WHEEL = { size: 320, centre: 160, radius: 128 };
const STRIP = { width: 64, height: 320, top: 16, bottom: 304, x: 32, barHalf: 9 };

function node(document, tag, attrs, ...children) {
  const svg = attrs && attrs.svg;
  const element = svg ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (key === 'svg' || value === false || value === null || value === undefined) continue;
    if (key === 'text') element.textContent = value;
    else element.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children) if (child !== null && child !== undefined) element.append(child);
  return element;
}

const wheelImages = new Map();

// A soft picture of hue and chroma for the wheel background. It is a guide, not data.
// Returns a data URL, or null when the document has no canvas.
function wheelImage(document, maxChroma) {
  if (wheelImages.has(maxChroma)) return wheelImages.get(maxChroma);
  let url = null;
  try {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    const image = context.createImageData(size, size);
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const x = ((px + 0.5) / size) * 2 - 1;
        const y = ((py + 0.5) / size) * 2 - 1;
        const [r, g, b] = labToRgb([74, x * maxChroma, -y * maxChroma]);
        const i = (py * size + px) * 4;
        image.data[i] = r;
        image.data[i + 1] = g;
        image.data[i + 2] = b;
        image.data[i + 3] = 255;
      }
    }
    context.putImageData(image, 0, 0);
    url = canvas.toDataURL('image/png');
  } catch {
    url = null;
  }
  wheelImages.set(maxChroma, url);
  return url;
}

function ringStep(maxChroma) {
  if (maxChroma <= 40) return 10;
  if (maxChroma <= 90) return 20;
  return 40;
}

let chooserSeq = 0;

// Build a chooser. `document` is the page document.
// options.onConfirm(code) is called when the user confirms a thread.
// options.eyeDropper is the EyeDropper constructor when the browser has one.
// Returns {element, open, selectedCode, setQuery, focus}.
export function createChooser(document, options = {}) {
  const { onConfirm = () => {}, eyeDropper = null } = options;
  const id = `chooser-${++chooserSeq}`;
  const h = (tag, attrs, ...children) => node(document, tag, attrs, ...children);
  const s = (tag, attrs, ...children) => node(document, tag, { svg: true, ...attrs }, ...children);

  const search = h('input', {
    type: 'search', id: `${id}-search`, class: 'chooser-search', autocomplete: 'off', spellcheck: 'false',
    'aria-describedby': `${id}-examples`,
  });
  const colour = h('input', { type: 'color', id: `${id}-colour`, class: 'chooser-colour', value: '#808080' });
  const pick = eyeDropper ? h('button', { type: 'button', class: 'btn chooser-pick', text: 'Pick from screen' }) : null;
  const tools = h('div', { class: 'chooser-tools' },
    h('div', { class: 'field chooser-search-field' },
      h('label', { for: `${id}-search`, text: 'Search by DMC code, name or colour' }),
      search),
    h('div', { class: 'field chooser-colour-field' },
      h('label', { for: `${id}-colour`, text: 'Colour' }),
      colour),
    pick);
  const examples = h('p', { class: 'hint', id: `${id}-examples`, text: 'Examples: 989, forest, #87ae73, 135 174 115.' });
  const status = h('p', { class: 'chooser-status', role: 'status' });

  const wheel = s('svg', {
    class: 'chooser-wheel', viewBox: `0 0 ${WHEEL.size} ${WHEEL.size}`, role: 'group',
    'aria-label': 'Colour wheel. Hue goes around the circle. Colour strength grows from the centre outwards.',
  });
  const strip = s('svg', {
    class: 'chooser-strip', viewBox: `0 0 ${STRIP.width} ${STRIP.height}`, role: 'group',
    'aria-label': 'Lightness strip. Light colours are at the top. Dark colours are at the bottom.',
  });
  const plot = h('div', { class: 'chooser-plot' }, wheel, strip);

  const halfTarget = h('div', { class: 'chooser-half chooser-half-target' });
  const halfThread = h('div', { class: 'chooser-half chooser-half-thread' });
  const captionTarget = h('p', { class: 'chooser-caption' });
  const captionThread = h('p', { class: 'chooser-caption chooser-caption-thread' });
  const difference = h('p', { class: 'chooser-difference' });
  const compare = h('div', { class: 'chooser-compare' },
    h('div', { class: 'chooser-swatch', 'aria-hidden': 'true' }, halfTarget, halfThread),
    h('div', { class: 'chooser-captions' }, captionTarget, captionThread),
    difference);

  const helper = h('p', {
    class: 'hint chooser-helper',
    text: 'The wheel shows hue around the circle and colour strength from the centre outwards. The strip shows light and dark.',
  });
  const note = h('p', { class: 'hint chooser-note' });
  const list = h('ul', { class: 'chooser-list', 'aria-label': 'Matching threads' });
  const selectedText = h('p', { class: 'chooser-selected', 'aria-live': 'polite' });
  const use = h('button', { type: 'button', class: 'btn btn-primary chooser-use', text: 'Use this thread', disabled: true });
  const footer = h('div', { class: 'chooser-footer' }, selectedText, use);
  const element = h('div', { class: 'chooser' },
    tools, examples, status,
    h('div', { class: 'chooser-visual' }, plot, compare),
    helper, note, list, footer);

  const state = {
    candidates: [], inPattern: new Set(), reference: null, referenceLabel: 'Your colour',
    current: null, view: null, byCode: new Map(), selected: null, hot: null, lastText: null,
  };
  const label = (thread) => describeThread(thread, thread.deltaE, state.inPattern.has(thread.code), thread.code === state.current);

  // Every element that shows one thread: the wheel dot, the strip dot and the list row.
  const marks = (code) => (code === null ? [] : element.querySelectorAll(`[data-code="${code}"]`));

  function drawWheel() {
    const { view } = state;
    const { centre, radius, size } = WHEEL;
    const clip = `${id}-clip`;
    const parts = [
      s('defs', null, s('clipPath', { id: clip }, s('circle', { cx: centre, cy: centre, r: radius }))),
      s('circle', { class: 'chooser-wheel-base', cx: centre, cy: centre, r: radius }),
    ];
    const url = wheelImage(document, view.maxChroma);
    if (url) {
      parts.push(s('image', {
        class: 'chooser-wheel-image', href: url, x: centre - radius, y: centre - radius,
        width: radius * 2, height: radius * 2, 'clip-path': `url(#${clip})`, preserveAspectRatio: 'none',
      }));
    }
    const step = ringStep(view.maxChroma);
    for (let chroma = step; chroma < view.maxChroma; chroma += step) {
      const r = (chroma / view.maxChroma) * radius;
      parts.push(
        s('circle', { class: 'chooser-ring', cx: centre, cy: centre, r }),
        s('text', { class: 'chooser-ring-label', x: centre + 3, y: centre + r - 3, text: String(chroma) }));
    }
    parts.push(
      s('circle', { class: 'chooser-rim', cx: centre, cy: centre, r: radius }),
      s('circle', { class: 'chooser-grey', cx: centre, cy: centre, r: 2 }));

    const place = (lab) => {
      const p = wheelPosition(lab, view.maxChroma);
      return { x: centre + p.x * radius, y: centre + p.y * radius };
    };
    const obstacles = [];
    if (view.target) {
      const t = place(view.target.lab);
      obstacles.push({ x0: t.x - 12, y0: t.y - 12, x1: t.x + 12, y1: t.y + 12 });
      parts.push(s('g', { class: 'chooser-target', 'aria-hidden': 'true' },
        s('path', { class: 'chooser-target-under', d: `M${t.x - 19} ${t.y}H${t.x - 6}M${t.x + 6} ${t.y}H${t.x + 19}M${t.x} ${t.y - 19}V${t.y - 6}M${t.x} ${t.y + 6}V${t.y + 19}` }),
        s('circle', { class: 'chooser-target-under', cx: t.x, cy: t.y, r: 11 }),
        s('path', { class: 'chooser-target-line', d: `M${t.x - 19} ${t.y}H${t.x - 6}M${t.x + 6} ${t.y}H${t.x + 19}M${t.x} ${t.y - 19}V${t.y - 6}M${t.x} ${t.y + 6}V${t.y + 19}` }),
        s('circle', { class: 'chooser-target-line', cx: t.x, cy: t.y, r: 11 })));
    }
    const dots = view.plotted.map((thread) => ({ ...place(thread.lab), r: 7, text: thread.code, thread }));
    const labels = placeLabels(dots, { width: size, height: size, obstacles });
    // The closest thread is drawn last, so that it is on top where dots overlap.
    for (let i = dots.length - 1; i >= 0; i--) {
      const dot = dots[i];
      const spot = labels[i];
      parts.push(s('g', {
        class: 'chooser-dot', 'data-code': dot.thread.code, role: 'button', tabindex: 0,
        'aria-label': label(dot.thread),
      },
        s('circle', { class: 'chooser-hit', cx: dot.x, cy: dot.y, r: 24 }),
        s('circle', { class: 'chooser-halo', cx: dot.x, cy: dot.y, r: 11 }),
        s('circle', { class: 'chooser-disc', cx: dot.x, cy: dot.y, r: dot.r, fill: dot.thread.hex }),
        s('text', {
          class: spot ? 'chooser-label' : 'chooser-label chooser-label-spare',
          x: spot ? spot.x : dot.x, y: spot ? spot.y : dot.y - 15,
          'text-anchor': spot ? spot.anchor : 'middle', 'dominant-baseline': 'central', text: dot.thread.code,
        })));
    }
    wheel.replaceChildren(...parts);
  }

  function drawStrip() {
    const { view } = state;
    const { top, bottom, x, barHalf, width } = STRIP;
    const yOf = (L) => bottom - (Math.max(0, Math.min(100, L)) / 100) * (bottom - top);
    const gradient = `${id}-light`;
    const stops = [];
    for (let L = 100; L >= 0; L -= 10) {
      const [r, g, b] = labToRgb([L, 0, 0]);
      stops.push(s('stop', { offset: `${100 - L}%`, 'stop-color': `rgb(${r},${g},${b})` }));
    }
    const parts = [
      s('defs', null, s('linearGradient', { id: gradient, x1: 0, y1: 0, x2: 0, y2: 1 }, ...stops)),
      s('rect', {
        class: 'chooser-strip-bar', x: x - barHalf, y: top, width: barHalf * 2, height: bottom - top,
        rx: 3, fill: `url(#${gradient})`,
      }),
      s('text', { class: 'chooser-strip-end', x, y: 9, 'text-anchor': 'middle', text: 'Light' }),
      s('text', { class: 'chooser-strip-end', x, y: 317, 'text-anchor': 'middle', text: 'Dark' }),
    ];
    if (view.target) {
      const y = yOf(view.target.lab[0]);
      parts.push(s('g', { class: 'chooser-target', 'aria-hidden': 'true' },
        s('path', { class: 'chooser-target-under', d: `M4 ${y}H${width - 4}` }),
        s('path', { class: 'chooser-target-line', d: `M4 ${y}H${width - 4}` })));
    }
    for (let i = view.plotted.length - 1; i >= 0; i--) {
      const thread = view.plotted[i];
      const y = yOf(thread.lab[0]);
      // The wheel dot is the tab stop for this thread. The strip dot can be clicked or tapped.
      parts.push(s('g', {
        class: 'chooser-dot', 'data-code': thread.code, role: 'button', tabindex: -1,
        'aria-label': label(thread),
      },
        s('circle', { class: 'chooser-hit', cx: x, cy: y, r: 24 }),
        s('circle', { class: 'chooser-halo', cx: x, cy: y, r: 10 }),
        s('circle', { class: 'chooser-disc', cx: x, cy: y, r: 6, fill: thread.hex })));
    }
    strip.replaceChildren(...parts);
  }

  function drawList() {
    const rows = state.view.list.map((thread) => {
      const known = state.inPattern.has(thread.code);
      return h('li', null,
        h('button', {
          type: 'button', class: 'chooser-row', 'data-code': thread.code, 'aria-pressed': 'false',
          'aria-label': label(thread),
        },
          h('span', { class: 'chip chip-small', style: `background:${thread.hex}` }),
          h('span', { class: 'code', text: thread.code }),
          h('span', { class: 'name', text: thread.name }),
          thread.code === state.current ? h('span', { class: 'tag', text: 'current thread' })
            : known ? h('span', { class: 'tag', text: 'in the pattern' }) : null,
          h('span', { class: 'hex', text: thread.hex.toUpperCase() }),
          h('span', { class: 'delta', text: Number.isFinite(thread.deltaE) ? thread.deltaE.toFixed(1) : '' })));
    });
    list.replaceChildren(...rows);
  }

  function drawCompare() {
    const { view, reference } = state;
    const thread = state.byCode.get(state.hot ?? state.selected) || null;
    // Left half: the colour typed in the search box, or else the colour the chooser opened with.
    let left = null;
    if (view && view.target) left = { hex: view.target.hex, label: search.value.trim() ? 'Your colour' : state.referenceLabel };
    else if (reference) left = { hex: reference.hex, label: state.referenceLabel };
    const leftHex = left ? left.hex : thread ? thread.hex : 'transparent';
    halfTarget.style.background = leftHex;
    halfThread.style.background = thread ? thread.hex : leftHex;
    captionTarget.textContent = left ? `${left.label} ${left.hex.toUpperCase()}` : '';
    captionThread.textContent = thread ? `DMC ${thread.code} ${thread.hex.toUpperCase()}` : 'No thread selected';
    difference.textContent = left && thread && Number.isFinite(thread.deltaE)
      ? `Difference ${thread.deltaE.toFixed(1)} (CIEDE2000). Under 2 is hard to see.`
      : '';
  }

  function drawSelected() {
    const thread = state.byCode.get(state.selected) || null;
    selectedText.textContent = thread ? `Selected: DMC ${thread.code} ${thread.name}` : 'No thread is selected.';
    use.disabled = !thread;
  }

  function select(code) {
    for (const mark of marks(state.selected)) {
      mark.classList.remove('is-selected');
      if (mark.hasAttribute('aria-pressed')) mark.setAttribute('aria-pressed', 'false');
    }
    state.selected = state.byCode.has(code) ? code : null;
    for (const mark of marks(state.selected)) {
      mark.classList.add('is-selected');
      if (mark.hasAttribute('aria-pressed')) mark.setAttribute('aria-pressed', 'true');
    }
    drawCompare();
    drawSelected();
  }

  function setHot(code) {
    const next = code !== null && state.byCode.has(code) ? code : null;
    if (next === state.hot) return;
    for (const mark of marks(state.hot)) mark.classList.remove('is-hot');
    state.hot = next;
    for (const mark of marks(state.hot)) mark.classList.add('is-hot');
    drawCompare();
  }

  function confirm(code) {
    const chosen = code ?? state.selected;
    if (chosen === null || !state.byCode.has(chosen)) return;
    onConfirm(chosen);
  }

  function update() {
    const text = search.value;
    if (isUnfinishedColour(text) && state.view) {
      status.textContent = text.trim().startsWith('#')
        ? 'Type 3 or 6 hex digits after #.'
        : 'Type three numbers from 0 to 255.';
      return;
    }
    const view = chooserView(text, state.candidates, state.reference);
    const previous = state.selected;
    state.view = view;
    state.hot = null;
    state.selected = null;
    state.byCode = new Map();
    for (const thread of view.list) state.byCode.set(thread.code, thread);
    for (const thread of view.plotted) state.byCode.set(thread.code, thread);
    if (view.target) colour.value = view.target.hex.toLowerCase();
    drawWheel();
    drawStrip();
    drawList();
    const count = view.plotted.length;
    if (!view.list.length) {
      status.textContent = state.candidates.length ? 'No thread matches this search.' : 'There is no other thread to choose.';
    } else if (view.mode === 'colour') {
      status.textContent = `The ${count} closest ${count === 1 ? 'thread' : 'threads'} to ${view.target.hex} ${count === 1 ? 'is' : 'are'} on the wheel. The closest is first in the list.`;
    } else {
      const total = view.list.length;
      status.textContent = total > count
        ? `${total} threads match. The first ${count} are on the wheel.`
        : `${total} ${total === 1 ? 'thread matches' : 'threads match'}.`;
    }
    // Keep the selection while the user refines a text search. A new colour selects its closest thread.
    const keep = view.mode === 'text' && state.lastText !== null && state.byCode.has(previous);
    state.lastText = text;
    // The current thread is not selected at the start, because choosing it changes nothing.
    const first = view.list.find((thread) => thread.code !== state.current) || view.list[0];
    select(keep ? previous : first ? first.code : null);
    list.scrollTop = 0;
  }

  const codeOf = (event) => {
    const mark = event.target && event.target.closest ? event.target.closest('[data-code]') : null;
    return mark && element.contains(mark) ? mark.getAttribute('data-code') : null;
  };

  search.addEventListener('input', update);
  search.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== 'ArrowDown') return;
    event.preventDefault(); // Enter in the search box moves to the list. It does not confirm.
    const row = list.querySelector('.chooser-row.is-selected') || list.querySelector('.chooser-row');
    if (row) row.focus();
  });
  colour.addEventListener('input', () => {
    search.value = colour.value;
    update();
  });
  if (pick) {
    pick.addEventListener('click', async () => {
      try {
        const result = await new eyeDropper().open();
        const parsed = parseQuery(result.sRGBHex);
        if (parsed.kind !== 'colour') return;
        search.value = parsed.hex.toLowerCase();
        update();
      } catch {
        // The user pressed Escape. Nothing changes.
      }
    });
  }
  element.addEventListener('click', (event) => {
    const code = codeOf(event);
    if (code !== null) select(code);
  });
  element.addEventListener('dblclick', (event) => {
    const code = codeOf(event);
    if (code !== null) confirm(code);
  });
  element.addEventListener('keydown', (event) => {
    const code = codeOf(event);
    if (code === null) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      select(code);
      confirm(code);
    } else if (event.key === ' ') {
      event.preventDefault();
      select(code);
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && event.target.classList.contains('chooser-row')) {
      const item = event.target.parentNode;
      const next = event.key === 'ArrowDown' ? item.nextElementSibling : item.previousElementSibling;
      const row = next ? next.querySelector('.chooser-row') : null;
      if (!row) return;
      event.preventDefault();
      row.focus();
      select(row.getAttribute('data-code'));
    }
  });
  element.addEventListener('pointerover', (event) => setHot(codeOf(event)));
  element.addEventListener('pointerleave', () => setHot(null));
  element.addEventListener('focusin', (event) => setHot(codeOf(event)));
  element.addEventListener('focusout', () => setHot(null));
  use.addEventListener('click', () => confirm());

  return {
    element,
    // candidates: threads that can be chosen. reference: {hex} or null, the starting target.
    // inPattern: codes already in the pattern. showSearch: false hides the search tools.
    // current: the code of the thread that is being replaced, when it is one of the candidates.
    open(config = {}) {
      state.candidates = config.candidates || DMC;
      state.inPattern = new Set(config.inPattern || []);
      state.reference = config.reference || null;
      state.referenceLabel = config.referenceLabel || 'Your colour';
      state.current = config.current ?? null;
      state.view = null;
      state.lastText = null;
      const showSearch = config.showSearch !== false;
      tools.hidden = !showSearch;
      examples.hidden = !showSearch;
      note.textContent = config.note || '';
      note.hidden = !config.note;
      search.value = '';
      update();
    },
    setQuery(text) {
      search.value = text;
      update();
    },
    selectedCode: () => state.selected,
    focus() {
      if (!tools.hidden) search.focus();
      else (list.querySelector('.chooser-row') || use).focus();
    },
  };
}
