// Page controller: state, events, pipeline scheduling and saved settings.
//
// Pipeline (see the spec, section 3). Each stage reruns when one of its inputs changes:
//   1 RASTER    image + width/height/fit            -> samples
//   2 QUANTIZE  samples + colour settings           -> base pattern
//   3 EDITS     base pattern + swaps and paints     -> pattern
//   4 PLAN      pattern + stitching settings        -> plan, estimates, progress, order

import { DMC } from './dmc.js';
import { hexToRgb, rgbToLab, deltaE2000 } from './color.js';
import { quantize } from './quantize.js';
import { emptyEdits, applyEdits, countStitches } from './pattern.js';
import { planStitchPath, planEvents, progressTable } from './planner.js';
import { estimateThread, FABRICS, getFabric, finishedSize, fabricToCut, hoopSuggestion } from './thread.js';
import { assignSymbols } from './symbols.js';
import { buildInstructionsHtml, formatCount } from './instructions.js';
import { loadImageFile, loadImageUrl, rasterise } from './raster.js';
import { Preview } from './render.js';
import { createChooser, parseQuery } from './chooser.js';

const STORAGE_KEY = 'cross-stitch-maker:v1';
const STAGE = { RASTER: 1, QUANTIZE: 2, EDITS: 3, PLAN: 4, NONE: 9 };
const DEBOUNCE_MS = 150;
const NEVER = 0x7fffffff;

const DEFAULTS = {
  width: 80,
  height: 80,
  lockAspect: true,
  fit: 'contain',
  shape: 'rectangle',
  background: 'transparent',
  backgroundColour: '#ffffff',
  tolerance: 8,
  maxColours: 8,
  matching: 'closest',
  edges: 'crisp',
  dither: false,
  tidySmallShapes: true,
  minCluster: 2,
  fabricId: 'aida-14',
  fabricColour: '#f7f6f1',
  strands: 2,
  marginCm: 7.5,
  start: 'centre',
  maxCarry: 4,
  topLeg: '\\',
  cutLengthCm: 45,
  chartStyle: 'tint',
  zoomChart: true,
  view: 'stitched',
  speed: 'normal',
};

// [min, max, whole numbers only]
const LIMITS = {
  width: [5, 300, true],
  height: [5, 300, true],
  tolerance: [0, 40, true],
  maxColours: [2, 40, true],
  minCluster: [0, 6, true],
  strands: [1, 4, true],
  marginCm: [2, 20, false],
  maxCarry: [0, 7, true],
  cutLengthCm: [15, 100, true],
};

const CHOICES = {
  fit: ['contain', 'cover'],
  shape: ['rectangle', 'ellipse'],
  background: ['transparent', 'auto', 'colour'],
  matching: ['closest', 'vivid'],
  edges: ['crisp', 'smooth'],
  start: ['centre', 'top-left'],
  topLeg: ['\\', '/'],
  chartStyle: ['tint', 'full', 'symbols'],
  view: ['stitched', 'chart', 'order'],
  speed: ['slow', 'normal', 'fast'],
  fabricId: FABRICS.map((f) => f.id),
};

// The first pipeline stage that reads each setting. Settings not listed only change the display.
const STAGE_OF = {
  width: STAGE.RASTER,
  height: STAGE.RASTER,
  fit: STAGE.RASTER,
  shape: STAGE.QUANTIZE,
  background: STAGE.QUANTIZE,
  backgroundColour: STAGE.QUANTIZE,
  tolerance: STAGE.QUANTIZE,
  maxColours: STAGE.QUANTIZE,
  matching: STAGE.QUANTIZE,
  edges: STAGE.QUANTIZE,
  dither: STAGE.QUANTIZE,
  tidySmallShapes: STAGE.QUANTIZE,
  minCluster: STAGE.QUANTIZE,
  fabricId: STAGE.PLAN,
  strands: STAGE.PLAN,
  start: STAGE.PLAN,
  maxCarry: STAGE.PLAN,
  topLeg: STAGE.PLAN,
  cutLengthCm: STAGE.PLAN,
};

const FABRIC_COLOURS = [
  ['White', '#f7f6f1'],
  ['Antique white', '#ece2cc'],
  ['Natural linen', '#cdbf9f'],
  ['Pale blue', '#bdd0de'],
  ['Navy', '#1f2a44'],
  ['Black', '#1a1b1d'],
];

// Seconds for a full playback, per speed.
const PLAY_SECONDS = { slow: 120, normal: 45, fast: 15 };
const MIN_LEGS_PER_SECOND = 8;

const $ = (id) => document.getElementById(id);

const dom = {
  controls: $('controls'),
  file: $('file'),
  imageInfo: $('image-info'),
  circlePreset: $('circle-preset'),
  sizeFinished: $('size-finished'),
  sizeCut: $('size-cut'),
  sizeHoop: $('size-hoop'),
  colourCount: $('colour-count'),
  fabric: $('fabric'),
  fabricPreset: $('fabric-preset'),
  title: $('title'),
  openInstructions: $('open-instructions'),
  downloadInstructions: $('download-instructions'),
  preview: $('preview'),
  stage: $('stage'),
  canvas: $('canvas'),
  empty: $('empty'),
  chooseFile: $('choose-file'),
  busy: $('busy'),
  message: $('message'),
  zoomIn: $('zoom-in'),
  zoomOut: $('zoom-out'),
  zoomFit: $('zoom-fit'),
  paintToggle: $('paint-toggle'),
  paintColour: $('paint-colour'),
  orderControls: $('order-controls'),
  play: $('play'),
  orderSlider: $('order-slider'),
  orderCaption: $('order-caption'),
  cellInfo: $('cell-info'),
  paletteEmpty: $('palette-empty'),
  paletteContent: $('palette-content'),
  threadSummary: $('thread-summary'),
  fabricHint: $('fabric-hint'),
  threadsBody: $('threads-body'),
  totalStitches: $('total-stitches'),
  editsEmpty: $('edits-empty'),
  editsList: $('edits-list'),
  clearPaints: $('clear-paints'),
  picker: $('picker'),
  pickerClose: $('picker-close'),
  pickerChooser: $('picker-chooser'),
  backgroundColour: $('background-colour'),
  backgroundPick: $('background-pick'),
  pickerTitle: $('picker-title'),
  pickerCurrent: $('picker-current'),
};

