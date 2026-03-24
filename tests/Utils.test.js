import { describe, it, expect } from 'vitest';
import { RNG } from '../src/utils/RNG.js';
import { Perlin } from '../src/utils/Perlin.js';

describe('Utility Logic Check', () => {
    describe('RNG (Random Number Generator)', () => {
        it('should produce identical sequences for the same seed', () => {
            const rng1 = new RNG(12345);
            const rng2 = new RNG(12345);
            expect(rng1.random()).toBe(rng2.random());
            expect(rng1.random()).toBe(rng2.random());
        });

        it('should produce numbers within the specified range', () => {
            const rng = new RNG(999);
            for (let i = 0; i < 100; i++) {
                const val = rng.range(10, 20);
                expect(val).toBeGreaterThanOrEqual(10);
                expect(val).toBeLessThanOrEqual(20);
            }
        });
    });

    describe('Perlin Noise', () => {
        it('should produce consistent noise values', () => {
            const p1 = new Perlin(1);
            const p2 = new Perlin(1);
            expect(p1.noise(0.5, 0.5, 0)).toBe(p2.noise(0.5, 0.5, 0));
        });

        it('should vary values based on coordinates', () => {
            const p = new Perlin(42);
            const v1 = p.noise(0.1, 0.1, 0);
            const v2 = p.noise(0.9, 0.9, 0);
            expect(v1).not.toBe(v2);
        });
    });
});
