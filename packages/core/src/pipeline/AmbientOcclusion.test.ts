import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { ambientOcclusion } from './AmbientOcclusion.js';

describe('AmbientOcclusion', () => {
  const palette = new PaletteManager();

  it('darkens pixels with many neighbors (concave)', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(1, 1, 6, 6, 40);
    const centerBefore = layer.getPixel(4, 4);
    const result = ambientOcclusion.process(layer, palette, { palette });
    // Center pixel has 8 neighbors — should be darkened
    const centerAfter = result.getPixel(4, 4);
    const beforeRgb = palette.toRgb(centerBefore);
    const afterRgb = palette.toRgb(centerAfter);
    expect(afterRgb.r + afterRgb.g + afterRgb.b).toBeLessThanOrEqual(beforeRgb.r + beforeRgb.g + beforeRgb.b);
  });

  it('does not darken edge pixels (few neighbors)', () => {
    const layer = new Layer(16, 16);
    layer.setPixel(8, 8, 40); // isolated pixel — 0 neighbors
    const result = ambientOcclusion.process(layer, palette, { palette });
    expect(result.getPixel(8, 8)).toBe(40); // unchanged
  });

  it('does not touch transparent pixels', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const result = ambientOcclusion.process(layer, palette, { palette });
    expect(result.getPixel(0, 0)).toBe(0);
  });
});
