// packages/generators/src/template/TemplateBasedGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { TemplateBasedGenerator } from './TemplateBasedGenerator.js';

// Mock templates: 3 simple 4x4 sprites with DISTINCT pixel patterns
const mockTemplates = [
  { id: 'test_0', pixels: new Uint8Array(16), size: 4 },
  { id: 'test_1', pixels: new Uint8Array(16), size: 4 },
  { id: 'test_2', pixels: new Uint8Array(16), size: 4 },
];
mockTemplates[0]!.pixels.set([0,40,40,40, 40,40,40,40, 40,40,40,40, 40,40,40,0]);
mockTemplates[1]!.pixels.set([0,60,60,60, 60,60,60,60, 60,60,60,60, 60,60,60,0]);
mockTemplates[2]!.pixels.set([0,80,80,80, 80,80,80,80, 80,80,80,80, 80,80,80,0]);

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
    await gen.generate(ctx2, new RNG(50000), { seed: 50000 });
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
