import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { selOutline } from './SelOutline.js';

describe('SelOutline', () => {
  const palette = new PaletteManager();

  it('adds outline pixels around object edges', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(3, 3, 2, 2, 40);
    const result = selOutline.process(layer, palette, { palette });
    // Outline should appear at (2,3), (5,3), (3,2), (3,5) etc.
    expect(result.getPixel(2, 3)).not.toBe(0);
    expect(result.getPixel(5, 3)).not.toBe(0);
  });

  it('outline color is darker than source', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(3, 3, 2, 2, 40);
    const result = selOutline.process(layer, palette, { palette });
    const srcRgb = palette.toRgb(40);
    const outlineIdx = result.getPixel(2, 3);
    const outRgb = palette.toRgb(outlineIdx);
    const srcBright = srcRgb.r + srcRgb.g + srcRgb.b;
    const outBright = outRgb.r + outRgb.g + outRgb.b;
    expect(outBright).toBeLessThan(srcBright);
  });

  it('does not modify interior pixels', () => {
    const layer = new Layer(16, 16);
    layer.drawRect(4, 4, 8, 8, 40);
    const result = selOutline.process(layer, palette, { palette });
    expect(result.getPixel(8, 8)).toBe(40);
  });

  it('handles single pixel', () => {
    const layer = new Layer(8, 8);
    layer.setPixel(4, 4, 40);
    const result = selOutline.process(layer, palette, { palette });
    // Outline around single pixel
    const surrounding = [
      result.getPixel(3, 4), result.getPixel(5, 4),
      result.getPixel(4, 3), result.getPixel(4, 5),
    ];
    expect(surrounding.some(v => v !== 0)).toBe(true);
  });
});
