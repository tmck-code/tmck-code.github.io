// Canvas rendering of the three preview views: stitched, chart and order.
//
// Preview holds the view transform (zoom and pan) and draws a scene:
//   {
//     pattern,                      // { width, height, cells, palette }
//     view: 'stitched' | 'chart' | 'order',
//     fabricHex: '#rrggbb',
//     topLeg: '\\' | '/',
//     order: null | { bottomAt, topAt, position, runs, cell },
//     hover: null | [x, y],
//   }
// order.bottomAt and order.topAt give, per cell, the event number of each leg.
// A leg is drawn when its event number is below order.position.

import { hexToRgb } from './color.js';

const MIN_ZOOM = 0.5; // CSS pixels per stitch
const MAX_ZOOM = 90;
const FIT_MARGIN = 30;
const BLOCK_ZOOM = 5; // below this, one flat square per stitch
const HOLE_ZOOM = 10;
const SHEEN_ZOOM = 12;
const SYMBOL_ZOOM = 9;
const CHART_INK = '#1c2422';

const css = (r, g, b) => `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
const luminance = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

const styleCache = new WeakMap();

// Per-colour drawing styles for a palette.
function stylesFor(palette) {
  let styles = styleCache.get(palette);
  if (styles) return styles;
  styles = palette.map((entry) => {
    const [r, g, b] = entry.rgb;
    const tint = [r + (255 - r) * 0.55, g + (255 - g) * 0.55, b + (255 - b) * 0.55];
    return {
      rgb: entry.rgb,
      top: css(r, g, b),
      bottom: css(r * 0.82, g * 0.82, b * 0.82),
      sheen: css(r + (255 - r) * 0.3, g + (255 - g) * 0.3, b + (255 - b) * 0.3),
      tint: css(...tint),
      tintRgb: tint.map(Math.round),
    };
  });
  styleCache.set(palette, styles);
  return styles;
}

export class Preview {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = 1;
    this.cssWidth = 0;
    this.cssHeight = 0;
    this.zoom = 8;
    this.ox = 0;
    this.oy = 0;
    this.scene = null;
    this.frame = 0;
    this.blockCanvas = null;
  }

  // Match the canvas buffer to its CSS size. Returns true when the size changed.
  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    const changed = w !== this.canvas.width || h !== this.canvas.height;
    if (changed) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.dpr = dpr;
    this.cssWidth = rect.width;
    this.cssHeight = rect.height;
    if (changed) this.requestDraw();
    return changed;
  }

  setScene(scene) {
    this.scene = scene;
    this.requestDraw();
  }

  requestDraw() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.draw();
    });
  }

  // Show the whole pattern, centred.
  fit(width, height) {
    if (!(this.cssWidth > 0 && this.cssHeight > 0)) return;
    const margin = Math.min(FIT_MARGIN, this.cssWidth / 8, this.cssHeight / 8);
    const zoom = Math.min((this.cssWidth - 2 * margin) / width, (this.cssHeight - 2 * margin) / height);
    this.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
    this.ox = (this.cssWidth - width * this.zoom) / 2;
    this.oy = (this.cssHeight - height * this.zoom) / 2;
    this.requestDraw();
  }

  // Zoom by factor, keeping the canvas point (cx, cy) in place.
  zoomAt(cx, cy, factor) {
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, this.zoom * factor));
    const k = next / this.zoom;
    this.ox = cx - (cx - this.ox) * k;
    this.oy = cy - (cy - this.oy) * k;
    this.zoom = next;
    this.requestDraw();
  }

  panBy(dx, dy) {
    this.ox += dx;
    this.oy += dy;
    this.requestDraw();
  }

  // Convert viewport coordinates to canvas CSS coordinates.
  localPoint(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return [clientX - rect.left, clientY - rect.top];
  }

  // Cell under a canvas point, or null when the point is outside the pattern.
  cellAt(cx, cy) {
    const pattern = this.scene && this.scene.pattern;
    if (!pattern) return null;
    const x = Math.floor((cx - this.ox) / this.zoom);
    const y = Math.floor((cy - this.oy) / this.zoom);
    if (x < 0 || y < 0 || x >= pattern.width || y >= pattern.height) return null;
    return [x, y];
  }

  draw() {
    const { ctx, dpr, scene } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);
    if (!scene || !scene.pattern) return;

    const { pattern, view } = scene;
    const z = this.zoom;
    const range = {
      x0: Math.max(0, Math.floor(-this.ox / z)),
      y0: Math.max(0, Math.floor(-this.oy / z)),
      x1: Math.min(pattern.width, Math.ceil((this.cssWidth - this.ox) / z)),
      y1: Math.min(pattern.height, Math.ceil((this.cssHeight - this.oy) / z)),
    };
    const styles = stylesFor(pattern.palette);
    const fabric = view === 'chart' ? '#ffffff' : scene.fabricHex;

    // The piece of fabric (or paper), with a soft shadow on the work table.
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.32)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = fabric;
    ctx.fillRect(this.ox, this.oy, pattern.width * z, pattern.height * z);
    ctx.restore();

    if (range.x1 > range.x0 && range.y1 > range.y0) {
      if (view === 'chart') {
        this.drawChart(pattern, styles, range);
      } else {
        const order = view === 'order' ? scene.order : null;
        if (z < BLOCK_ZOOM) {
          this.drawBlocks(pattern, styles, order, false);
        } else {
          this.drawStitches(pattern, styles, range, order, scene.topLeg);
          if (z >= HOLE_ZOOM) this.drawHoles(fabric, range);
        }
        if (order) this.drawCurrentThread(order);
      }
    }
    if (scene.hover) this.drawHover(scene.hover);
  }

  // One pixel per stitch, scaled up without smoothing. Used when stitches are too small to draw as crosses.
  drawBlocks(pattern, styles, order, tinted) {
    const { width, height, cells } = pattern;
    if (!this.blockCanvas) this.blockCanvas = document.createElement('canvas');
    const bc = this.blockCanvas;
    if (bc.width !== width || bc.height !== height) {
      bc.width = width;
      bc.height = height;
    }
    const bctx = bc.getContext('2d');
    const image = bctx.createImageData(width, height);
    const data = image.data;
    const n = order ? order.position : 0;
    for (let i = 0; i < cells.length; i++) {
      const p = cells[i];
      if (p < 0) continue;
      const rgb = tinted ? styles[p].tintRgb : styles[p].rgb;
      let alpha = 255;
      if (order) alpha = order.topAt[i] < n ? 240 : order.bottomAt[i] < n ? 150 : 45;
      const o = i * 4;
      data[o] = rgb[0];
      data[o + 1] = rgb[1];
      data[o + 2] = rgb[2];
      data[o + 3] = alpha;
    }
    bctx.putImageData(image, 0, 0);
    const { ctx } = this;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(bc, this.ox, this.oy, width * this.zoom, height * this.zoom);
    ctx.restore();
  }

  // The holes of the fabric weave, at the corners of every stitch.
  drawHoles(fabricHex, range) {
    const { ctx, zoom: z } = this;
    let light = true;
    try {
      light = luminance(hexToRgb(fabricHex)) > 0.45;
    } catch {
      light = true;
    }
    const size = Math.max(1, z * 0.09);
    ctx.fillStyle = light ? 'rgba(0, 0, 0, 0.2)' : 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    for (let y = range.y0; y <= range.y1; y++) {
      for (let x = range.x0; x <= range.x1; x++) {
        ctx.rect(this.ox + x * z - size / 2, this.oy + y * z - size / 2, size, size);
      }
    }
    ctx.fill();
  }

  // Each stitch as two diagonal legs of thread. With `order`, only the legs made so far.
  drawStitches(pattern, styles, range, order, topLeg) {
    const { ctx, zoom: z } = this;
    const { width, cells } = pattern;
    const count = styles.length;
    const bottoms = new Array(count).fill(null);
    const tops = new Array(count).fill(null);
    const bases = new Array(count).fill(null);
    const ghosts = new Array(count).fill(null);
    const n = order ? order.position : 0;
    const flip = topLeg === '/'; // default: bottom leg is "/", top leg is "\"
    const inset = z * 0.13;
    const dot = z * 0.2;

    for (let y = range.y0; y < range.y1; y++) {
      const py = this.oy + y * z;
      for (let x = range.x0; x < range.x1; x++) {
        const i = y * width + x;
        const p = cells[i];
        if (p < 0) continue;
        const px = this.ox + x * z;
        const left = px + inset;
        const right = px + z - inset;
        const upper = py + inset;
        const lower = py + z - inset;
        const hasBottom = !order || order.bottomAt[i] < n;
        const hasTop = !order || order.topAt[i] < n;
        if (hasBottom) {
          // Two strands cover the fabric almost fully, so the thread colour fills the cell under the legs.
          (bases[p] || (bases[p] = new Path2D())).rect(px, py, z, z);
          const path = bottoms[p] || (bottoms[p] = new Path2D());
          if (flip) {
            path.moveTo(left, upper);
            path.lineTo(right, lower);
          } else {
            path.moveTo(left, lower);
            path.lineTo(right, upper);
          }
        } else {
          const path = ghosts[p] || (ghosts[p] = new Path2D());
          path.rect(px + (z - dot) / 2, py + (z - dot) / 2, dot, dot);
        }
        if (hasTop) {
          const path = tops[p] || (tops[p] = new Path2D());
          if (flip) {
            path.moveTo(left, lower);
            path.lineTo(right, upper);
          } else {
            path.moveTo(left, upper);
            path.lineTo(right, lower);
          }
        }
      }
    }

    ctx.save();
    for (let p = 0; p < count; p++) {
      if (!bases[p]) continue;
      ctx.fillStyle = styles[p].top;
      ctx.fill(bases[p]);
    }
    ctx.globalAlpha = 0.5;
    for (let p = 0; p < count; p++) {
      if (!ghosts[p]) continue;
      ctx.fillStyle = styles[p].top;
      ctx.fill(ghosts[p]);
    }
    ctx.globalAlpha = 1;
    ctx.lineCap = 'round';
    ctx.lineWidth = z * 0.3;
    for (let p = 0; p < count; p++) {
      if (!bottoms[p]) continue;
      ctx.strokeStyle = styles[p].bottom;
      ctx.stroke(bottoms[p]);
    }
    for (let p = 0; p < count; p++) {
      if (!tops[p]) continue;
      ctx.strokeStyle = styles[p].top;
      ctx.stroke(tops[p]);
    }
    if (z >= SHEEN_ZOOM) {
      ctx.lineWidth = z * 0.07;
      ctx.globalAlpha = 0.4;
      for (let p = 0; p < count; p++) {
        if (!tops[p]) continue;
        ctx.strokeStyle = styles[p].sheen;
        ctx.stroke(tops[p]);
      }
    }
    ctx.restore();
  }

  // Outline the runs of the thread length in progress and mark the needle position.
  drawCurrentThread(order) {
    const { ctx, zoom: z } = this;
    if (order.runs && order.runs.length) {
      const path = new Path2D();
      for (const run of order.runs) {
        path.rect(this.ox + run.x0 * z, this.oy + run.y * z, (run.x1 - run.x0 + 1) * z, z);
      }
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(20, 26, 24, 0.9)';
      ctx.stroke(path);
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#ffffff';
      ctx.stroke(path);
      ctx.restore();
    }
    if (order.cell) {
      const cx = this.ox + (order.cell[0] + 0.5) * z;
      const cy = this.oy + (order.cell[1] + 0.5) * z;
      const radius = Math.max(4, z * 0.42);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(20, 26, 24, 0.9)';
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.restore();
    }
  }

  // Symbol chart: tinted cells, symbols, thin grid, bold line every 10, centre arrows.
  drawChart(pattern, styles, range) {
    const { ctx, zoom: z } = this;
    const { width, height, cells, palette } = pattern;
    const x0px = this.ox;
    const y0px = this.oy;

    if (z < 7) {
      this.drawBlocks(pattern, styles, null, true);
    } else {
      const fills = new Array(styles.length).fill(null);
      for (let y = range.y0; y < range.y1; y++) {
        for (let x = range.x0; x < range.x1; x++) {
          const p = cells[y * width + x];
          if (p < 0) continue;
          const path = fills[p] || (fills[p] = new Path2D());
          path.rect(x0px + x * z, y0px + y * z, z, z);
        }
      }
      for (let p = 0; p < fills.length; p++) {
        if (!fills[p]) continue;
        ctx.fillStyle = styles[p].tint;
        ctx.fill(fills[p]);
      }
      if (z >= SYMBOL_ZOOM) {
        ctx.fillStyle = CHART_INK;
        ctx.font = `600 ${Math.round(z * 0.72)}px ui-sans-serif, system-ui, "Segoe UI", "DejaVu Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let y = range.y0; y < range.y1; y++) {
          for (let x = range.x0; x < range.x1; x++) {
            const p = cells[y * width + x];
            if (p < 0) continue;
            ctx.fillText(palette[p].symbol || '', x0px + (x + 0.5) * z, y0px + (y + 0.54) * z);
          }
        }
      }
    }

    // Grid lines. Tens are counted from the top-left corner.
    const xEnd = x0px + width * z;
    const yEnd = y0px + height * z;
    const line = (path, x, y, toX, toY) => {
      path.moveTo(Math.round(x) + 0.5, Math.round(y) + 0.5);
      path.lineTo(Math.round(toX) + 0.5, Math.round(toY) + 0.5);
    };
    if (z >= 6) {
      const thin = new Path2D();
      for (let x = range.x0; x <= range.x1; x++) if (x % 10) line(thin, x0px + x * z, y0px, x0px + x * z, yEnd);
      for (let y = range.y0; y <= range.y1; y++) if (y % 10) line(thin, x0px, y0px + y * z, xEnd, y0px + y * z);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(28, 36, 34, 0.22)';
      ctx.stroke(thin);
    }
    const bold = new Path2D();
    for (let x = 0; x <= width; x += 10) line(bold, x0px + x * z, y0px, x0px + x * z, yEnd);
    for (let y = 0; y <= height; y += 10) line(bold, x0px, y0px + y * z, xEnd, y0px + y * z);
    line(bold, xEnd, y0px, xEnd, yEnd);
    line(bold, x0px, yEnd, xEnd, yEnd);
    ctx.lineWidth = z >= 6 ? 1.5 : 1;
    ctx.strokeStyle = z >= 6 ? 'rgba(28, 36, 34, 0.8)' : 'rgba(28, 36, 34, 0.4)';
    ctx.stroke(bold);

    // Column and row numbers at every 10, outside the grid.
    if (z * 10 >= 26) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 11px ui-sans-serif, system-ui, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      for (let x = 10; x <= width; x += 10) ctx.fillText(String(x), x0px + x * z, y0px - 5);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (let y = 10; y <= height; y += 10) ctx.fillText(String(y), x0px - 6, y0px + y * z);
    }

    // Centre arrows on all four edges.
    const cx = x0px + (width / 2) * z;
    const cy = y0px + (height / 2) * z;
    const a = 6;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(20, 26, 24, 0.9)';
    ctx.lineWidth = 1;
    const arrow = (tipX, tipY, dx, dy) => {
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX - dx * a * 1.6 - dy * a, tipY - dy * a * 1.6 - dx * a);
      ctx.lineTo(tipX - dx * a * 1.6 + dy * a, tipY - dy * a * 1.6 + dx * a);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    arrow(cx, y0px - 2, 0, 1);
    arrow(cx, yEnd + 2, 0, -1);
    arrow(x0px - 2, cy, 1, 0);
    arrow(xEnd + 2, cy, -1, 0);
  }

  drawHover([x, y]) {
    const { ctx, zoom: z } = this;
    if (z < 3) return;
    const px = this.ox + x * z;
    const py = this.oy + y * z;
    ctx.save();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(20, 26, 24, 0.85)';
    ctx.strokeRect(px, py, z, z);
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#ffffff';
    ctx.strokeRect(px, py, z, z);
    ctx.restore();
  }
}
