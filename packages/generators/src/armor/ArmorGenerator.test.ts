// packages/generators/src/armor/ArmorGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { ArmorGenerator } from './ArmorGenerator.js';

const defaults = { slot: 'chest', material: 'iron', seed: 42 };

describe('ArmorGenerator', () => {
  const gen = new ArmorGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all slots and materials work', async () => {
    for (const slot of ['helmet', 'chest', 'legs', 'boots']) {
      for (const material of ['iron', 'gold', 'leather']) {
        const ctx = new MockRenderContext(64, 64);
        await gen.generate(ctx, new RNG(1), { ...defaults, slot, material });
        expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
      }
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
