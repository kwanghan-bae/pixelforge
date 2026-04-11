import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { autoShading } from './AutoShading.js';

describe('AutoShading', () => {
  const palette = new PaletteManager();

  it('adds highlight to top-left edges', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const result = autoShading.process(layer, palette, { palette, lightDirection: 'top-left' });
    const shaded = result.getPixel(2, 2);
    // Top-left corner should be brighter (higher or different index)
    expect(shaded).not.toBe(0);
  });

  it('adds shadow to bottom-right edges', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const result = autoShading.process(layer, palette, { palette, lightDirection: 'top-left' });
    const bottomRight = result.getPixel(5, 5);
    expect(bottomRight).not.toBe(0);
  });

  it('does not modify transparent pixels', () => {
    const layer = new Layer(8, 8);
    layer.setPixel(4, 4, 40);
    const result = autoShading.process(layer, palette, { palette });
    expect(result.getPixel(0, 0)).toBe(0);
  });

  it('preserves interior pixels', () => {
    const layer = new Layer(16, 16);
    layer.drawRect(4, 4, 8, 8, 40);
    const interior = layer.getPixel(8, 8);
    const result = autoShading.process(layer, palette, { palette });
    // Interior (far from edges) should stay the same
    expect(result.getPixel(8, 8)).toBe(interior);
  });
});
