// packages/generators/src/template/TemplateBasedGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { TemplateBasedGenerator } from './TemplateBasedGenerator.js';

// Mock templates: 3 simple 4x4 sprites
const mockTemplates = [
  { id: 'test_0', pixels: new Uint8Array(16).fill(40), size: 4 },
  { id: 'test_1', pixels: new Uint8Array(16).fill(60), size: 4 },
  { id: 'test_2', pixels: new Uint8Array(16).fill(80), size: 4 },
];
// Set transparent pixel
mockTemplates.forEach(t => { t.pixels[0] = 0; });

const gen = new TemplateBasedGenerator('weapon', 'WEAPON', mockTemplates);

describe('TemplateBasedGenerator', () => {
  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(32, 32);
    await gen.generate(ctx, new RNG(42), { seed: 42 });
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
  });

  it('deterministic for same seed', async () => {
    const ctx1 = new MockRenderContext(32, 32);
    const ctx2 = new MockRenderContext(32, 32);
    await gen.generate(ctx1, new RNG(42), { seed: 42 });
    await gen.generate(ctx2, new RNG(42), { seed: 42 });
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('different seeds produce different output', async () => {
    const ctx1 = new MockRenderContext(32, 32);
    const ctx2 = new MockRenderContext(32, 32);
    await gen.generate(ctx1, new RNG(1), { seed: 1 });
    await gen.generate(ctx2, new RNG(999), { seed: 999 });
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
