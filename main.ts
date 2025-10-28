import { Hsl } from "./hsl.ts";
import { Rgb } from "./rgb.ts";

const input: [string, string][] = [
  ["Black", "#000000"],
  ["White", "#ffffff"],
  ["Blue", "#80A1BA"],
  ["Sky", "#91C4C3"],
  ["Green", "#B4DEBD"],
  ["Yellow", "#FFF7DD"],
];
const output = input
  .map(([name, hex]) => {
    const rgb = Rgb.of(hex);
    const hsl = Hsl.fromRgb(rgb);
    const lighters = Hsl.lighters(hsl).map(Rgb.fromHsl).map(Rgb.toString);
    const darkers = Hsl.darkers(hsl).map(Rgb.fromHsl).map(Rgb.toString);
    return `"${name}": "${hex}",
"${name}+10": "${lighters[0]}",
"${name}+20": "${lighters[1]}",
"${name}+30": "${lighters[2]}",
"${name}+40": "${lighters[3]}",
"${name}+50": "${lighters[4]}",
"${name}-10": "${darkers[0]}",
"${name}-20": "${darkers[1]}",
"${name}-30": "${darkers[2]}",
"${name}-40": "${darkers[3]}",
"${name}-50": "${darkers[4]}",`;
  })
  .join("\n");
console.log(output);
