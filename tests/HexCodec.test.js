import { describe, it, expect } from 'vitest';
import { HexCodec } from '../src/core/HexCodec.js';

describe('UniPixel-8 HexCodec Master Audit', () => {
    const palette = new Array(256).fill("#000000");
    palette[0] = null;
    palette[1] = "#FF0000";
    palette[2] = "#00FF00";
    palette[10] = "#808080";

    it('should quantize 24-bit RGB to nearest 256 color index', () => {
        const data = new Uint8ClampedArray([250, 5, 5, 255]);
        const hex = HexCodec.imageDataToHex(data, palette);
        expect(hex).toBe("01");
    });

    it('should correctly handle the 0x00 transparent index', () => {
        const data = new Uint8ClampedArray([0, 0, 0, 0]);
        const hex = HexCodec.imageDataToHex(data, palette);
        expect(hex).toBe("00");
    });

    it('should decode hex chunk correctly to image data', () => {
        const hex = "01020A"; // 3 pixels
        const result = HexCodec.hexToImageData(hex, 3, palette);

        // Pixel 0 (Red)
        expect(result.data[0]).toBe(255);
        // Pixel 1 (Green)
        expect(result.data[5]).toBe(255);
        // Pixel 2 (Gray #808080)
        expect(result.data[8]).toBe(128);  // R
        expect(result.data[9]).toBe(128);  // G
        expect(result.data[10]).toBe(128); // B
        expect(result.data[11]).toBe(255); // Alpha
    });

    it('should ignore newlines and spaces in hex string', () => {
        const hex = "01\n02\r\n0A "; // Dirty input
        const result = HexCodec.hexToImageData(hex, 3, palette);

        expect(result.width).toBe(3);
        expect(result.height).toBe(1);
        expect(result.data[0]).toBe(255); // Red (01)
        expect(result.data[5]).toBe(255); // Green (02)
        expect(result.data[8]).toBe(128); // Gray (0A)
    });
});