const settings = loadSettings();

const state = {
  image: null,
  aspect: 1, // image width / height
  title: '',
  samples: null,
  base: null,
  edits: emptyEdits(),
  pattern: null,
  plan: null, // plan, estimates, progress and order belong to `planned`
  estimates: null,
  progress: [],
  order: null,
  planned: null, // the pattern object the plan was made for
  hover: null,
  paintOn: false,
  paintCode: null, // DMC code, or null for "unstitch"
  paintExtras: [], // DMC codes chosen with "Another thread…" for the paint tool
  needFit: true,
  playing: false,
  exportUrl: null,
};

const preview = new Preview(dom.canvas);

// ---------- Helpers ----------

function el(tag, attrs, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === false || value === null || value === undefined) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'style') node.style.cssText = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children) if (child !== null && child !== undefined) node.append(child);
  return node;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// A square of the thread colour with the chart symbol on it.
function chip(entry, small) {
  const [r, g, b] = entry.rgb;
  const light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.55;
  return el('span', {
    class: small ? 'chip chip-small' : 'chip',
    style: `background:rgb(${r},${g},${b});color:${light ? '#1c2422' : '#ffffff'}`,
    'aria-hidden': 'true',
    text: entry.symbol || '',
  });
}

let dmcIndex = null;
function lookup(code) {
  if (!dmcIndex) {
    dmcIndex = new Map();
    for (const d of DMC) {
      const rgb = hexToRgb(d.hex);
      dmcIndex.set(d.code, { code: d.code, name: d.name, hex: d.hex, rgb, lab: rgbToLab(rgb[0], rgb[1], rgb[2]) });
    }
  }
  return dmcIndex.get(code);
}

// symbols.js returns a list of symbols. pattern.js expects the palette with `symbol` set.
function withSymbols(palette) {
  const symbols = assignSymbols(palette);
  return palette.map((entry, i) => ({ ...entry, symbol: symbols[i] }));
}

function threadLabel(code) {
  const entry = lookup(code);
  return entry ? `${entry.code} ${entry.name}` : String(code);
}

function showMessage(text) {
  dom.message.textContent = text;
  dom.message.hidden = !text;
}

// ---------- Settings ----------

function sanitise(key, value) {
  if (LIMITS[key]) {
    const [lo, hi, whole] = LIMITS[key];
    let n = Number(value);
    if (!Number.isFinite(n)) return undefined;
    if (whole) n = Math.round(n);
    return clamp(n, lo, hi);
  }
  if (CHOICES[key]) return CHOICES[key].includes(value) ? value : undefined;
  if (key === 'fabricColour' || key === 'backgroundColour') {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : undefined;
  }
  if (typeof DEFAULTS[key] === 'boolean') return typeof value === 'boolean' ? value : undefined;
  return undefined;
}

function loadSettings() {
  const result = { ...DEFAULTS };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      for (const key of Object.keys(DEFAULTS)) {
        const value = sanitise(key, saved[key]);
        if (value !== undefined) result[key] = value;
      }
    }
  } catch {
    // Storage is blocked or the saved value is damaged. The defaults are used.
  }
  return result;
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage is blocked. The settings last for this visit only.
  }
}

// Write the settings into the controls.
function syncControls() {
  for (const input of document.querySelectorAll('[data-setting]')) {
    const value = settings[input.dataset.setting];
    if (input.type === 'checkbox') input.checked = Boolean(value);
    else if (input.type === 'radio') input.checked = input.value === value;
    else if (document.activeElement !== input || input.type !== 'number' || Number(input.value) !== value) {
      input.value = String(value);
    }
  }
  for (const out of document.querySelectorAll('[data-out]')) {
    out.textContent = String(settings[out.dataset.out]);
  }
  $('tolerance').disabled = settings.background === 'transparent';
  dom.backgroundColour.disabled = settings.background !== 'colour';
  $('dither').disabled = settings.edges !== 'smooth';
  $('tidy-small-shapes').disabled = settings.edges !== 'crisp';
  const preset = FABRIC_COLOURS.find(([, hex]) => hex === settings.fabricColour);
  dom.fabricPreset.value = preset ? preset[1] : 'custom';
}

function heightForWidth(width) {
  return clamp(Math.round(width / state.aspect), 5, 300);
}

function widthForHeight(height) {
  return clamp(Math.round(height * state.aspect), 5, 300);
}

function sizeChanged() {
  if (state.edits.paints.size) state.edits.paints.clear();
  state.needFit = true;
}

function setSetting(key, raw) {
  const value = sanitise(key, raw);
  if (value === undefined || value === settings[key]) {
    syncControls();
    return;
  }
  settings[key] = value;
  let stage = STAGE_OF[key] || STAGE.NONE;

  if (key === 'width' || key === 'height') {
    if (settings.lockAspect && state.image) {
      if (key === 'width') settings.height = heightForWidth(value);
      else settings.width = widthForHeight(value);
    }
    sizeChanged();
  } else if (key === 'lockAspect' && value && state.image) {
    const height = heightForWidth(settings.width);
    if (height !== settings.height) {
      settings.height = height;
      sizeChanged();
      stage = STAGE.RASTER;
    }
  } else if (key === 'fabricId') {
    settings.strands = getFabric(value).defaultStrands;
  } else if (key === 'view') {
    updateView();
  }

  saveSettings();
  syncControls();
  updateSizeReadout();
  if (stage !== STAGE.NONE) {
    invalidate(stage);
  } else {
    if (key === 'fabricColour') updateFabricHint();
    drawPreview();
  }
}

// ---------- Pipeline ----------

let dirty = STAGE.NONE;
let timer = 0;
let running = false;

function setBusy(on) {
  dom.busy.hidden = !on;
  dom.stage.setAttribute('aria-busy', on ? 'true' : 'false');
  updateExportButtons();
}

