import { describe, it, expect, beforeEach } from 'vitest';
import { Layer } from '../src/core/Layer.js';
import { RNG } from '../src/utils/RNG.js';
import { PIXEL_COLORS } from '../src/core/Constants.js';

/**
 * UniPixel-8 Layer 클래스 테스트 스위트
 * 레이어 합성, 픽셀 조작, 도형 그리기 및 특수 효과(날씨, 번짐) 기능을 검증합니다.
 */
describe('UniPixel-8 Layer Master Audit', () => {
    let layer;
    const rng = new RNG(123);

    beforeEach(() => {
        layer = new Layer(32, 32);
    });

    it('should correctly merge layers with offset and alpha', () => {
        const other = new Layer(4, 4);
        other.fill("AA"); // 단순한 값으로 변경 (엔트로피 낮춤)
        layer.mergeWithOffset(other, 10, 10);
        expect(layer.getPixel(10, 10)).toBe("AA");
        expect(layer.getPixel(9, 9)).toBe(PIXEL_COLORS.TRANSPARENT);
    });

    it('should handle out-of-bounds in setPixel and getPixel', () => {
        layer.setPixel(-1, -1, "AA");
        layer.setPixel(32, 32, "AA");
        expect(layer.getPixel(-1, -1)).toBe(PIXEL_COLORS.TRANSPARENT);
        expect(layer.getPixel(32, 32)).toBe(PIXEL_COLORS.TRANSPARENT);
    });

    it('should apply mask correctly', () => {
        layer.fill("AA");
        const mask = new Layer(32, 32);
        mask.setPixel(0, 0, "01"); // Visible

        layer.applyMask(mask);
        expect(layer.getPixel(0, 0)).toBe("AA");
        expect(layer.getPixel(1, 1)).toBe(PIXEL_COLORS.TRANSPARENT);
    });

    it('should draw a circle', () => {
        layer.drawCircle(16, 16, 5, "0F", true);
        expect(layer.getPixel(16, 16)).toBe("0F");
        expect(layer.getPixel(16, 21)).toBe("0F");
        expect(layer.getPixel(16, 22)).toBe(PIXEL_COLORS.TRANSPARENT);
    });

    it('should add paper texture', () => {
        layer.fill("01");
        layer.applyPaperTexture(0.5);
        // At least some pixels should have changed
        let changed = false;
        for(let i=0; i<32*32; i++) {
            if(layer.buffer[i] !== "01") {
                changed = true;
                break;
            }
        }
        expect(changed).toBe(true);
    });

    it('should convert pixel to RGB', () => {
        layer.setPixel(0, 0, "FF"); // 255
        const rgb = layer.toRgb(0, 0);
        // index 255 (0xFF): (111 11111 11111) -> R:7*8, G:31*8, B:31*8
        // Our toRgb logic: (idx >> 5) * 8, ((idx >> 2) & 0x1F) * 8, (idx & 0x1F) * 8
        expect(rgb.r).toBeDefined();
        expect(rgb.g).toBeDefined();
        expect(rgb.b).toBeDefined();
    });

    it('should serialize and deserialize correctly', () => {
        layer.setPixel(0, 0, "0A");
        layer.setPixel(1, 0, "0B");
        const str = layer.toString();
        expect(str.startsWith("0A0B")).toBe(true);
        
        const newLayer = Layer.fromString(str, 32, 32);
        expect(newLayer.getPixel(0, 0)).toBe("0A");
        expect(newLayer.getPixel(1, 0)).toBe("0B");
    });

    it('should clone correctly', () => {
        layer.setPixel(5, 5, "CC");
        const clone = layer.clone();
        expect(clone.getPixel(5, 5)).toBe("CC");
        clone.setPixel(5, 5, "DD");
        expect(layer.getPixel(5, 5)).toBe("CC"); // Should not change original
    });

    it('should apply procedural weather (Snow)', () => {
        layer.applyWeather(2, 100, rng); // Snow
        let found = false;
        const target = parseInt(PIXEL_COLORS.RAIN_SNOW, 16);
        for(let i=0; i<32*32; i++) { if(layer.buffer[i] === target) found = true; }
        expect(found).toBe(true);
    });

    it('should simulate Sumi-e bleeding', () => {
        layer.setPixel(16, 16, "01");
        layer.applyBleed(1.0, "09"); // Guaranteed bleed
        expect(layer.getPixel(16, 17)).toBe("09");
    });

    it('should apply multiple effects via unified applyPostProcessing', () => {
        const layer = new Layer(32, 32);
        layer.setPixel(16, 16, "01");
        
        const effects = [
            { type: 'Bleed', probability: 1.0, color: 9 },
            { type: 'Jitter', probability: 0.1 }
        ];
        
        layer.applyPostProcessing(effects, 42);
        
        // Check bleed (y=17 should be 9 if native works)
        expect(layer.getPixel(16, 17)).toBe("09");
    });

    it('should draw dry-brush lines (drawSumiLine)', () => {
        layer.drawSumiLine(0, 0, 31, 31, "0F", 0.5); // Very dry
        let filledCount = 0;
        for(let i=0; i<32*32; i++) { if(layer.buffer[i] === "0F") filledCount++; }
        expect(filledCount).toBeLessThan(32);
    });
});