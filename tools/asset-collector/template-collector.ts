// tools/asset-collector/template-collector.ts
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { encode } from '@msgpack/msgpack';
import { openGameArt } from './sources/opengameart.js';
import { kenney } from './sources/kenney.js';
import { gameIcons } from './sources/gameicons.js';
import { Deduplicator } from './dedup.js';
import { ALL_CATEGORIES, type AssetSource } from './sources/types.js';

const SOURCES: AssetSource[] = [openGameArt, kenney, gameIcons];
const OUTPUT_DIR = path.resolve('data/templates');
const HASH_DIR = path.resolve('data/templates/.hashes');
const SIZES = [32, 64];

// Simple palette: map RGBA pixel to nearest palette index
function rgbToPaletteIndex(r: number, g: number, b: number, a: number): number {
  if (a < 128) return 0; // transparent
  // Quantize to 256-color space using 6×6×6 RGB cube (indices 16-231)
  const ri = Math.round(r / 255 * 5);
  const gi = Math.round(g / 255 * 5);
  const bi = Math.round(b / 255 * 5);
  return 16 + ri * 36 + gi * 6 + bi;
}

async function processSprite(pngBuffer: Buffer, size: number): Promise<Uint8Array | null> {
  try {
    const { data, info } = await sharp(pngBuffer)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const pixels = new Uint8Array(info.width * info.height);
    let nonEmpty = 0;

    for (let i = 0; i < info.width * info.height; i++) {
      const r = data[i * 4] ?? 0;
      const g = data[i * 4 + 1] ?? 0;
      const b = data[i * 4 + 2] ?? 0;
      const a = data[i * 4 + 3] ?? 0;
      pixels[i] = rgbToPaletteIndex(r, g, b, a);
      if (pixels[i] !== 0) nonEmpty++;
    }

    // Skip nearly empty sprites (< 5% filled)
    if (nonEmpty < size * size * 0.05) return null;

    return pixels;
  } catch { return null; }
}

async function collectTemplates(categories: string[], sourceNames: string[], limitPerSource: number) {
  fs.mkdirSync(HASH_DIR, { recursive: true });
  const activeSources = SOURCES.filter(s => sourceNames.includes(s.name));

  console.log(`\nPixelForge Template Collector`);
  console.log(`  Sources: ${activeSources.map(s => s.name).join(', ')}`);
  console.log(`  Categories: ${categories.join(', ')}`);
  console.log(`  Limit per source: ${limitPerSource}\n`);

  for (const category of categories) {
    console.log(`\n--- ${category.toUpperCase()} ---`);
    const dedup = new Deduplicator(path.join(HASH_DIR, `${category}.json`));

    for (const size of SIZES) {
      const catDir = path.join(OUTPUT_DIR, category, `${size}x${size}`);
      fs.mkdirSync(catDir, { recursive: true });

      let count = 0;
      for (const source of activeSources) {
        process.stdout.write(`  [${source.name}:${size}px] `);
        let sourceCount = 0;

        try {
          for await (const { buffer } of source.collect(category, limitPerSource)) {
            if (!dedup.isNew(buffer)) continue;
            const pixels = await processSprite(buffer, size);
            if (!pixels) continue;

            const templateId = `${category}_${size}_${count}`;
            const templateData = encode({ id: templateId, category, size, pixels });
            fs.writeFileSync(path.join(catDir, `${templateId}.msgpack`), templateData);

            count++;
            sourceCount++;
            if (sourceCount % 10 === 0) process.stdout.write('#');
            else process.stdout.write('.');
          }
        } catch { /* skip source errors */ }

        console.log(` ${sourceCount} templates`);
      }

      console.log(`  ${size}×${size}: ${count} total templates saved`);
    }

    dedup.save();
  }

  // Print summary
  console.log('\n=== Summary ===');
  for (const category of categories) {
    for (const size of SIZES) {
      const dir = path.join(OUTPUT_DIR, category, `${size}x${size}`);
      const count = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.msgpack')).length : 0;
      console.log(`  ${category}/${size}x${size}: ${count} templates`);
    }
  }
}

// CLI
const args = process.argv.slice(2);
const getArg = (name: string, def: string) => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
};

const categories = getArg('categories', ALL_CATEGORIES.join(',')).split(',');
const sources = getArg('sources', 'opengameart,kenney,gameicons').split(',');
const limit = parseInt(getArg('limit', '200'), 10);

collectTemplates(categories, sources, limit).catch(console.error);
