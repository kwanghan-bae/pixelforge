import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

const DISTANCE_THRESHOLD = 8000; // RGB squared distance

function colorDistance(palette: IPalette, a: number, b: number): number {
  const ra = palette.toRgb(a);
  const rb = palette.toRgb(b);
  return (ra.r - rb.r) ** 2 + (ra.g - rb.g) ** 2 + (ra.b - rb.b) ** 2;
}

/** Midpoint blend between two palette colors */
function blendColors(palette: IPalette, a: number, b: number): number {
  const ra = palette.toRgb(a);
  const rb = palette.toRgb(b);
  return palette.findNearest(
    Math.floor((ra.r + rb.r) / 2),
    Math.floor((ra.g + rb.g) / 2),
    Math.floor((ra.b + rb.b) / 2),
  );
}

/** Find a neighboring color different enough from px */
function findNeighborColor(layer: ILayer, palette: IPalette, x: number, y: number, px: number): number | undefined {
  const candidates = [
    layer.getPixel(x + 1, y),
    layer.getPixel(x - 1, y),
    layer.getPixel(x, y + 1),
    layer.getPixel(x, y - 1),
  ];
  return candidates.find(n => n !== 0 && n !== px && colorDistance(palette, px, n) > DISTANCE_THRESHOLD);
}

export const dithering: PipelineEffect = {
  name: 'dithering',
  process(layer: ILayer, palette: IPalette, _config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        const neighbor = findNeighborColor(layer, palette, x, y, px);
        if (neighbor === undefined) continue;

        // Checkerboard: alternate between blend and neighbor color for variation
        if ((x + y) % 2 === 0) {
          result.setPixel(x, y, blendColors(palette, px, neighbor));
        } else {
          result.setPixel(x, y, neighbor);
        }
      }
    }
    return result;
  },
};