function invalidate(stage, delay = DEBOUNCE_MS) {
  if (!state.image) return;
  dirty = Math.min(dirty, stage);
  setBusy(true);
  clearTimeout(timer);
  timer = setTimeout(runPipeline, delay);
}

// Wait until the browser has painted, so the busy state is visible before heavy work.
const nextPaint = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

async function runPipeline() {
  if (running) return; // the running loop reads `dirty` again before it ends
  running = true;
  try {
    while (dirty !== STAGE.NONE) {
      const from = dirty;
      dirty = STAGE.NONE;
      await nextPaint();
      if (dirty <= from) continue; // an earlier or equal stage was requested while waiting

      if (from <= STAGE.RASTER) {
        state.samples = await rasterise(state.image, {
          width: settings.width,
          height: settings.height,
          fit: settings.fit,
        });
        if (dirty <= STAGE.RASTER) continue;
      }
      if (from <= STAGE.QUANTIZE) {
        if (dirty === STAGE.QUANTIZE) dirty = STAGE.NONE; // this run reads the newest settings
        state.base = await quantizeSamples(state.samples, quantizeOptions());
        if (dirty <= STAGE.QUANTIZE) continue;
      }
      dirty = STAGE.NONE; // the remaining stages run without a pause and read the newest settings
      applyEditsNow();
      planNow();
      showMessage('');
      renderAll();
    }
  } catch (err) {
    dirty = STAGE.NONE;
    showMessage(`The pattern could not be made. ${err && err.message ? err.message : ''}`.trim());
  } finally {
    running = false;
    setBusy(false);
  }
}

function quantizeOptions() {
  return {
    shape: settings.shape,
    background: settings.background,
    backgroundColour: settings.backgroundColour,
    tolerance: settings.tolerance,
    maxColours: settings.maxColours,
    matching: settings.matching,
    edges: settings.edges,
    dither: settings.edges === 'smooth' && settings.dither,
    tidySmallShapes: settings.edges === 'crisp' && settings.tidySmallShapes,
    minCluster: settings.minCluster,
  };
}

// Quantising runs in a worker so that the page stays responsive. The worker is built from a
// Blob so that no extra file is needed. When workers are not available, it runs on the page.
const quantizer = { worker: null, usable: typeof Worker === 'function', pending: new Map(), seq: 0, sent: null };

function startWorker() {
  const moduleUrl = new URL('./quantize.js', import.meta.url).href;
  const source = `import { quantize } from ${JSON.stringify(moduleUrl)};
let samples = null;
self.onmessage = (event) => {
  const message = event.data;
  if (message.samples) samples = message.samples;
  try {
    self.postMessage({ id: message.id, pattern: quantize(samples, message.options) });
  } catch (err) {
    self.postMessage({ id: message.id, error: String((err && err.message) || err) });
  }
};`;
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const worker = new Worker(url, { type: 'module' });
  worker.onmessage = (event) => {
    const { id, pattern, error } = event.data;
    const job = quantizer.pending.get(id);
    if (!job) return;
    quantizer.pending.delete(id);
    if (error) job.reject(Object.assign(new Error(error), { fromQuantize: true }));
    else job.resolve(pattern);
  };
  worker.onerror = (event) => {
    event.preventDefault();
    quantizer.usable = false;
    quantizer.worker = null;
    quantizer.sent = null;
    worker.terminate();
    for (const job of quantizer.pending.values()) job.reject(new Error('The background worker failed.'));
    quantizer.pending.clear();
  };
  return worker;
}

function quantizeInWorker(samples, options) {
  return new Promise((resolve, reject) => {
    if (!quantizer.worker) quantizer.worker = startWorker();
    const id = ++quantizer.seq;
    quantizer.pending.set(id, { resolve, reject });
    const message = { id, options };
    if (quantizer.sent !== samples) {
      message.samples = samples;
      quantizer.sent = samples;
    }
    quantizer.worker.postMessage(message);
  });
}

async function quantizeSamples(samples, options) {
  if (quantizer.usable) {
    try {
      return await quantizeInWorker(samples, options);
    } catch (err) {
      if (err && err.fromQuantize) throw err;
      quantizer.usable = false; // fall through and run on the page
    }
  }
  return quantize(samples, options);
}

function applyEditsNow() {
  state.pattern = applyEdits(state.base, state.edits, lookup, withSymbols);
}

function fabricLab() {
  const [r, g, b] = hexToRgb(settings.fabricColour);
  return rgbToLab(r, g, b);
}

function planNow() {
  const pattern = state.pattern;
  const fabric = getFabric(settings.fabricId);
  const plan = planStitchPath(pattern, {
    start: settings.start,
    maxCarry: settings.maxCarry,
    topLeg: settings.topLeg,
    fabricCount: fabric.stitchCount,
    strands: settings.strands,
    cutLengthCm: settings.cutLengthCm,
    fabricLab: fabricLab(),
  });
  state.plan = plan;
  state.estimates = estimateThread(plan, { fabricCount: fabric.stitchCount, strands: settings.strands });
  state.progress = progressTable(plan);
  state.order = buildOrder(pattern, plan);
  state.planned = pattern;
  stopPlaying();
}

// Flatten the plan into leg events for the Order view.
// Position n means that the first n legs are made.
function buildOrder(pattern, plan) {
  const cellCount = pattern.width * pattern.height;
  const bottomAt = new Int32Array(cellCount).fill(NEVER);
  const topAt = new Int32Array(cellCount).fill(NEVER);
  const capacity = plan.totals.stitches * 2;
  const evCell = new Int32Array(capacity);
  const evColour = new Uint16Array(capacity);
  const evThread = new Uint32Array(capacity);
  const doneBefore = new Uint32Array(capacity + 1); // complete stitches after n legs
  let count = 0;
  let done = 0;
  for (const event of planEvents(plan)) {
    if (count >= capacity) break;
    const index = event.cell[1] * pattern.width + event.cell[0];
    if (event.leg === 'bottom') {
      bottomAt[index] = count;
    } else {
      topAt[index] = count;
      done++;
    }
    evCell[count] = index;
    evColour[count] = event.colourIndex;
    evThread[count] = event.threadIndex;
    count++;
    doneBefore[count] = done;
  }
  return { bottomAt, topAt, evCell, evColour, evThread, doneBefore, count, position: count, total: done };
}

