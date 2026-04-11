import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

export const selOutline: PipelineEffect = {
  name: 'outline',
  process(layer: ILayer, palette: IPalette, _config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px !== 0) continue; // only place outlines on transparent pixels

        // Check 4 neighbors for non-transparent source
        const neighbors = [
          layer.getPixel(x - 1, y), layer.getPixel(x + 1, y),
          layer.getPixel(x, y - 1), layer.getPixel(x, y + 1),
        ];
        const sourceIdx = neighbors.find(n => n !== 0);
        if (sourceIdx === undefined) continue;

        // Darken source color by 50%
        const rgb = palette.toRgb(sourceIdx);
        const dark = palette.findNearest(
          Math.floor(rgb.r * 0.5),
          Math.floor(rgb.g * 0.5),
          Math.floor(rgb.b * 0.5),
        );
        result.setPixel(x, y, dark);
      }
    }
    return result;
  },
};
