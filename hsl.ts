import { Rgb } from "./rgb.ts";

export interface Hsl {
  h: number;
  s: number;
  l: number;
}
export const Hsl = {
  darkers({ h, s, l }: Hsl): Hsl[] {
    return [
      { h, s, l: Math.max(0, l - 10) },
      { h, s, l: Math.max(0, l - 20) },
      { h, s, l: Math.max(0, l - 30) },
      { h, s, l: Math.max(0, l - 40) },
      { h, s, l: Math.max(0, l - 50) },
    ];
  },
  lighters({ h, s, l }: Hsl): Hsl[] {
    return [
      { h, s, l: Math.min(100, l + 10) },
      { h, s, l: Math.min(100, l + 20) },
      { h, s, l: Math.min(100, l + 30) },
      { h, s, l: Math.min(100, l + 40) },
      { h, s, l: Math.min(100, l + 50) },
    ];
  },
  fromRgb({ r, g, b }: Rgb): Hsl {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;
    const cnt = (max + min) / 2;
    const h = Math.round(
      diff === 0
        ? 0
        : r === max
        ? (60 * (g - b)) / diff
        : g === max
        ? (60 * (b - r)) / diff + 120
        : (60 * (r - g)) / diff + 240
    );
    const s = Math.round(
      (cnt <= 127 ? diff / (max + min) : diff / (510 - max - min)) * 100
    );
    const l = Math.round((cnt / 255) * 100);
    return {
      h,
      s,
      l,
    };
  },
} as const;
