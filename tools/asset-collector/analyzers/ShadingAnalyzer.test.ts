import { describe, it, expect } from 'vitest';
import { analyzeShading } from './ShadingAnalyzer.js';
import type { SpriteData } from './types.js';

function makeGradientSprite(): SpriteData {
  const w = 16, h = 16;
  const pixels = new Uint8Array(w * h * 4);
  const cx = 7.5, cy = 7.5; // center
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (x >= 4 && x < 12 && y >= 4 && y < 12) {
        // Center-bright: brightest at center, darker at edges
        const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
        const brightness = Math.max(40, Math.round(220 - dist * 30));
        const i = (y * w + x) * 4;
        pixels[i] = brightness; pixels[i + 1] = brightness; pixels[i + 2] = brightness; pixels[i + 3] = 255;
      }
    }
  }
  return { width: w, height: h, pixels, category: 'test' };
}

describe('ShadingAnalyzer', () => {
  it('detects highlight position near top-left for gradient', () => {
    const result = analyzeShading(makeGradientSprite());
    expect(result.highlightX).toBeLessThan(0.5);
    expect(result.highlightY).toBeLessThan(0.5);
  });

  it('counts brightness steps', () => {
    const result = analyzeShading(makeGradientSprite());
    expect(result.brightnessSteps).toBeGreaterThanOrEqual(2);
  });

  it('computes edge darken ratio', () => {
    const result = analyzeShading(makeGradientSprite());
    expect(result.edgeDarkenRatio).toBeGreaterThan(0);
    expect(result.edgeDarkenRatio).toBeLessThan(1);
  });
});
