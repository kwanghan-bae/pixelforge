import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { dithering } from './Dithering.js';

describe('Dithering', () => {
  const palette = new PaletteManager();

  it('creates checkerboard at color boundaries', () => {
    const layer = new Layer(8, 8);
    // Left half one color, right half very different color
    layer.drawRect(0, 0, 4, 8, 9);  // red-ish
    layer.drawRect(4, 0, 4, 8, 68); // blue-ish
    const result = dithering.process(layer, palette, { palette });
    // Boundary column (x=3 or x=4) should have mixed pixels
    const col3 = [result.getPixel(3, 0), result.getPixel(3, 1), result.getPixel(3, 2), result.getPixel(3, 3)];
    const col4 = [result.getPixel(4, 0), result.getPixel(4, 1), result.getPixel(4, 2), result.getPixel(4, 3)];
    const hasVariation = new Set([...col3, ...col4]).size > 2;
    expect(hasVariation).toBe(true);
  });

  it('does not modify uniform areas', () => {
    const layer = new Layer(8, 8);
    layer.fill(40);
    const result = dithering.process(layer, palette, { palette });
    expect(result.getPixel(4, 4)).toBe(40);
  });

  it('does not touch transparent pixels', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const result = dithering.process(layer, palette, { palette });
    expect(result.getPixel(0, 0)).toBe(0);
  });
});
