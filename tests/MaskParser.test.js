import { describe, it, expect } from 'vitest';
import { parseMask } from '../src/data/masks.js';

describe('MaskParser (UniPixel-8)', () => {
    it('should parse 2-character hex chunks into grid indices', () => {
        const input = [
            "000102FF"
        ];
        const { width, height, grid } = parseMask(input, 4, 1);
        
        expect(width).toBe(4);
        expect(height).toBe(1);
        expect(grid[0]).toBe(0);   // '00'
        expect(grid[1]).toBe(1);   // '01'
        expect(grid[2]).toBe(2);   // '02'
        expect(grid[3]).toBe(255); // 'FF'
    });

    it('should handle undefined input gracefully', () => {
        const result = parseMask(undefined);
        expect(result.grid).toBeDefined();
        expect(result.width).toBe(32);
    });
});