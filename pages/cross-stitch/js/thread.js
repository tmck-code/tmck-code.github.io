// Thread and fabric estimates. Pure functions, no DOM.

const CM_PER_INCH = 2.54;
const SKEIN_STRAND_METRES = 48; // 8 m of 6 strands
const PATH_CALIBRATION = 1.5; // tails and take-up, see spec
const HOOP_SIZES_IN = [3, 4, 5, 6, 7, 8, 10, 12];

export const DEFAULT_MARGIN_CM = 7.5;
export const DEFAULT_FABRIC_ID = 'aida-14';

const fabric = (id, label, count, over, stitchCount, defaultStrands, needle) =>
  Object.freeze({ id, label, count, over, stitchCount, defaultStrands, needle });

export const FABRICS = Object.freeze([
  fabric('aida-11', '11 count Aida', 11, 1, 11, 3, 22),
  fabric('aida-14', '14 count Aida', 14, 1, 14, 2, 24),
  fabric('aida-16', '16 count Aida', 16, 1, 16, 2, 26),
  fabric('aida-18', '18 count Aida', 18, 1, 18, 2, 26),
  fabric('evenweave-28', '28 count evenweave, over 2', 28, 2, 14, 2, 24),
  fabric('linen-32', '32 count linen, over 2', 32, 2, 16, 2, 26),
]);

export function getFabric(id) {
  return FABRICS.find((f) => f.id === id) ?? FABRICS.find((f) => f.id === DEFAULT_FABRIC_ID);
}

export const roundQuarter = (x) => Math.round(x * 4) / 4;
export const round1 = (x) => Math.round(x * 10) / 10;

// Finished size. Reported values are rounded (cm to 1 decimal, inches to 1/4).
// `exact` keeps the unrounded inches.
export function finishedSize(width, height, stitchCount) {
  const wIn = width / stitchCount;
  const hIn = height / stitchCount;
  return {
    widthIn: roundQuarter(wIn),
    heightIn: roundQuarter(hIn),
    widthCm: round1(wIn * CM_PER_INCH),
    heightCm: round1(hIn * CM_PER_INCH),
    exact: { widthIn: wIn, heightIn: hIn },
  };
}

// Fabric to cut: finished size plus marginCm on every side.
export function fabricToCut(width, height, stitchCount, marginCm = DEFAULT_MARGIN_CM) {
  const wCm = (width / stitchCount) * CM_PER_INCH + 2 * marginCm;
  const hCm = (height / stitchCount) * CM_PER_INCH + 2 * marginCm;
  return {
    widthCm: round1(wCm),
    heightCm: round1(hCm),
    widthIn: roundQuarter(wCm / CM_PER_INCH),
    heightIn: roundQuarter(hCm / CM_PER_INCH),
  };
}

// Smallest standard hoop whose diameter is at least the longer finished side plus 1 inch.
export function hoopSuggestion(width, height, stitchCount) {
  const longer = Math.max(width, height) / stitchCount;
  const hoop = HOOP_SIZES_IN.find((d) => d >= longer + 1 - 1e-9);
  if (hoop === undefined) return { hoopIn: null, label: 'frame it flat' };
  return { hoopIn: hoop, label: `${hoop} inch hoop` };
}

// Thread for a given needle path length (stitch units, front + back, with carries).
export function threadUsage(pathUnits, fabricCount, strands) {
  const pitchCm = CM_PER_INCH / fabricCount;
  const strandMetres = ((pathUnits * pitchCm) / 100) * strands * PATH_CALIBRATION;
  const skeinsExact = strandMetres / SKEIN_STRAND_METRES;
  return {
    pathUnits,
    strandMetres,
    metres: strandMetres / strands,
    skeinsExact,
    skeins: Math.max(1, Math.ceil(skeinsExact)),
  };
}

// Estimates for every colour of a plan.
// opts: { fabricCount, strands } (default from plan.settings)
export function estimateThread(plan, opts = {}) {
  const fabricCount = opts.fabricCount ?? plan.settings.fabricCount;
  const strands = opts.strands ?? plan.settings.strands;
  const colours = plan.colours.map((colour) => {
    let pathUnits = 0;
    for (const thread of colour.threads) pathUnits += thread.pathUnits.front + thread.pathUnits.back;
    return {
      paletteIndex: colour.paletteIndex,
      stitches: colour.stitches,
      ...threadUsage(pathUnits, fabricCount, strands),
    };
  });
  const totals = { stitches: 0, strandMetres: 0, metres: 0, skeins: 0 };
  for (const c of colours) {
    totals.stitches += c.stitches;
    totals.strandMetres += c.strandMetres;
    totals.metres += c.metres;
    totals.skeins += c.skeins;
  }
  return { fabricCount, strands, colours, totals };
}
