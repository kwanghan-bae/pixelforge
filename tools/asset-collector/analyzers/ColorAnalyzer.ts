import type { SpriteData } from './types.js';

export interface ColorResult {
  dominantHues: number[];
  saturationRange: [number, number];
  contrastRatio: number;
  paletteClusterCount: number;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: h * 360, s, l };
}

export function analyzeColor(sprite: SpriteData): ColorResult {
  const { width, height, pixels } = sprite;
  const hues: number[] = [];
  let minSat = 1, maxSat = 0;
  let minLuma = 255, maxLuma = 0;
  const colorSet = new Set<string>();

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if ((pixels[i + 3] ?? 0) <= 128) continue;
      const r = pixels[i] ?? 0, g = pixels[i + 1] ?? 0, b = pixels[i + 2] ?? 0;
      const hsl = rgbToHsl(r, g, b);
      // Perceived luminance (0-255)
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      if (hsl.s > 0.1) hues.push(Math.round(hsl.h));
      if (hsl.s < minSat) minSat = hsl.s;
      if (hsl.s > maxSat) maxSat = hsl.s;
      if (luma < minLuma) minLuma = luma;
      if (luma > maxLuma) maxLuma = luma;

      // Quantize for cluster counting
      colorSet.add(`${Math.round(r / 32)},${Math.round(g / 32)},${Math.round(b / 32)}`);
    }
  }

  // Find dominant hues by histogram binning (36 bins of 10 degrees)
  const hueBins = new Array(36).fill(0);
  for (const h of hues) hueBins[Math.floor(h / 10) % 36]++;

  const dominantHues: number[] = [];
  const sorted = hueBins.map((count, i) => ({ hue: i * 10 + 5, count })).sort((a, b) => b.count - a.count);
  for (let i = 0; i < Math.min(5, sorted.length); i++) {
    if ((sorted[i]?.count ?? 0) > 0) dominantHues.push(sorted[i]!.hue);
  }

  return {
    dominantHues,
    saturationRange: [minSat, maxSat],
    contrastRatio: minLuma > 0 ? maxLuma / minLuma : 1,
    paletteClusterCount: colorSet.size,
  };
}
