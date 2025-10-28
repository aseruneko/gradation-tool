import { Hsl } from "./hsl.ts";

export interface Rgb {
  r: number;
  g: number;
  b: number;
}
export const Rgb = {
  of(hexStr: string): Rgb {
    const hex = parseInt(hexStr.replace("#", "0x"));
    return {
      r: Math.floor(hex / 16 ** 4),
      g: Math.floor((hex % 16 ** 4) / 16 ** 2),
      b: Math.floor(hex % 16 ** 2),
    };
  },
  fromHsl(hsl: Hsl): Rgb {
    let [h, s, l] = [hsl.h / 360, hsl.s / 100, hsl.l / 100];
    let [r, g, b] = [l, l, l];
    if (s) {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hueToRgb(p, q, h + 1 / 3);
      g = hueToRgb(p, q, h);
      b = hueToRgb(p, q, h - 1 / 3);
    }
    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255),
    };
  },
  toString({ r, g, b }: Rgb): string {
    return `#${r.toString(16).padStart(2, "0")}${g
      .toString(16)
      .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
  },
};

function hueToRgb(p: number, q: number, _t: number): number {
  const t = Math.max(0, Math.min(1, _t));
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}
