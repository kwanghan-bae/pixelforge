import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

export const ambientOcclusion: PipelineEffect = {
  name: 'ao',
  process(layer: ILayer, palette: IPalette, _config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        let count = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (layer.getPixel(x + dx, y + dy) !== 0) count++;
          }
        }

        if (count >= 6) {
          const darken = count >= 8 ? 0.8 : 0.9;
          const rgb = palette.toRgb(px);
          result.setPixel(x, y, palette.findNearest(
            Math.floor(rgb.r * darken),
            Math.floor(rgb.g * darken),
            Math.floor(rgb.b * darken),
          ));
        }
      }
    }
    return result;
  },
};
