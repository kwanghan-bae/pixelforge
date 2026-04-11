import type { ILayer } from './layer.js';

export interface PixelImageData {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8ClampedArray;
}

export interface IRenderContext {
  readonly width: number;
  readonly height: number;
  createLayer(): ILayer;
  commitLayer(layer: ILayer, offset?: { x: number; y: number }): void;
  toImageData(): PixelImageData;
  clear(): void;
}
