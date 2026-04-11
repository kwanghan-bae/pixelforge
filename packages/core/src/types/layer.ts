export interface ILayer {
  readonly width: number;
  readonly height: number;
  readonly buffer: Uint8Array;
  setPixel(x: number, y: number, colorIndex: number): void;
  getPixel(x: number, y: number): number;
  merge(other: ILayer, offsetX?: number, offsetY?: number): this;
  applyMask(maskLayer: ILayer): this;
  clone(): ILayer;
  fill(colorIndex: number): this;
  drawRect(x: number, y: number, w: number, h: number, colorIndex: number): this;
  drawLine(x0: number, y0: number, x1: number, y1: number, colorIndex: number): this;
  drawCircle(cx: number, cy: number, radius: number, colorIndex: number, filled: boolean): this;
}
