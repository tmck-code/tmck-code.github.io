// Chart symbols: single characters that are distinct from each other and print in common fonts.
// Look-alikes (0 O, 1 l I, 5 S, 2 Z, 8 B, U V, K X) are only used once.
export const SYMBOLS = [
  '+', 'x', 'o', '*', '#', '@', '%', '&', '=', '?', '~', '^', '/', '\\', '<', '>',
  '(', ')', '[', ']', '{', '}', '$', '!', ':', ';', '-', '|',
  'A', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'T', 'U', 'W', 'Y',
  '3', '4', '6', '7', '9',
  '■', '●', '▲', '▼', '◆', '★', '♥', '♠', '♣',
  '○', '□', '△', '▽', '◇', '☆', '♦',
];

// palette: array of any items. Returns an array of symbols, same length and order as palette.
// Throws RangeError when the palette has more colours than there are symbols.
export function assignSymbols(palette) {
  if (palette.length > SYMBOLS.length) {
    throw new RangeError(`At most ${SYMBOLS.length} colours are supported, got ${palette.length}.`);
  }
  return palette.map((_, i) => SYMBOLS[i]);
}
