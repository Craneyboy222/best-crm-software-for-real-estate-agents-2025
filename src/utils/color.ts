/* Color utilities */

/**
 * Converts a hex color to RGB.
 * @param hex - The hex color string.
 * @returns The RGB representation.
 */
export function hexToRgb(hex: string): { r: number, g: number, b: number } | null {
  if (!/^#([0-9A-F]{3}){1,2}$/i.test(hex)) {
    console.error('Invalid hex color');
    return null;
  }
  let c = hex.substring(1).split('');
  if (c.length === 3) {
    c = [c[0], c[0], c[1], c[1], c[2], c[2]];
  }
  const r = parseInt(c[0] + c[1], 16);
  const g = parseInt(c[2] + c[3], 16);
  const b = parseInt(c[4] + c[5], 16);
  return { r, g, b };
}

/**
 * Lightens a color by a given percentage.
 * @param color - The base color in RGB format.
 * @param percent - The percentage to lighten.
 * @returns The lightened color in RGB format.
 */
export function lightenColor(color: { r: number, g: number, b: number }, percent: number): { r: number, g: number, b: number } {
  const lighten = (c: number) => Math.min(255, c + (255 - c) * (percent / 100));
  return {
    r: lighten(color.r),
    g: lighten(color.g),
    b: lighten(color.b)
  };
}