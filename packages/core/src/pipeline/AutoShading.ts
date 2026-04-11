import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

function adjustBrightness(palette: IPalette, index: number, amount: number): number {
  const rgb = palette.toRgb(index);
  const r = Math.min(255, Math.max(0, rgb.r + amount));
  const g = Math.min(255, Math.max(0, rgb.g + amount));
  const b = Math.min(255, Math.max(0, rgb.b + amount));
  return palette.findNearest(r, g, b);
}

export const autoShading: PipelineEffect = {
  name: 'shading',
  process(layer: ILayer, palette: IPalette, config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);
    const dir = config.lightDirection ?? 'top-left';

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        const top = layer.getPixel(x, y - 1) === 0;
        const left = layer.getPixel(x - 1, y) === 0;
        const bottom = layer.getPixel(x, y + 1) === 0;
        const right = layer.getPixel(x + 1, y) === 0;

        let isHighlight = false;
        let isShadow = false;

        if (dir === 'top-left') {
          isHighlight = top || left;
          isShadow = bottom || right;
        } else {
          isHighlight = top;
          isShadow = bottom;
        }

        if (isHighlight && !isShadow) {
          result.setPixel(x, y, adjustBrightness(palette, px, 30));
        } else if (isShadow && !isHighlight) {
          result.setPixel(x, y, adjustBrightness(palette, px, -30));
        }
      }
    }
    return result;
  },
};
