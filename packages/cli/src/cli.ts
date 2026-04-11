import { RNG, PaletteManager, createEasternPalette } from '@pixelforge/core';
import {
  GeneratorRegistry,
  WeaponGenerator,
  BuildingGenerator,
  TerrainGenerator,
  NatureGenerator,
  CharacterGenerator,
  CreatureGenerator,
  ArmorGenerator,
  ItemGenerator,
  VFXGenerator,
  UIGenerator,
  EquipmentGenerator,
  PropsGenerator,
} from '@pixelforge/generators';
import { NodeRenderContext } from './NodeRenderContext.js';
import fs from 'fs';
import path from 'path';
import { PNG } from 'pngjs';

const registry = new GeneratorRegistry();
[
  WeaponGenerator,
  BuildingGenerator,
  TerrainGenerator,
  NatureGenerator,
  CharacterGenerator,
  CreatureGenerator,
  ArmorGenerator,
  ItemGenerator,
  VFXGenerator,
  UIGenerator,
  EquipmentGenerator,
  PropsGenerator,
].forEach(G => registry.register(new G()));

const paletteManager = new PaletteManager();
paletteManager.registerPreset('EASTERN', createEasternPalette());
paletteManager.setPalette('EASTERN');

const args = process.argv.slice(2);
const type = args[0] ?? 'weapon';
const count = parseInt(args[1] ?? '1', 10);
const outDir = args[2] ?? './output';

const allGenerators = registry.getAll();
const gen = allGenerators.find(
  g => g.meta.category.toLowerCase() === type || g.meta.id.toLowerCase().includes(type.toLowerCase()),
);

if (!gen) {
  console.error(
    `Unknown type: ${type}. Available: ${allGenerators.map(g => g.meta.name).join(', ')}`,
  );
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

(async () => {
  for (let i = 0; i < count; i++) {
    const ctx = new NodeRenderContext(64, 64, paletteManager);
    const seed = Math.floor(Math.random() * 99999);
    await gen.generate(ctx, new RNG(seed), { seed });
    const imgData = ctx.toImageData();
    const png = new PNG({ width: 64, height: 64 });
    for (let j = 0; j < imgData.data.length; j++) {
      png.data[j] = imgData.data[j]!;
    }
    const buf = PNG.sync.write(png);
    fs.writeFileSync(path.join(outDir, `${type}_${seed}.png`), buf);
    process.stdout.write('.');
  }
  console.log(`\n${count} assets saved to ${outDir}/`);
})();
