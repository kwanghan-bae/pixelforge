import { describe, it, expect } from 'vitest';
import { HexCodec } from './HexCodec.js';

const testPalette: (string | null)[] = [
  null, '#000000', '#ff0000', '#00ff00', '#0000ff', '#ffffff',
  ...Array(250).fill('#808080'),
];

describe('HexCodec', () => {
  describe('hexToRgb', () => {
    it('converts #RRGGBB to RGB object', () => {
      expect(HexCodec.hexToRgb('#ff8040')).toEqual({ r: 255, g: 128, b: 64 });
    });
    it('handles string without #', () => {
      expect(HexCodec.hexToRgb('00ff00')).toEqual({ r: 0, g: 255, b: 0 });
    });
    it('returns black for invalid input', () => {
      expect(HexCodec.hexToRgb('xyz')).toEqual({ r: 0, g: 0, b: 0 });
    });
  });

  describe('indicesToImageData', () => {
    it('converts index buffer to RGBA pixel data', () => {
      const indices = new Uint8Array([0, 1, 2, 3]);
      const result = HexCodec.indicesToImageData(indices, 2, testPalette);
      expect(result.data[3]).toBe(0);
      expect(result.data[4]).toBe(0); expect(result.data[5]).toBe(0);
      expect(result.data[6]).toBe(0); expect(result.data[7]).toBe(255);
      expect(result.data[8]).toBe(255); expect(result.data[9]).toBe(0);
    });
    it('returns correct dimensions', () => {
      const indices = new Uint8Array([1, 2, 3, 4, 5, 1]);
      const result = HexCodec.indicesToImageData(indices, 3, testPalette);
      expect(result.width).toBe(3);
      expect(result.height).toBe(2);
    });
  });

  describe('getClosestPaletteIndex', () => {
    it('returns exact match index', () => {
      const rgbCache = testPalette.map((c, i) => (i === 0 ? null : HexCodec.hexToRgb(c!)));
      expect(HexCodec.getClosestPaletteIndex(255, 0, 0, rgbCache)).toBe(2);
      expect(HexCodec.getClosestPaletteIndex(0, 255, 0, rgbCache)).toBe(3);
    });
    it('returns closest match for approximate color', () => {
      const rgbCache = testPalette.map((c, i) => (i === 0 ? null : HexCodec.hexToRgb(c!)));
      expect(HexCodec.getClosestPaletteIndex(250, 5, 5, rgbCache)).toBe(2);
    });
  });

  describe('hexToImageData', () => {
    it('converts hex string to image data', () => {
      const hex = '00010203';
      const result = HexCodec.hexToImageData(hex, 2, testPalette);
      expect(result).not.toBeNull();
      expect(result!.width).toBe(2);
      expect(result!.height).toBe(2);
    });
    it('returns null for odd-length hex', () => {
      expect(HexCodec.hexToImageData('0FF', 1, testPalette)).toBeNull();
    });
  });
});
