// packages/generators/src/building/isometric.ts
import type { ILayer, IRNG } from '@pixelforge/core';

/** Draw an isometric prism (box) for building structures */
export function drawIsoPrism(
  layer: ILayer, cx: number, bottomY: number,
  w: number, d: number, h: number,
  topColor: number, leftColor: number, rightColor: number,
  rng: IRNG,
): void {
  // Top face
  const topY = bottomY - h;
  for (let dy = 0; dy < d; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const px = cx - w + dx + dy;
      const py = topY - Math.floor(d / 2) + Math.floor(dy / 2) - Math.floor(dx / 2);
      layer.setPixel(px, py, topColor);
    }
  }

  // Left face
  for (let y = 0; y < h; y++) {
    for (let dx = 0; dx < w; dx++) {
      const px = cx - w + dx;
      const py = topY + y - Math.floor(dx / 2);
      const color = rng.range(0, 10) > 8 ? topColor : leftColor;
      layer.setPixel(px, py, color);
    }
  }

  // Right face
  for (let y = 0; y < h; y++) {
    for (let dx = 0; dx < d; dx++) {
      const px = cx + dx;
      const py = topY + y + Math.floor(dx / 2);
      const color = rng.range(0, 10) > 8 ? topColor : rightColor;
      layer.setPixel(px, py, color);
    }
  }
}
