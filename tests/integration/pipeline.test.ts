import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import {
  GeneratorRegistry, WeaponGenerator, BuildingGenerator, TerrainGenerator,
  NatureGenerator, CharacterGenerator, CreatureGenerator, ArmorGenerator,
  ItemGenerator, VFXGenerator, UIGenerator, EquipmentGenerator, PropsGenerator,
} from '@pixelforge/generators';

function createFullRegistry(): GeneratorRegistry {
  const registry = new GeneratorRegistry();
  [
    new WeaponGenerator(), new BuildingGenerator(), new TerrainGenerator(),
    new NatureGenerator(), new CharacterGenerator(), new CreatureGenerator(),
    new ArmorGenerator(), new ItemGenerator(), new VFXGenerator(),
    new UIGenerator(), new EquipmentGenerator(), new PropsGenerator(),
  ].forEach(g => registry.register(g));
  return registry;
}

describe('Asset Pipeline Integration', () => {
  const registry = createFullRegistry();

  it('registry contains all 12 generators', () => {
    expect(registry.getAll().length).toBe(12);
  });

  it('all generators produce output with default params', async () => {
    for (const gen of registry.getAll()) {
      const ctx = new MockRenderContext(64, 64);
      const defaults = Object.fromEntries(
        Object.entries(gen.getSchema()).map(([k, v]) => [k, v.value]),
      );
      await gen.generate(ctx, new RNG(42), defaults);
      expect(ctx.getNonTransparentPixelCount(), `${gen.meta.name} produced no output`).toBeGreaterThan(0);
    }
  });

  it('all generators are deterministic', async () => {
    for (const gen of registry.getAll()) {
      const defaults = Object.fromEntries(
        Object.entries(gen.getSchema()).map(([k, v]) => [k, v.value]),
      );
      const ctx1 = new MockRenderContext(64, 64);
      const ctx2 = new MockRenderContext(64, 64);
      await gen.generate(ctx1, new RNG(42), defaults);
      await gen.generate(ctx2, new RNG(42), defaults);
      expect(ctx1.toBuffer(), `${gen.meta.name} not deterministic`).toEqual(ctx2.toBuffer());
    }
  });

  it('generators have unique IDs', () => {
    const ids = registry.getAll().map(g => g.meta.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('generators have unique categories assigned', () => {
    const categories = registry.getCategories();
    expect(categories.length).toBeGreaterThan(5);
  });
});
