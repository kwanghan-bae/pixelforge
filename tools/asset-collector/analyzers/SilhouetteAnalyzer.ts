import type { SpriteData } from './types.js';

export interface SilhouetteResult {
  aspectRatio: number;
  centerOfMassX: number;
  centerOfMassY: number;
  fillRatio: number;
}

export function analyzeSilhouette(sprite: SpriteData): SilhouetteResult {
  const { width, height, pixels } = sprite;
  let minX = width, maxX = 0, minY = height, maxY = 0;
  let sumX = 0, sumY = 0, count = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = pixels[(y * width + x) * 4 + 3] ?? 0;
      if (alpha > 128) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        sumX += x;
        sumY += y;
        count++;
      }
    }
  }

  if (count === 0) {
    return { aspectRatio: 0, centerOfMassX: 0, centerOfMassY: 0, fillRatio: 0 };
  }

  const bboxW = maxX - minX + 1;
  const bboxH = maxY - minY + 1;

  return {
    aspectRatio: bboxW / bboxH,
    centerOfMassX: (sumX / count) / width,
    centerOfMassY: (sumY / count) / height,
    fillRatio: count / (width * height),
  };
}
