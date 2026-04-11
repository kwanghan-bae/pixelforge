import type { ILayer } from '../types/layer.js';
import { PIXEL_COLORS } from '../types/constants.js';

export class Layer implements ILayer {
  readonly width: number;
  readonly height: number;
  readonly buffer: Uint8Array;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.buffer = new Uint8Array(width * height);
  }

  setPixel(x: number, y: number, colorIndex: number): void {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
    this.buffer[Math.floor(y) * this.width + Math.floor(x)] = colorIndex;
  }

  getPixel(x: number, y: number): number {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return PIXEL_COLORS.TRANSPARENT;
    return this.buffer[Math.floor(y) * this.width + Math.floor(x)] ?? PIXEL_COLORS.TRANSPARENT;
  }

  merge(other: ILayer, offsetX = 0, offsetY = 0): this {
    for (let y = 0; y < other.height; y++) {
      for (let x = 0; x < other.width; x++) {
        const tx = offsetX + x;
        const ty = offsetY + y;
        if (tx < 0 || tx >= this.width || ty < 0 || ty >= this.height) continue;
        const topVal = other.buffer[y * other.width + x] ?? 0;
        if (topVal !== 0) this.buffer[ty * this.width + tx] = topVal;
      }
    }
    return this;
  }

  applyMask(maskLayer: ILayer): this {
    for (let i = 0; i < this.buffer.length; i++) {
      if (maskLayer.buffer[i] === 0) this.buffer[i] = 0;
    }
    return this;
  }

  clone(): Layer {
    const newLayer = new Layer(this.width, this.height);
    newLayer.buffer.set(this.buffer);
    return newLayer;
  }

  fill(colorIndex: number): this {
    this.buffer.fill(colorIndex);
    return this;
  }

  drawRect(x: number, y: number, w: number, h: number, colorIndex: number): this {
    const x0 = Math.max(0, Math.round(x));
    const y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(this.width, Math.round(x + w));
    const y1 = Math.min(this.height, Math.round(y + h));
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        this.buffer[py * this.width + px] = colorIndex;
      }
    }
    return this;
  }

  drawLine(x0: number, y0: number, x1: number, y1: number, colorIndex: number): this {
    let cx = Math.round(x0);
    let cy = Math.round(y0);
    const ex = Math.round(x1);
    const ey = Math.round(y1);
    const dx = Math.abs(ex - cx);
    const dy = Math.abs(ey - cy);
    const sx = cx < ex ? 1 : -1;
    const sy = cy < ey ? 1 : -1;
    let err = dx - dy;
    while (true) {
      this.setPixel(cx, cy, colorIndex);
      if (cx === ex && cy === ey) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; cx += sx; }
      if (e2 < dx) { err += dx; cy += sy; }
    }
    return this;
  }

  drawCircle(cx: number, cy: number, radius: number, colorIndex: number, filled: boolean): this {
    const r = Math.round(radius);
    for (let y = -r; y <= r; y++) {
      for (let x = -r; x <= r; x++) {
        const d = Math.sqrt(x * x + y * y);
        if (filled ? d <= r : Math.abs(d - r) < 0.8) {
          this.setPixel(cx + x, cy + y, colorIndex);
        }
      }
    }
    return this;
  }
}