const planIsFresh = () => Boolean(state.pattern) && state.planned === state.pattern;

// ---------- Image loading ----------

async function useImage(loading, failText) {
  setBusy(true);
  let image;
  try {
    image = await loading;
  } catch (err) {
    setBusy(Boolean(state.image) && dirty !== STAGE.NONE);
    showMessage(failText);
    return;
  }
  showMessage('');
  state.image = image;
  state.aspect = image.width / image.height;
  state.edits = emptyEdits();
  state.title = image.name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ').trim() || 'Cross-stitch pattern';
  dom.title.value = state.title;
  dom.imageInfo.textContent = `${image.name}, ${Math.round(image.width)} by ${Math.round(image.height)} pixels.`;

  if (settings.lockAspect) {
    const longer = Math.max(settings.width, settings.height);
    if (state.aspect >= 1) {
      settings.width = longer;
      settings.height = heightForWidth(longer);
    } else {
      settings.height = longer;
      settings.width = widthForHeight(longer);
    }
    saveSettings();
    syncControls();
  }
  state.needFit = true;
  dom.empty.hidden = true;
  updateSizeReadout();
  invalidate(STAGE.RASTER, 0);
}

function useFile(file) {
  if (!file) return;
  useImage(
    loadImageFile(file),
    'This file could not be read as an image. Use a PNG, JPEG, WebP, GIF or SVG file.',
  );
}

function useSample(url) {
  useImage(loadImageUrl(url), 'The sample image could not be loaded. Check the connection and try again.');
}

// ---------- Rendering of the page ----------

function renderAll() {
  const pattern = state.pattern;
  if (!pattern) return;
  dom.paletteEmpty.hidden = true;
  dom.paletteContent.hidden = false;
  updateThreadTable();
  updateThreadSummary();
  updateFabricHint();
  updateEdits();
  updatePaintSelect();
  updateSizeReadout();
  updateOrderControls();
  updateExportButtons();
  if (pattern.palette.length === 0) {
    showMessage('This pattern has no stitches. The image is transparent at this size, or every colour was removed.');
  }
  if (state.needFit) {
    preview.resize();
    preview.fit(pattern.width, pattern.height);
    state.needFit = false;
  }
  drawPreview();
}

function drawPreview() {
  const pattern = state.pattern;
  if (!pattern) {
    preview.setScene(null);
    return;
  }
  let order = null;
  const o = state.order;
  if (settings.view === 'order' && o && o.bottomAt.length === pattern.cells.length) {
    order = { bottomAt: o.bottomAt, topAt: o.topAt, position: o.position, runs: null, cell: null };
    const current = currentEvent();
    if (current && planIsFresh()) {
      order.runs = state.plan.colours[current.colourIndex].threads[current.threadIndex].runs;
      order.cell = [current.x, current.y];
    }
  }
  preview.setScene({
    pattern,
    view: settings.view,
    fabricHex: settings.fabricColour,
    topLeg: settings.topLeg,
    order,
    hover: state.hover,
  });
}

function updateSizeReadout() {
  const fabric = getFabric(settings.fabricId);
  const { width, height } = settings;
  const size = finishedSize(width, height, fabric.stitchCount);
  const cut = fabricToCut(width, height, fabric.stitchCount, settings.marginCm);
  const hoop = hoopSuggestion(width, height, fabric.stitchCount);
  dom.sizeFinished.textContent =
    `${size.widthCm} by ${size.heightCm} cm (${size.widthIn} by ${size.heightIn} in) on ${fabric.label}`;
  dom.sizeCut.textContent = `${cut.widthCm} by ${cut.heightCm} cm (${cut.widthIn} by ${cut.heightIn} in)`;
  dom.sizeHoop.textContent = hoop.hoopIn === null ? 'Too large for a hoop. Frame it flat.' : hoop.label;
}

function updateThreadTable() {
  const pattern = state.pattern;
  const counts = countStitches(pattern);
  const total = counts.reduce((sum, n) => sum + n, 0);
  // The share comes from progressTable when the plan is current, so that this list and the
  // instruction page show the same numbers.
  const shares = new Map();
  if (planIsFresh()) for (const step of state.progress) shares.set(step.paletteIndex, step.share);

  const rows = [];
  pattern.palette.forEach((entry, index) => {
    const share = shares.has(index) ? shares.get(index) : Math.round((counts[index] / total) * 1000) / 10;
    const label = `${entry.code} ${entry.name}`;
    rows.push(
      el('tr', { class: 'thread-row' },
        el('td', null, chip(entry), el('span', { class: 'visually-hidden', text: `Symbol ${entry.symbol}` })),
        el('th', { scope: 'row' },
          el('span', { class: 'code', text: entry.code }),
          el('span', { class: 'name', text: entry.name })),
        el('td', { class: 'num', text: formatCount(counts[index]) }),
        el('td', { class: 'num', text: `${share.toFixed(1)}%` })),
      el('tr', { class: 'thread-actions' },
        el('td', { colspan: 4 },
          el('div', { class: 'button-row' },
            el('button', {
              type: 'button', class: 'btn btn-small', text: 'Replace',
              'aria-label': `Replace ${label}`, onclick: () => openPicker('replace', entry.code),
            }),
            el('button', {
              type: 'button', class: 'btn btn-small', text: 'Merge into',
              'aria-label': `Merge ${label} into another thread`,
              disabled: pattern.palette.length < 2, onclick: () => openPicker('merge', entry.code),
            }),
            el('button', {
              type: 'button', class: 'btn btn-small', text: 'Remove',
              'aria-label': `Remove ${label}`, onclick: () => replaceColour(entry.code, null),
            })))),
    );
  });
  dom.threadsBody.replaceChildren(...rows);
  dom.totalStitches.textContent = formatCount(total);

  const n = pattern.palette.length;
  dom.colourCount.textContent = n === settings.maxColours
    ? `The pattern uses ${n} colours.`
    : `The pattern uses ${n} ${n === 1 ? 'colour' : 'colours'}. Some colours matched the same DMC thread, or edits changed the count.`;
}

