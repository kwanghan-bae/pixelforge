// packages/generators/src/building/BuildingGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { BuildingGenerator } from './BuildingGenerator.js';

const defaults = { buildingType: 'House', material: 'Brick', viewMode: 'SIDE', seed: 42 };

describe('BuildingGenerator', () => {
  const gen = new BuildingGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(20);
  });

  it('deterministic for same seed', async () => {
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

  it('all building types and materials work', async () => {
    for (const buildingType of ['House', 'Tower', 'Wall']) {
      for (const material of ['Brick', 'Wood', 'Stone']) {
        const ctx = new MockRenderContext(64, 64);
        await gen.generate(ctx, new RNG(1), { ...defaults, buildingType, material });
        expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
      }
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
