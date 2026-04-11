import { Layer } from '@pixelforge/core';
import type { ILayer, IRenderContext, PixelImageData, IPalette } from '@pixelforge/core';

export class NodeRenderContext implements IRenderContext {
  readonly width: number;
  readonly height: number;
  private composited: Layer;
  private palette: IPalette;

  constructor(width: number, height: number, palette: IPalette) {
    this.width = width;
    this.height = height;
    this.composited = new Layer(width, height);
    this.palette = palette;
  }

  createLayer(): ILayer {
    return new Layer(this.width, this.height);
  }

  commitLayer(layer: ILayer, offset = { x: 0, y: 0 }): void {
    this.composited.merge(layer, offset.x, offset.y);
  }

  clear(): void {
    this.composited = new Layer(this.width, this.height);
  }

  toImageData(): PixelImageData {
    const data = new Uint8ClampedArray(this.width * this.height * 4);
    for (let i = 0; i < this.composited.buffer.length; i++) {
      const idx = this.composited.buffer[i] ?? 0;
      if (idx === 0) {
        data[i * 4 + 3] = 0;
        continue;
      }
      const rgb = this.palette.toRgb(idx);
      data[i * 4] = rgb.r;
      data[i * 4 + 1] = rgb.g;
      data[i * 4 + 2] = rgb.b;
      data[i * 4 + 3] = 255;
    }
    return { width: this.width, height: this.height, data };
  }

  getBuffer(): Layer {
    return this.composited;
  }
}