function updateThreadSummary() {
  const pattern = state.pattern;
  const fresh = planIsFresh();
  const item = (name, value) => el('div', null, el('dt', { text: name }), el('dd', { text: value }));
  const stitches = countStitches(pattern).reduce((sum, n) => sum + n, 0);
  dom.threadSummary.replaceChildren(
    item('Colours', String(pattern.palette.length)),
    item('Stitches', formatCount(stitches)),
    item('Skeins to buy', fresh ? String(state.estimates.totals.skeins) : '-'),
    item('Thread lengths to cut', fresh ? formatCount(state.plan.totals.threads) : '-'),
  );
}

// Warn when a thread is hard to tell apart from the fabric colour.
function updateFabricHint() {
  const pattern = state.pattern;
  if (!pattern) return;
  const lab = fabricLab();
  const close = pattern.palette.filter((entry) => deltaE2000(entry.lab, lab) < 9).map((entry) => entry.code);
  dom.fabricHint.hidden = close.length === 0;
  if (close.length) {
    dom.fabricHint.textContent =
      `DMC ${close.join(', ')} ${close.length === 1 ? 'is' : 'are'} close to the fabric colour and will be hard to see. ` +
      'Choose a different fabric colour under Stitching, or replace the thread.';
  }
}

function updateEdits() {
  const { swaps, paints } = state.edits;
  const present = new Set(state.base ? state.base.palette.map((p) => p.code) : []);
  const items = [];
  for (const [source, target] of swaps) {
    const active = present.has(source);
    const targetText = target === null ? 'removed' : threadLabel(target);
    items.push(
      el('li', { class: active ? null : 'inactive' },
        el('span', null,
          threadLabel(source),
          el('span', { 'aria-hidden': 'true', text: ' → ' }),
          el('span', { class: 'visually-hidden', text: target === null ? ' is ' : ' is replaced by ' }),
          targetText,
          active ? null : ' (not used at these settings)'),
        el('button', {
          type: 'button', class: 'btn btn-small', text: 'Undo',
          'aria-label': `Undo: ${threadLabel(source)} to ${targetText}`,
          onclick: () => {
            state.edits.swaps.delete(source);
            invalidate(STAGE.EDITS, 0);
          },
        })),
    );
  }
  dom.editsList.replaceChildren(...items);
  dom.editsEmpty.hidden = items.length > 0;
  dom.clearPaints.disabled = paints.size === 0;
  dom.clearPaints.textContent = paints.size
    ? `Clear ${formatCount(paints.size)} painted ${paints.size === 1 ? 'cell' : 'cells'}`
    : 'Clear painted cells';
}

const PAINT_OTHER = '__other';

function updatePaintSelect() {
  const pattern = state.pattern;
  const inPalette = new Set(pattern.palette.map((p) => p.code));
  const options = [el('option', { value: '', text: 'Unstitch (bare fabric)' })];
  for (const entry of pattern.palette) {
    options.push(el('option', { value: entry.code, text: `${entry.symbol}  ${entry.code} ${entry.name}` }));
  }
  // Threads chosen with "Another thread…" that are not in the pattern yet.
  for (const code of state.paintExtras) {
    if (!inPalette.has(code)) options.push(el('option', { value: code, text: threadLabel(code) }));
  }
  options.push(el('option', { value: PAINT_OTHER, text: 'Another thread…' }));
  dom.paintColour.replaceChildren(...options);
  const stillThere = state.paintCode === null || inPalette.has(state.paintCode)
    || state.paintExtras.includes(state.paintCode);
  if (!stillThere || (state.paintCode === null && !state.paintTouched)) {
    state.paintCode = pattern.palette.length ? pattern.palette[0].code : null;
  }
  dom.paintColour.value = state.paintCode === null ? '' : state.paintCode;
  dom.paintColour.disabled = !state.paintOn;
}

function updateExportButtons() {
  const ready = planIsFresh() && state.pattern.palette.length > 0 && dom.busy.hidden;
  dom.openInstructions.disabled = !ready;
  dom.downloadInstructions.disabled = !ready;
}

// ---------- Edits ----------

// Replace every stitch of `code` with `target` (a DMC code, or null to remove).
// Swaps are kept flat: a swap never points at a code that is itself swapped.
function replaceColour(code, target) {
  if (code === target) return;
  const { swaps, paints } = state.edits;
  for (const [source, current] of swaps) if (current === code) swaps.set(source, target);
  if (state.base.palette.some((p) => p.code === code)) swaps.set(code, target);
  for (const [source, current] of [...swaps]) if (source === current) swaps.delete(source);
  for (const [index, painted] of paints) if (painted === code) paints.set(index, target);
  invalidate(STAGE.EDITS, 0);
}

// The thread chooser dialog. It is used to replace a thread, to merge a thread into another
// thread of the pattern, and to choose a thread for the paint tool.
let pickerMode = null; // 'replace' | 'merge' | 'paint'
let pickerSource = null; // the DMC code that is replaced or merged
let chooser = null;

function onChooserConfirm(code) {
  const mode = pickerMode;
  const source = pickerSource;
  if (mode === null) return;
  if (mode === 'paint') {
    if (!state.paintExtras.includes(code)) state.paintExtras.push(code);
    state.paintCode = code;
    state.paintTouched = true;
    dom.picker.close();
    return;
  }
  dom.picker.close();
  replaceColour(source, code);
}

