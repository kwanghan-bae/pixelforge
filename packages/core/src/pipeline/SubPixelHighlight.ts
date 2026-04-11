import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

export const subPixelHighlight: PipelineEffect = {
  name: 'highlights',
  process(layer: ILayer, palette: IPalette, config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);
    const dir = config.lightDirection ?? 'top-left';

    // Find convex points near light source
    let bestX = -1;
    let bestY = -1;
    let bestScore = -Infinity;

    for (let y = 1; y < layer.height - 1; y++) {
      for (let x = 1; x < layer.width - 1; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        // Count transparent neighbors (edge detection)
        let transCount = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (layer.getPixel(x + dx, y + dy) === 0) transCount++;
          }
        }

        // Convex = some transparent neighbors but not too many (1-3)
        if (transCount < 1 || transCount > 3) continue;

        // Score by proximity to light source
        let score: number;
        if (dir === 'top-left') {
          score = (layer.width - x) + (layer.height - y);
        } else {
          score = (layer.height - y);
        }

        if (score > bestScore) {
          bestScore = score;
          bestX = x;
          bestY = y;
        }
      }
    }

    if (bestX >= 0 && bestY >= 0) {
      const px = layer.getPixel(bestX, bestY);
      const rgb = palette.toRgb(px);
      const bright = palette.findNearest(
        Math.min(255, rgb.r + 80),
        Math.min(255, rgb.g + 80),
        Math.min(255, rgb.b + 80),
      );
      result.setPixel(bestX, bestY, bright);
      // Secondary highlight pixel adjacent
      if (bestX + 1 < layer.width && layer.getPixel(bestX + 1, bestY) !== 0) {
        const secondary = palette.findNearest(
          Math.min(255, rgb.r + 40),
          Math.min(255, rgb.g + 40),
          Math.min(255, rgb.b + 40),
        );
        result.setPixel(bestX + 1, bestY, secondary);
      }
    }

    return result;
  },
};
