// Image decoding and supersampled rasterising. Uses the DOM (canvas, Image, DOMParser).
//
// A loaded image is one of:
//   { kind: 'bitmap', name, width, height, source }   source = ImageBitmap or HTMLImageElement
//   { kind: 'svg',    name, width, height, svgText }  width/height = intrinsic size in px
//
// rasterise(image, {width, height, fit}) returns the sample buffer that quantize.js reads:
//   { data: Uint8ClampedArray RGBA row-major, S, width, height }
// where width and height are the grid size in stitches and data covers width*S by height*S pixels.

export const MAX_CANVAS_SIDE = 4096;
const MAX_SVG_SIDE = 8192;

// Largest integer from 8 down to 1 that keeps both canvas sides at most MAX_CANVAS_SIDE.
export function supersampleFactor(width, height) {
  for (let s = 8; s > 1; s--) {
    if (width * s <= MAX_CANVAS_SIDE && height * s <= MAX_CANVAS_SIDE) return s;
  }
  return 1;
}

function loadImg(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('The image could not be decoded.'));
    img.src = url;
  });
}

async function imgFromBlob(blob) {
  const url = URL.createObjectURL(blob);
  try {
    return await loadImg(url);
  } finally {
    // The decoded image stays usable after the URL is revoked.
    URL.revokeObjectURL(url);
  }
}

function parseSvg(text) {
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
  const root = doc.documentElement;
  if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) {
    throw new Error('The SVG file could not be read.');
  }
  return doc;
}

function viewBoxSize(root) {
  const parts = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  if (parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0) {
    return [parts[2], parts[3]];
  }
  return null;
}

async function loadSvg(text, name) {
  const doc = parseSvg(text);
  const root = doc.documentElement;
  // The browser resolves units (cm, pt, ...) to px. Some browsers report 0 when the
  // SVG has no width and height; then the viewBox gives the size.
  const img = await imgFromBlob(new Blob([text], { type: 'image/svg+xml' }));
  let width = img.naturalWidth;
  let height = img.naturalHeight;
  if (!(width > 0 && height > 0)) {
    const vb = viewBoxSize(root);
    [width, height] = vb || [300, 150];
  }
  return { kind: 'svg', name, width, height, svgText: text, sized: null };
}

function looksLikeSvg(blob, name) {
  return blob.type === 'image/svg+xml' || /\.svgz?$/i.test(name || '');
}

// Decode a Blob or File. Throws an Error with a plain message when it is not an image.
export async function loadImageBlob(blob, name = 'image') {
  if (looksLikeSvg(blob, name)) return loadSvg(await blob.text(), name);
  let source = null;
  if (typeof createImageBitmap === 'function') {
    try {
      source = await createImageBitmap(blob);
    } catch {
      source = null;
    }
  }
  if (!source) source = await imgFromBlob(blob);
  const width = source.width || source.naturalWidth;
  const height = source.height || source.naturalHeight;
  if (!(width > 0 && height > 0)) throw new Error('The image has no size.');
  return { kind: 'bitmap', name, width, height, source };
}

export function loadImageFile(file) {
  return loadImageBlob(file, file.name);
}

export async function loadImageUrl(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The image could not be loaded (status ${response.status}).`);
  const blob = await response.blob();
  const name = decodeURIComponent(url.split(/[?#]/)[0].split('/').pop() || 'image');
  return loadImageBlob(blob, name);
}

// An SVG is rasterised by the browser at the size its width and height attributes give.
// So the attributes are rewritten to the target size and the file is decoded again.
// This keeps edges sharp at any grid size. The last result is cached on the image.
async function svgAtSize(image, w, h) {
  const key = `${w}x${h}`;
  if (image.sized && image.sized.key === key) return image.sized.img;
  const doc = parseSvg(image.svgText);
  const root = doc.documentElement;
  if (!viewBoxSize(root)) root.setAttribute('viewBox', `0 0 ${image.width} ${image.height}`);
  root.setAttribute('width', String(w));
  root.setAttribute('height', String(h));
  const text = new XMLSerializer().serializeToString(doc);
  const img = await imgFromBlob(new Blob([text], { type: 'image/svg+xml' }));
  image.sized = { key, img };
  return img;
}

// Where the image is drawn inside a canvas of cw by ch pixels.
export function placement(imageWidth, imageHeight, cw, ch, fit) {
  const sx = cw / imageWidth;
  const sy = ch / imageHeight;
  const scale = fit === 'cover' ? Math.max(sx, sy) : Math.min(sx, sy);
  const dw = imageWidth * scale;
  const dh = imageHeight * scale;
  return { dx: (cw - dw) / 2, dy: (ch - dh) / 2, dw, dh };
}

// grid: { width, height, fit } with width and height in stitches.
export async function rasterise(image, grid) {
  const { width, height } = grid;
  const S = supersampleFactor(width, height);
  const cw = width * S;
  const ch = height * S;
  const { dx, dy, dw, dh } = placement(image.width, image.height, cw, ch, grid.fit);

  let source = image.source;
  if (image.kind === 'svg') {
    const limit = Math.min(1, MAX_SVG_SIDE / Math.max(dw, dh));
    const w = Math.max(1, Math.round(dw * limit));
    const h = Math.max(1, Math.round(dh * limit));
    source = await svgAtSize(image, w, h);
  }

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('The browser could not create a drawing surface.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(source, dx, dy, dw, dh);
  const { data } = ctx.getImageData(0, 0, cw, ch);
  return { data, S, width, height };
}
