// packages/generators/src/weapon/WeaponGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { WeaponGenerator } from './WeaponGenerator.js';

const defaults = { type: 'short', seed: 42 };

describe('WeaponGenerator', () => {
  const gen = new WeaponGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic for same seed', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds on small canvas', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all weapon types work', async () => {
    for (const type of ['short', 'long', 'great']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, type });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
    }
  });

  it('different seeds produce different output', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
