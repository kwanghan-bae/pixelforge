import type { RGB } from '../types/palette.js';
import type { PixelImageData } from '../types/renderer.js';

export class HexCodec {
  static hexToRgb(hex: string): RGB {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? { r: parseInt(result[1]!, 16), g: parseInt(result[2]!, 16), b: parseInt(result[3]!, 16) }
      : { r: 0, g: 0, b: 0 };
  }

  static hexToImageData(
    hexMap: string, width: number, palette: ReadonlyArray<string | null>,
  ): PixelImageData | null {
    const cleanHex = (hexMap || '').replace(/[^0-9a-fA-F]/g, '');
    if (cleanHex.length % 2 !== 0) return null;
    const totalPixels = cleanHex.length / 2;
    const indices = new Uint8Array(totalPixels);
    for (let i = 0; i < totalPixels; i++) {
      indices[i] = parseInt(cleanHex.substring(i * 2, i * 2 + 2), 16);
    }
    return this.indicesToImageData(indices, width, palette);
  }

  static indicesToImageData(
    indices: Uint8Array, width: number, palette: ReadonlyArray<string | null>,
  ): PixelImageData {
    const totalPixels = indices.length;
    const height = Math.ceil(totalPixels / width);
    const data = new Uint8ClampedArray(width * height * 4);
    const rgbCache: (RGB | null)[] = new Array(256).fill(null);

    for (let i = 0; i < totalPixels; i++) {
      const idx = indices[i]!;
      const target = i * 4;
      if (idx === 0) { data[target + 3] = 0; continue; }
      let rgb = rgbCache[idx] ?? null;
      if (!rgb) {
        const colorHex = palette[idx];
        if (!colorHex) { data[target + 3] = 0; continue; }
        rgb = this.hexToRgb(colorHex);
        rgbCache[idx] = rgb;
      }
      data[target] = rgb.r;
      data[target + 1] = rgb.g;
      data[target + 2] = rgb.b;
      data[target + 3] = 255;
    }
    return { width, height, data };
  }

  static getClosestPaletteIndex(
    r: number, g: number, b: number, paletteRgb: ReadonlyArray<RGB | null>,
  ): number {
    let minDistance = Infinity;
    let closestIdx = 1;
    for (let p = 1; p < paletteRgb.length; p++) {
      const c = paletteRgb[p];
      if (!c) continue;
      const dist = (r - c.r) ** 2 + (g - c.g) ** 2 + (b - c.b) ** 2;
      if (dist < minDistance) { minDistance = dist; closestIdx = p; }
    }
    return closestIdx;
  }

  static imageDataToHex(data: Uint8ClampedArray, palette: ReadonlyArray<string | null>): string {
    const paletteRgb = palette.map((c, i) => (i === 0 ? null : this.hexToRgb(c!)));
    let result = '';
    for (let i = 0; i < data.length; i += 4) {
      if ((data[i + 3] ?? 0) < 128) { result += '00'; continue; }
      const closestIdx = this.getClosestPaletteIndex(data[i] ?? 0, data[i + 1] ?? 0, data[i + 2] ?? 0, paletteRgb);
      result += closestIdx.toString(16).toUpperCase().padStart(2, '0');
    }
    return result;
  }
}
