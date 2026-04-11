// packages/generators/src/props/PropsGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { PropsGenerator } from './PropsGenerator.js';

const defaults = { propType: 'barrel', seed: 42 };

describe('PropsGenerator', () => {
  const gen = new PropsGenerator();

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

  it('all prop types work', async () => {
    for (const propType of ['barrel', 'crate', 'torch', 'chest', 'pot']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, propType });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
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
