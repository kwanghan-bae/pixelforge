// packages/core/src/templates/VariationEngine.test.ts
import { describe, it, expect } from 'vitest';
import { VariationEngine } from './VariationEngine.js';
import { RNG } from '../engine/RNG.js';

describe('VariationEngine', () => {
  const basePixels = new Uint8Array(16);
  basePixels.fill(40);
  basePixels[0] = 0; // transparent

  it('colorShift changes non-transparent pixels', () => {
    const result = VariationEngine.colorShift(basePixels, 4, 10);
    expect(result[0]).toBe(0); // transparent stays
    expect(result[1]).not.toBe(40); // shifted
  });

  it('mirror flips horizontally', () => {
    const pixels = new Uint8Array(4); // 2x2
    pixels[0] = 1; pixels[1] = 2;
    pixels[2] = 3; pixels[3] = 4;
    const result = VariationEngine.mirror(pixels, 2, 2);
    expect(result[0]).toBe(2); expect(result[1]).toBe(1);
    expect(result[2]).toBe(4); expect(result[3]).toBe(3);
  });

  it('randomVariation produces different output', () => {
    const rng = new RNG(42);
    const v1 = VariationEngine.randomVariation(basePixels, 4, 4, rng);
    const rng2 = new RNG(999);
    const v2 = VariationEngine.randomVariation(basePixels, 4, 4, rng2);
    expect(v1).not.toEqual(v2);
  });

  it('randomVariation preserves transparency', () => {
    const rng = new RNG(42);
    const result = VariationEngine.randomVariation(basePixels, 4, 4, rng);
    // Transparency count is preserved: same number of transparent pixels in/out
    const originalZeros = Array.from(basePixels).filter(p => p === 0).length;
    const resultZeros = Array.from(result).filter(p => p === 0).length;
    expect(resultZeros).toBe(originalZeros);
  });
});
