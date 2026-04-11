// packages/generators/src/character/CharacterGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { CharacterGenerator } from './CharacterGenerator.js';

const defaults = { bodyType: 'medium', hairStyle: 'short', seed: 42 };

describe('CharacterGenerator', () => {
  const gen = new CharacterGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(30);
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

  it('all body types and hair styles work', async () => {
    for (const bodyType of ['small', 'medium', 'large']) {
      for (const hairStyle of ['short', 'long', 'bald']) {
        const ctx = new MockRenderContext(64, 64);
        await gen.generate(ctx, new RNG(1), { ...defaults, bodyType, hairStyle });
        expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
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
