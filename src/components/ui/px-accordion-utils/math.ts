export type Rgb = [number, number, number, number?];

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Mix two colours; t = 0 gives a, t = 1 gives b. */
export function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  const k = clamp(t, 0, 1);
  return [0, 1, 2, 3].map((i) => (a[i] ?? 1) + ((b[i] ?? 1) - (a[i] ?? 1)) * k) as Rgb;
}

export const rgba = ([r, g, b, a = 1]: Rgb) =>
  `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${a})`;

/** Parse a computed CSS colour ("rgb(…)", "rgba(…)" or "#rrggbb"). */
export function parseColor(value: string, fallback: Rgb): Rgb {
  const v = value.trim();
  const hex = v.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const nums = v.match(/[\d.]+/g);
  if (v.startsWith('rgb') && nums && nums.length >= 3)
    return [+nums[0], +nums[1], +nums[2], nums[3] !== undefined ? +nums[3] : 1];
  return fallback;
}