function openPicker(mode, code) {
  const pattern = state.pattern;
  if (!pattern) return;
  const inPattern = new Set(pattern.palette.map((p) => p.code));
  let entry = null;
  let candidates = DMC;
  if (mode === 'paint') {
    entry = state.paintCode === null ? null : lookup(state.paintCode);
  } else {
    entry = pattern.palette.find((p) => p.code === code);
    if (!entry) return;
    // A code that is swapped away cannot be a target. Undo that swap first.
    // Replace also lists the current thread, so that the wheel shows where it is.
    // Choosing it changes nothing.
    const blocked = new Set(state.edits.swaps.keys());
    if (mode === 'merge') blocked.add(code);
    else blocked.delete(code);
    candidates = DMC.filter((d) => !blocked.has(d.code) && (mode !== 'merge' || inPattern.has(d.code)));
  }
  if (!chooser) {
    chooser = createChooser(document, { onConfirm: onChooserConfirm, eyeDropper: window.EyeDropper || null });
    dom.pickerChooser.replaceChildren(chooser.element);
  }
  pickerMode = mode;
  pickerSource = mode === 'paint' ? null : code;
  dom.pickerTitle.textContent = mode === 'merge' ? 'Merge into another thread'
    : mode === 'paint' ? 'Choose a thread to paint with' : 'Replace a thread';
  if (mode === 'paint') {
    dom.pickerCurrent.replaceChildren('The thread is added to the pattern when you paint the first cell with it.');
  } else {
    dom.pickerCurrent.replaceChildren(chip(entry, true), `DMC ${entry.code} ${entry.name}`);
  }
  chooser.open({
    candidates,
    inPattern,
    current: mode === 'replace' ? code : null,
    reference: entry ? { hex: entry.hex } : null,
    referenceLabel: mode === 'paint' ? 'Paint colour now' : 'Current thread',
    showSearch: mode !== 'merge',
    note: mode === 'merge'
      ? 'Choose the thread that takes over these stitches. The closest colour is first.'
      : mode === 'paint' ? 'The closest colours are first.'
      : 'The closest colours are first. A thread that is already in the pattern takes over these stitches.',
  });
  dom.picker.showModal();
  chooser.focus();
}

// ---------- Paint tool ----------

let lastPainted = null;
let paintFrame = 0;

function setPaintOn(on) {
  state.paintOn = on;
  dom.paintToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
  dom.paintColour.disabled = !on;
  dom.stage.classList.toggle('is-painting', on);
}

function paintCell(x, y) {
  const pattern = state.pattern;
  const index = y * pattern.width + x;
  const current = pattern.cells[index] < 0 ? null : pattern.palette[pattern.cells[index]].code;
  const queued = state.edits.paints.get(index);
  if (queued === state.paintCode && state.edits.paints.has(index)) return;
  if (current === state.paintCode && !state.edits.paints.has(index)) return;
  state.edits.paints.set(index, state.paintCode);
  if (!paintFrame) {
    paintFrame = requestAnimationFrame(() => {
      paintFrame = 0;
      applyEditsNow();
      drawPreview();
    });
  }
}

// Paint from the last painted cell to this one, so that a fast drag leaves no gaps.
function paintTo(cell) {
  if (!cell) {
    lastPainted = null;
    return;
  }
  let [x, y] = lastPainted || cell;
  const [tx, ty] = cell;
  const dx = Math.abs(tx - x);
  const dy = Math.abs(ty - y);
  const sx = x < tx ? 1 : -1;
  const sy = y < ty ? 1 : -1;
  let err = dx - dy;
  for (;;) {
    paintCell(x, y);
    if (x === tx && y === ty) break;
    const e2 = err * 2;
    if (e2 > -dy) { err -= dy; x += sx; }
    if (e2 < dx) { err += dx; y += sy; }
  }
  lastPainted = cell;
}

function finishPainting() {
  lastPainted = null;
  if (paintFrame) {
    cancelAnimationFrame(paintFrame);
    paintFrame = 0;
  }
  invalidate(STAGE.EDITS, 0);
}

// ---------- Preview pointer and keyboard input ----------

const pointers = new Map();
let painting = false;
let pinch = null;

function describeCell(cell) {
  if (!cell || !state.pattern) return 'Point at a stitch to see its column, row and thread.';
  const [x, y] = cell;
  const p = state.pattern.cells[y * state.pattern.width + x];
  const where = `Column ${x + 1}, row ${y + 1}`;
  if (p < 0) return `${where}: no stitch.`;
  const entry = state.pattern.palette[p];
  return `${where}: DMC ${entry.code} ${entry.name}, symbol ${entry.symbol}.`;
}

function setHover(cell) {
  const same = (!cell && !state.hover) || (cell && state.hover && cell[0] === state.hover[0] && cell[1] === state.hover[1]);
  if (same) return;
  state.hover = cell;
  dom.cellInfo.textContent = describeCell(cell);
  drawPreview();
}

function pinchState() {
  const [a, b] = [...pointers.values()];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
}

function onPointerDown(event) {
  if (!state.pattern) return;
  const [x, y] = preview.localPoint(event.clientX, event.clientY);
  dom.canvas.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x, y });
  if (pointers.size === 2) {
    if (painting) {
      painting = false;
      finishPainting();
    }
    pinch = pinchState();
    return;
  }
  setHover(preview.cellAt(x, y));
  if (state.paintOn && event.button === 0 && pointers.size === 1) {
    painting = true;
    lastPainted = null;
    paintTo(preview.cellAt(x, y));
  }
}

function onPointerMove(event) {
  if (!state.pattern) return;
  const [x, y] = preview.localPoint(event.clientX, event.clientY);
  const held = pointers.get(event.pointerId);
  if (!held) {
    setHover(preview.cellAt(x, y));
    return;
  }
  const dx = x - held.x;
  const dy = y - held.y;
  held.x = x;
  held.y = y;
  if (pointers.size >= 2 && pinch) {
    const next = pinchState();
    preview.zoomAt(next.x, next.y, next.distance / pinch.distance);
    preview.panBy(next.x - pinch.x, next.y - pinch.y);
    pinch = next;
    return;
  }
  if (painting) {
    paintTo(preview.cellAt(x, y));
    setHover(preview.cellAt(x, y));
  } else {
    preview.panBy(dx, dy);
  }
}

function onPointerUp(event) {
  if (!pointers.delete(event.pointerId)) return;
  if (pointers.size < 2) pinch = null;
  if (painting && pointers.size === 0) {
    painting = false;
    finishPainting();
  }
}

function onWheel(event) {
  if (!state.pattern) return;
  event.preventDefault();
  const [x, y] = preview.localPoint(event.clientX, event.clientY);
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
  const rate = event.ctrlKey ? 0.01 : 0.0016;
  preview.zoomAt(x, y, Math.exp(-event.deltaY * unit * rate));
}

