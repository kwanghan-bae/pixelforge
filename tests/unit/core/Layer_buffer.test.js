import { describe, it, expect } from 'vitest';
import { Layer } from '../../../src/core/Layer.js';
import { PIXEL_COLORS } from '../../../src/core/Constants.js';

describe('Layer.js Memory Optimization (Stage 1)', () => {
    it('should initialize with a Uint8Array buffer', () => {
        const layer = new Layer(10, 10);
        // Stage 1 이후에는 Uint8Array여야 함
        expect(layer.buffer).toBeInstanceOf(Uint8Array);
        expect(layer.buffer.length).toBe(100);
        expect(layer.buffer[0]).toBe(0); // PIXEL_COLORS.TRANSPARENT '00' -> 0
    });

    it('should set and get pixels using hex strings (backward compatibility)', () => {
        const layer = new Layer(10, 10);
        layer.setPixel(5, 5, '1A');
        expect(layer.getPixel(5, 5)).toBe('1A');
        
        // 내부적으로는 숫자로 저장되어야 함
        expect(layer.buffer[5 * 10 + 5]).toBe(0x1A);
    });

    it('should handle setPixel with numeric values', () => {
        const layer = new Layer(10, 10);
        layer.setPixel(2, 2, 0xFF);
        expect(layer.getPixel(2, 2)).toBe('FF');
    });

    it('should correctly clone the Uint8Array buffer', () => {
        const layer = new Layer(5, 5);
        layer.setPixel(0, 0, 'FF');
        const cloned = layer.clone();
        
        expect(cloned.buffer).toBeInstanceOf(Uint8Array);
        expect(cloned.getPixel(0, 0)).toBe('FF');
        
        cloned.setPixel(0, 0, '00');
        expect(layer.getPixel(0, 0)).toBe('FF'); // 독립성 검증
    });

    it('should maintain merge functionality', () => {
        const base = new Layer(10, 10);
        const brush = new Layer(2, 2);
        brush.fill('01');
        
        base.mergeWithOffset(brush, 4, 4);
        expect(base.getPixel(4, 4)).toBe('01');
        expect(base.getPixel(5, 5)).toBe('01');
        expect(base.getPixel(3, 3)).toBe('00');
    });
});
