import { describe, it, expect, beforeEach } from 'vitest';
import { Layer } from '../src/core/Layer.js';
import { HexCodec } from '../src/core/HexCodec.js';
import { RNG } from '../src/utils/RNG.js';

describe('UniPixel-8 Ultimate Engine Audit', () => {
    let layer;
    const rng = new RNG(1);

    beforeEach(() => {
        layer = new Layer(32, 32);
    });

    it('should correctly merge layers with offset and alpha transparency', () => {
        const other = new Layer(4, 4);
        other.fill("FF");
        layer.mergeWithOffset(other, 10, 10);
        expect(layer.getPixel(10, 10)).toBe("FF");
        expect(layer.getPixel(9, 9)).toBe("00");
    });

    it('should apply procedural sumi-e bleeding probability', () => {
        layer.setPixel(16, 16, "01");
        layer.applyBleed(1.0, "09"); // 100% chance
        expect(layer.getPixel(16, 17)).toBe("09");
    });

    it('should simulate weather effects (Snow)', () => {
        layer.applyWeather(2, 100, rng);
        expect(layer.toString()).toContain("0F");
    });

    it('should handle paper texture synthesis', () => {
        layer.setPixel(0, 0, "01");
        layer.applyPaperTexture(1.0);
        expect(layer.getPixel(0, 0)).not.toBe("01");
    });
});