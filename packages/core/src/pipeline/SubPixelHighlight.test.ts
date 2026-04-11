import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { subPixelHighlight } from './SubPixelHighlight.js';

describe('SubPixelHighlight', () => {
  const palette = new PaletteManager();

  it('adds bright pixel near top-left of convex shapes', () => {
    const layer = new Layer(16, 16);
    layer.drawCircle(8, 8, 5, 40, true);
    const result = subPixelHighlight.process(layer, palette, { palette, lightDirection: 'top-left' });
    // Find highlight: a pixel brighter than 40 in the top-left quadrant
    let foundHighlight = false;
    for (let y = 3; y < 8; y++) {
      for (let x = 3; x < 8; x++) {
        const val = result.getPixel(x, y);
        if (val !== 0 && val !== 40) {
          const origRgb = palette.toRgb(40);
          const hlRgb = palette.toRgb(val);
          if (hlRgb.r + hlRgb.g + hlRgb.b > origRgb.r + origRgb.g + origRgb.b) {
            foundHighlight = true;
          }
        }
      }
    }
    expect(foundHighlight).toBe(true);
  });

  it('does not add highlights to empty layer', () => {
    const layer = new Layer(8, 8);
    const result = subPixelHighlight.process(layer, palette, { palette });
    expect(result.buffer.every(v => v === 0)).toBe(true);
  });

  it('highlight is near the edge, not center', () => {
    const layer = new Layer(16, 16);
    layer.drawCircle(8, 8, 5, 40, true);
    const result = subPixelHighlight.process(layer, palette, { palette, lightDirection: 'top-left' });
    // Center should remain unchanged
    expect(result.getPixel(8, 8)).toBe(40);
  });
});
