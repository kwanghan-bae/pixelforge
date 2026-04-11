import { describe, it, expect } from 'vitest';
import { analyzeColor } from './ColorAnalyzer.js';
import type { SpriteData } from './types.js';

function makeRedBlueSprite(): SpriteData {
  const w = 16, h = 16;
  const pixels = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (x < 8) { pixels[i] = 200; pixels[i + 1] = 30; pixels[i + 2] = 30; }
      else { pixels[i] = 30; pixels[i + 1] = 30; pixels[i + 2] = 200; }
      pixels[i + 3] = 255;
    }
  }
  return { width: w, height: h, pixels, category: 'test' };
}

describe('ColorAnalyzer', () => {
  it('detects dominant hues', () => {
    const result = analyzeColor(makeRedBlueSprite());
    expect(result.dominantHues.length).toBeGreaterThanOrEqual(2);
    // Should include red (~0) and blue (~240)
    const hasReddish = result.dominantHues.some(h => h < 30 || h > 330);
    const hasBluish = result.dominantHues.some(h => h > 200 && h < 270);
    expect(hasReddish).toBe(true);
    expect(hasBluish).toBe(true);
  });

  it('computes contrast ratio', () => {
    const result = analyzeColor(makeRedBlueSprite());
    expect(result.contrastRatio).toBeGreaterThan(1);
  });

  it('detects saturation range', () => {
    const result = analyzeColor(makeRedBlueSprite());
    expect(result.saturationRange[0]).toBeGreaterThan(0);
    expect(result.saturationRange[1]).toBeLessThanOrEqual(1);
  });
});
