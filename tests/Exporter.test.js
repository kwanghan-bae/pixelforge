import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Exporter } from '../src/core/Exporter.js';

describe('UniPixel-8 Exporter', () => {
    const palette = new Array(256).fill("#000000");
    palette[0] = null; palette[1] = "#ff0000";
    const assets = ["00000000", "01010101", "01000100"];

    beforeEach(() => {
        const mockContext = {
            putImageData: vi.fn(), drawImage: vi.fn(),
            canvas: { toDataURL: vi.fn(() => "data:image/png;base64,test") }
        };
        vi.spyOn(document, 'createElement').mockImplementation((tagName) => {
            if (tagName === 'canvas') return { width: 0, height: 0, getContext: vi.fn(() => mockContext), toDataURL: vi.fn(() => "data:image/png;base64,test") };
            if (tagName === 'a') return { href: '', download: '', click: vi.fn() };
            return {};
        });
        global.ImageData = class {}; 
        global.URL.createObjectURL = vi.fn(() => "blob:test");
        global.URL.revokeObjectURL = vi.fn();
    });

    it('should generate a spritesheet correctly', () => {
        const canvas = Exporter.packSpritesheet(assets, 2, 2, palette, 2);
        expect(canvas.width).toBe(4);
    });

    it('should trigger PNG export', () => {
        Exporter.exportPNG("01010101", 2, palette, 1);
        expect(document.createElement).toHaveBeenCalledWith('a');
    });
});