function zoomCentre(factor) {
  preview.zoomAt(preview.cssWidth / 2, preview.cssHeight / 2, factor);
}

function fitPreview() {
  if (!state.pattern) return;
  preview.resize();
  preview.fit(state.pattern.width, state.pattern.height);
}

function onCanvasKey(event) {
  if (!state.pattern || event.ctrlKey || event.metaKey || event.altKey) return;
  const step = 48;
  const actions = {
    ArrowLeft: () => preview.panBy(step, 0),
    ArrowRight: () => preview.panBy(-step, 0),
    ArrowUp: () => preview.panBy(0, step),
    ArrowDown: () => preview.panBy(0, -step),
    '+': () => zoomCentre(1.25),
    '=': () => zoomCentre(1.25),
    '-': () => zoomCentre(0.8),
    0: fitPreview,
  };
  const action = actions[event.key];
  if (!action) return;
  event.preventDefault();
  action();
}

// ---------- Order view ----------

function currentEvent() {
  const o = state.order;
  if (!o || o.count === 0 || o.position === 0) return null;
  const i = Math.min(o.position, o.count) - 1;
  const width = state.pattern.width;
  return {
    colourIndex: o.evColour[i],
    threadIndex: o.evThread[i],
    x: o.evCell[i] % width,
    y: Math.floor(o.evCell[i] / width),
  };
}

function updateView() {
  const isOrder = settings.view === 'order';
  dom.orderControls.hidden = !isOrder || !state.pattern;
  if (!isOrder) stopPlaying();
  if (isOrder) updateOrderControls();
}

function updateOrderControls() {
  const o = state.order;
  dom.orderControls.hidden = settings.view !== 'order' || !state.pattern;
  if (!o) return;
  dom.orderSlider.max = String(o.count);
  dom.orderSlider.value = String(o.position);
  dom.orderSlider.disabled = o.count === 0;
  dom.play.disabled = o.count === 0;
  updateCaption();
}

// Caption for the slider position: colour, thread length, cell, stitches done and percentage.
function updateCaption() {
  const o = state.order;
  if (!o || !planIsFresh()) {
    dom.orderCaption.replaceChildren();
    return;
  }
  const total = o.total;
  const done = o.doneBefore[Math.min(o.position, o.count)];
  const percent = total ? (o.position >= o.count ? 100 : Math.floor((done / total) * 1000) / 10) : 0;
  const progressText = `${formatCount(done)} of ${formatCount(total)} stitches done. ${percent.toFixed(1)}% complete.`;
  const lines = [];
  const current = currentEvent();
  if (!current) {
    lines.push(el('p', { class: 'caption-thread', text: total ? 'Nothing is stitched yet.' : 'There are no stitches to plan.' }));
    lines.push(el('p', { class: 'caption-progress', text: progressText }));
  } else {
    const colour = state.plan.colours[current.colourIndex];
    const entry = state.pattern.palette[colour.paletteIndex];
    const step = state.progress[current.colourIndex];
    lines.push(el('p', { class: 'caption-thread' },
      chip(entry, true),
      `Colour ${current.colourIndex + 1} of ${state.plan.colours.length}: DMC ${entry.code} ${entry.name}, symbol ${entry.symbol}`));
    lines.push(el('p', { class: 'caption-progress', text: progressText }));
    let detail = `Thread length ${current.threadIndex + 1} of ${colour.threads.length}. Column ${current.x + 1}, row ${current.y + 1}.`;
    if (step) detail += ` The pattern is ${step.percentComplete}% complete when this colour is finished.`;
    lines.push(el('p', { class: 'caption-detail', text: detail }));
  }
  dom.orderCaption.replaceChildren(...lines);
  dom.orderSlider.setAttribute('aria-valuetext', progressText);
}

function setPosition(position) {
  const o = state.order;
  if (!o) return;
  o.position = clamp(Math.round(position), 0, o.count);
  dom.orderSlider.value = String(o.position);
  updateCaption();
  drawPreview();
}

let playLast = 0;
let playCarry = 0;

function stopPlaying() {
  state.playing = false;
  dom.play.textContent = 'Play';
}

function startPlaying() {
  const o = state.order;
  if (!o || o.count === 0) return;
  if (o.position >= o.count) setPosition(0);
  state.playing = true;
  dom.play.textContent = 'Pause';
  playLast = 0;
  playCarry = 0;
  requestAnimationFrame(playFrame);
}

function playFrame(time) {
  const o = state.order;
  if (!state.playing || !o) return;
  const elapsed = playLast ? Math.min(100, time - playLast) : 0;
  playLast = time;
  const legsPerSecond = Math.max(MIN_LEGS_PER_SECOND, o.count / PLAY_SECONDS[settings.speed]);
  playCarry += (legsPerSecond * elapsed) / 1000;
  const whole = Math.floor(playCarry);
  if (whole > 0) {
    playCarry -= whole;
    setPosition(o.position + whole);
  }
  if (o.position >= o.count) stopPlaying();
  else requestAnimationFrame(playFrame);
}

// ---------- Export ----------

function instructionsUrl() {
  const html = buildInstructionsHtml(state.pattern, state.plan, state.estimates, {
    title: state.title.trim() || 'Cross-stitch pattern',
    fabricId: settings.fabricId,
    strands: settings.strands,
    marginCm: settings.marginCm,
    shape: settings.shape === 'ellipse' ? 'ellipse' : 'rect',
    chartStyle: settings.chartStyle,
    zoomChart: settings.zoomChart,
    date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
  });
  if (state.exportUrl) URL.revokeObjectURL(state.exportUrl);
  state.exportUrl = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  return state.exportUrl;
}

function fileNameFor(title) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `${slug || 'pattern'}-cross-stitch.html`;
}

function openInstructions() {
  if (!planIsFresh()) return;
  const opened = window.open(instructionsUrl(), '_blank');
  if (!opened) showMessage('The browser blocked the new tab. Allow pop-ups for this page, or use Download instructions.');
}

