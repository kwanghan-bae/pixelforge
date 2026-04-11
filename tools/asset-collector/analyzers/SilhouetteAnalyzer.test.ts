import { describe, it, expect } from 'vitest';
import { analyzeSilhouette } from './SilhouetteAnalyzer.js';
import type { SpriteData } from './types.js';

function makeSprite(w: number, h: number, fillFn: (x: number, y: number) => boolean): SpriteData {
  const pixels = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (fillFn(x, y)) {
        const i = (y * w + x) * 4;
        pixels[i] = 128; pixels[i + 1] = 128; pixels[i + 2] = 128; pixels[i + 3] = 255;
      }
    }
  }
  return { width: w, height: h, pixels, category: 'test' };
}

describe('SilhouetteAnalyzer', () => {
  it('computes aspect ratio for tall sprite', () => {
    // 4 wide, 16 tall filled rectangle
    const sprite = makeSprite(32, 32, (x, y) => x >= 14 && x < 18 && y >= 4 && y < 20);
    const result = analyzeSilhouette(sprite);
    expect(result.aspectRatio).toBeCloseTo(4 / 16, 1);
  });

  it('computes center of mass', () => {
    // Square centered in canvas
    const sprite = makeSprite(32, 32, (x, y) => x >= 12 && x < 20 && y >= 12 && y < 20);
    const result = analyzeSilhouette(sprite);
    expect(result.centerOfMassX).toBeCloseTo(0.5, 1);
    expect(result.centerOfMassY).toBeCloseTo(0.5, 1);
  });

  it('computes fill ratio', () => {
    // 8x8 block in 32x32 canvas = 64/1024 = 0.0625
    const sprite = makeSprite(32, 32, (x, y) => x >= 12 && x < 20 && y >= 12 && y < 20);
    const result = analyzeSilhouette(sprite);
    expect(result.fillRatio).toBeCloseTo(64 / 1024, 2);
  });

  it('handles empty sprite', () => {
    const sprite = makeSprite(16, 16, () => false);
    const result = analyzeSilhouette(sprite);
    expect(result.fillRatio).toBe(0);
    expect(result.aspectRatio).toBe(0);
  });
});
