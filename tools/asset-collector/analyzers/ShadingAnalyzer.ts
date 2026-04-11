import type { SpriteData } from './types.js';

export interface ShadingResult {
  highlightX: number;
  highlightY: number;
  shadowDirection: string;
  brightnessSteps: number;
  edgeDarkenRatio: number;
}

function getBrightness(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function analyzeShading(sprite: SpriteData): ShadingResult {
  const { width, height, pixels } = sprite;
  let maxBright = 0, minBright = 255;
  let brightX = 0, brightY = 0;
  let edgeBrightSum = 0, edgeCount = 0;
  let interiorBrightSum = 0, interiorCount = 0;
  const brightnessBuckets = new Array(8).fill(0);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const alpha = pixels[i + 3] ?? 0;
      if (alpha <= 128) continue;

      const bright = getBrightness(pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0);
      brightnessBuckets[Math.min(7, Math.floor(bright / 32))]++;

      if (bright > maxBright) { maxBright = bright; brightX = x; brightY = y; }
      if (bright < minBright) minBright = bright;

      // Check if edge (any transparent neighbor)
      let isEdge = false;
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const nx = x + (dx as number), ny = y + (dy as number);
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) { isEdge = true; break; }
        if ((pixels[(ny * width + nx) * 4 + 3] ?? 0) <= 128) { isEdge = true; break; }
      }

      if (isEdge) { edgeBrightSum += bright; edgeCount++; }
      else { interiorBrightSum += bright; interiorCount++; }
    }
  }

  const brightnessSteps = brightnessBuckets.filter(b => b > 0).length;
  const edgeAvg = edgeCount > 0 ? edgeBrightSum / edgeCount : 128;
  const interiorAvg = interiorCount > 0 ? interiorBrightSum / interiorCount : 128;
  const brighter = Math.max(edgeAvg, interiorAvg);
  const darker = Math.min(edgeAvg, interiorAvg);
  const edgeDarkenRatio = brighter > 0 ? darker / brighter : 1;

  const shadowDirection = brightY < height / 2 ? 'bottom-right' : 'top-right';

  return {
    highlightX: width > 0 ? brightX / width : 0,
    highlightY: height > 0 ? brightY / height : 0,
    shadowDirection,
    brightnessSteps,
    edgeDarkenRatio,
  };
}
