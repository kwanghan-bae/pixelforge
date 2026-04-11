import type { IRenderContext, PixelImageData } from '../types/renderer.js';
import type { ILayer } from '../types/layer.js';
import { Layer } from '../engine/Layer.js';

export class MockRenderContext implements IRenderContext {
  readonly width: number;
  readonly height: number;
  private composited: Layer;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.composited = new Layer(width, height);
  }

  createLayer(): ILayer {
    return new Layer(this.width, this.height);
  }

  commitLayer(layer: ILayer, offset: { x: number; y: number } = { x: 0, y: 0 }): void {
    this.composited.merge(layer, offset.x, offset.y);
  }

  toImageData(): PixelImageData {
    const data = new Uint8ClampedArray(this.width * this.height * 4);
    for (let i = 0; i < this.composited.buffer.length; i++) {
      const idx = this.composited.buffer[i] ?? 0;
      if (idx === 0) {
        data[i * 4 + 3] = 0;
      } else {
        data[i * 4] = idx;
        data[i * 4 + 1] = idx;
        data[i * 4 + 2] = idx;
        data[i * 4 + 3] = 255;
      }
    }
    return { width: this.width, height: this.height, data };
  }

  clear(): void {
    this.composited = new Layer(this.width, this.height);
  }

  getComposited(): Layer {
    return this.composited;
  }

  getNonTransparentPixelCount(): number {
    return this.composited.buffer.filter((v) => v !== 0).length;
  }

  toBuffer(): Uint8Array {
    return this.composited.buffer;
  }
}
