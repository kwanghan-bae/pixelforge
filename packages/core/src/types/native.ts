export interface INativeCore {
  mergeLayers(
    base: Uint8Array, bw: number, bh: number,
    top: Uint8Array, tw: number, th: number,
    ox: number, oy: number,
  ): Uint8Array;
  drawLine(
    buf: Uint8Array, w: number, h: number,
    x0: number, y0: number, x1: number, y1: number, val: number,
  ): Uint8Array;
  drawCircle(
    buf: Uint8Array, w: number, h: number,
    cx: number, cy: number, r: number, val: number, filled: boolean,
  ): Uint8Array;
  drawRect(
    buf: Uint8Array, w: number, h: number,
    x: number, y: number, rw: number, rh: number, val: number,
  ): Uint8Array;
  applyBleedIndices(
    buf: Uint8Array, w: number, h: number,
    prob: number, colorIdx: number, seed: number,
  ): Uint8Array;
  applyWeatherIndices?(
    buf: Uint8Array, w: number, h: number,
    weatherType: number, intensity: number, seed: number, color: number,
  ): Uint8Array;
  applyPaperTextureNative?(
    buf: Uint8Array, intensity: number, seed: number, n1: number, n2: number,
  ): Uint8Array;
  applyJitterIndices?(
    buf: Uint8Array, w: number, h: number,
    prob: number, seed: number,
  ): Uint8Array;
  encodeHex?(buf: Uint8Array): string;
  decodeHex?(hex: string): Uint8Array;
  getClosestPaletteIndex?(r: number, g: number, b: number, palette: string[]): number;
  generateBuildingAsset?(...args: unknown[]): Uint8Array;
  generateNatureAsset?(...args: unknown[]): Uint8Array;
  generateTerrainTile?(...args: unknown[]): Uint8Array;
}
