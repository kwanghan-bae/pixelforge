import { describe, it, expect } from 'vitest';
import { RNG } from './RNG.js';

describe('RNG', () => {
  it('produces deterministic sequence for same seed', () => {
    const a = new RNG(42);
    const b = new RNG(42);
    const seqA = Array.from({ length: 10 }, () => a.next());
    const seqB = Array.from({ length: 10 }, () => b.next());
    expect(seqA).toEqual(seqB);
  });

  it('next() returns values in [0, 1)', () => {
    const rng = new RNG(1);
    for (let i = 0; i < 100; i++) {
      const v = rng.next();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('range() returns integers in [min, max] inclusive', () => {
    const rng = new RNG(99);
    const results = new Set<number>();
    for (let i = 0; i < 200; i++) {
      const v = rng.range(3, 7);
      expect(v).toBeGreaterThanOrEqual(3);
      expect(v).toBeLessThanOrEqual(7);
      expect(Number.isInteger(v)).toBe(true);
      results.add(v);
    }
    expect(results.size).toBe(5);
  });

  it('pick() returns elements from the array', () => {
    const rng = new RNG(7);
    const arr = ['a', 'b', 'c'] as const;
    for (let i = 0; i < 50; i++) {
      expect(arr).toContain(rng.pick(arr));
    }
  });

  it('different seeds produce different sequences', () => {
    const a = new RNG(1);
    const b = new RNG(2);
    const seqA = Array.from({ length: 5 }, () => a.next());
    const seqB = Array.from({ length: 5 }, () => b.next());
    expect(seqA).not.toEqual(seqB);
  });

  it('defaults seed to 123456 when given 0', () => {
    const rng = new RNG(0);
    expect(rng.seed).toBe(123456);
  });
});