function downloadInstructions() {
  if (!planIsFresh()) return;
  const link = el('a', { href: instructionsUrl(), download: fileNameFor(state.title) });
  document.body.append(link);
  link.click();
  link.remove();
}

// ---------- Start ----------

function bindControls() {
  dom.controls.addEventListener('submit', (event) => event.preventDefault());

  const onControl = (event) => {
    const input = event.target;
    const key = input.dataset ? input.dataset.setting : undefined;
    if (!key) return;
    const live = input.type === 'range' || input.type === 'color';
    if (live !== (event.type === 'input')) return; // sliders act while they move, other controls on commit
    const value = input.type === 'checkbox' ? input.checked
      : input.type === 'number' || input.type === 'range' ? Number(input.value)
      : input.value;
    setSetting(key, value);
  };
  document.addEventListener('input', onControl);
  document.addEventListener('change', onControl);

  dom.file.addEventListener('change', () => {
    useFile(dom.file.files[0]);
    dom.file.value = '';
  });
  dom.chooseFile.addEventListener('click', () => dom.file.click());
  for (const button of document.querySelectorAll('[data-sample]')) {
    button.addEventListener('click', () => useSample(button.dataset.sample));
  }

  dom.circlePreset.addEventListener('click', () => {
    const side = Math.max(settings.width, settings.height);
    const changed = settings.width !== side || settings.height !== side;
    settings.lockAspect = false;
    settings.shape = 'ellipse';
    settings.width = side;
    settings.height = side;
    if (changed) sizeChanged();
    saveSettings();
    syncControls();
    updateSizeReadout();
    invalidate(changed ? STAGE.RASTER : STAGE.QUANTIZE);
  });

  dom.fabricPreset.addEventListener('change', () => {
    if (dom.fabricPreset.value !== 'custom') setSetting('fabricColour', dom.fabricPreset.value);
  });

  dom.title.addEventListener('input', () => {
    state.title = dom.title.value;
  });
  dom.openInstructions.addEventListener('click', openInstructions);
  dom.downloadInstructions.addEventListener('click', downloadInstructions);

  // Drop a file anywhere on the page. The stage shows the drop target.
  let dragDepth = 0;
  const hasFiles = (event) => event.dataTransfer && [...event.dataTransfer.types].includes('Files');
  document.addEventListener('dragenter', (event) => {
    if (!hasFiles(event)) return;
    dragDepth++;
    dom.stage.classList.add('is-dragover');
  });
  document.addEventListener('dragleave', (event) => {
    if (!hasFiles(event)) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) dom.stage.classList.remove('is-dragover');
  });
  document.addEventListener('dragover', (event) => {
    if (hasFiles(event)) event.preventDefault();
  });
  document.addEventListener('drop', (event) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    dragDepth = 0;
    dom.stage.classList.remove('is-dragover');
    useFile(event.dataTransfer.files[0]);
  });

  // Preview.
  dom.canvas.addEventListener('pointerdown', onPointerDown);
  dom.canvas.addEventListener('pointermove', onPointerMove);
  dom.canvas.addEventListener('pointerup', onPointerUp);
  dom.canvas.addEventListener('pointercancel', onPointerUp);
  dom.canvas.addEventListener('pointerleave', () => {
    if (!pointers.size) setHover(null);
  });
  dom.canvas.addEventListener('wheel', onWheel, { passive: false });
  dom.canvas.addEventListener('keydown', onCanvasKey);
  dom.zoomIn.addEventListener('click', () => zoomCentre(1.3));
  dom.zoomOut.addEventListener('click', () => zoomCentre(1 / 1.3));
  dom.zoomFit.addEventListener('click', fitPreview);

  dom.paintToggle.addEventListener('click', () => setPaintOn(!state.paintOn));
  dom.paintColour.addEventListener('change', () => {
    if (dom.paintColour.value === PAINT_OTHER) {
      openPicker('paint'); // the select is set again when the dialog closes
      return;
    }
    state.paintCode = dom.paintColour.value === '' ? null : dom.paintColour.value;
    state.paintTouched = true;
  });
  dom.clearPaints.addEventListener('click', () => {
    state.edits.paints.clear();
    invalidate(STAGE.EDITS, 0);
  });

  // Order playback.
  dom.play.addEventListener('click', () => (state.playing ? stopPlaying() : startPlaying()));
  dom.orderSlider.addEventListener('input', () => {
    stopPlaying();
    setPosition(Number(dom.orderSlider.value));
  });

  // Thread chooser dialog.
  dom.pickerClose.addEventListener('click', () => dom.picker.close());
  dom.picker.addEventListener('close', () => {
    const mode = pickerMode;
    pickerMode = null;
    pickerSource = null;
    if (mode === 'paint' && state.pattern) updatePaintSelect();
  });

  // Pick the background colour from the screen, where the browser can do that.
  if (typeof window.EyeDropper === 'function') {
    dom.backgroundPick.hidden = false;
    dom.backgroundPick.addEventListener('click', async () => {
      try {
        const picked = parseQuery((await new window.EyeDropper().open()).sRGBHex);
        if (picked.kind !== 'colour') return;
        setSetting('backgroundColour', picked.hex);
        setSetting('background', 'colour');
      } catch {
        // The user pressed Escape. Nothing changes.
      }
    });
  }

  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(() => {
      if (preview.resize()) drawPreview();
    }).observe(dom.stage);
  } else {
    window.addEventListener('resize', () => preview.resize());
  }
}

function start() {
  dom.fabric.replaceChildren(...FABRICS.map((f) => el('option', { value: f.id, text: f.label })));
  dom.fabricPreset.replaceChildren(
    ...FABRIC_COLOURS.map(([name, hex]) => el('option', { value: hex, text: name })),
    el('option', { value: 'custom', text: 'Custom' }),
  );
  // On a narrow screen, only the first two groups start open, so the preview is close to the top.
  if (window.matchMedia('(max-width: 900px)').matches) {
    [...dom.controls.querySelectorAll('details.group')].slice(2).forEach((group) => {
      group.open = false;
    });
  }
  bindControls();
  syncControls();
  setPaintOn(false);
  updateView();
  updateSizeReadout();
  preview.resize();
}

start();
