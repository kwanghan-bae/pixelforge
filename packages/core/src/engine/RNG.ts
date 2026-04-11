import type { IRNG } from '../types/rng.js';

export class RNG implements IRNG {
  seed: number;

  constructor(seed: number) {
    this.seed = seed || 123456;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  range(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)]!;
  }
}
