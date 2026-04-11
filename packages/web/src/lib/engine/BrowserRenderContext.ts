// packages/web/src/lib/engine/BrowserRenderContext.ts
import { Layer, type ILayer, type IRenderContext, type PixelImageData, type IPalette } from '@pixelforge/core';

/**
 * BrowserRenderContext: IRenderContext implementation for HTML Canvas.
 * Converts Layer palette-indexed pixels to RGBA via palette lookup,
 * then renders to a Canvas element.
 */
export class BrowserRenderContext implements IRenderContext {
  readonly width: number;
  readonly height: number;
  private canvas: HTMLCanvasElement;
  private ctx2d: CanvasRenderingContext2D;
  private palette: IPalette;
  private composited: Layer;

  constructor(canvas: HTMLCanvasElement, width: number, height: number, palette: IPalette) {
    this.canvas = canvas;
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx2d = canvas.getContext('2d')!;
    this.ctx2d.imageSmoothingEnabled = false;
    this.width = width;
    this.height = height;
    this.palette = palette;
    this.composited = new Layer(width, height);
  }

  createLayer(): ILayer {
    return new Layer(this.width, this.height);
  }

  commitLayer(layer: ILayer, offset: { x: number; y: number } = { x: 0, y: 0 }): void {
    this.composited.merge(layer, offset.x, offset.y);
    this.flush();
  }

  toImageData(): PixelImageData {
    return this.bufferToImageData();
  }

  clear(): void {
    this.composited = new Layer(this.width, this.height);
    this.ctx2d.clearRect(0, 0, this.width, this.height);
  }

  /** Convert composited Layer buffer to RGBA and put on Canvas */
  private flush(): void {
    const imgData = this.ctx2d.createImageData(this.width, this.height);
    const buf = this.composited.buffer;
    for (let i = 0; i < buf.length; i++) {
      const idx = buf[i] ?? 0;
      if (idx === 0) {
        imgData.data[i * 4 + 3] = 0;
        continue;
      }
      const rgb = this.palette.toRgb(idx);
      imgData.data[i * 4] = rgb.r;
      imgData.data[i * 4 + 1] = rgb.g;
      imgData.data[i * 4 + 2] = rgb.b;
      imgData.data[i * 4 + 3] = 255;
    }
    this.ctx2d.putImageData(imgData, 0, 0);
  }

  private bufferToImageData(): PixelImageData {
    const data = new Uint8ClampedArray(this.width * this.height * 4);
    const buf = this.composited.buffer;
    for (let i = 0; i < buf.length; i++) {
      const idx = buf[i] ?? 0;
      if (idx === 0) { data[i * 4 + 3] = 0; continue; }
      const rgb = this.palette.toRgb(idx);
      data[i * 4] = rgb.r;
      data[i * 4 + 1] = rgb.g;
      data[i * 4 + 2] = rgb.b;
      data[i * 4 + 3] = 255;
    }
    return { width: this.width, height: this.height, data };
  }

  /** Get the underlying Canvas for export (PNG download etc.) */
  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  /** Update palette reference (e.g. when user switches palette) */
  setPalette(palette: IPalette): void {
    this.palette = palette;
  }
}
