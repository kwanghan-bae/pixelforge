// tools/asset-collector/catalog-collector.ts
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { openGameArt } from './sources/opengameart.js';
import { kenney } from './sources/kenney.js';
import { Deduplicator } from './dedup.js';
import { ALL_CATEGORIES, type AssetSource } from './sources/types.js';

const SOURCES: AssetSource[] = [openGameArt, kenney];
const OUTPUT_DIR = path.resolve('data/catalog');
const HASH_DIR = path.resolve('data/catalog/.hashes');

interface CatalogEntry {
  id: string;
  category: string;
  thumbnail: string; // base64 data URL
  width: number;
  height: number;
  license: string;
  author: string;
  sourceUrl: string;
  sourceName: string;
  title: string;
}

async function collectCatalog(categories: string[], sourceNames: string[], limit: number) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(HASH_DIR, { recursive: true });

  const activeSources = SOURCES.filter(s => sourceNames.includes(s.name));

  console.log(`\nPixelForge Catalog Collector`);
  console.log(`  Sources: ${activeSources.map(s => s.name).join(', ')}`);
  console.log(`  Categories: ${categories.join(', ')}`);
  console.log(`  Limit per source: ${limit}\n`);

  for (const category of categories) {
    console.log(`\n--- ${category.toUpperCase()} ---`);
    const dedup = new Deduplicator(path.join(HASH_DIR, `${category}.json`));
    const entries: CatalogEntry[] = [];

    // Load existing catalog if present
    const catalogPath = path.join(OUTPUT_DIR, `${category}.json`);
    if (fs.existsSync(catalogPath)) {
      try {
        const existing = JSON.parse(fs.readFileSync(catalogPath, 'utf-8')) as CatalogEntry[];
        entries.push(...existing);
      } catch { /* start fresh */ }
    }

    for (const source of activeSources) {
      let count = 0;
      process.stdout.write(`  [${source.name}] `);

      try {
        for await (const { buffer, filename, meta } of source.collect(category, limit)) {
          if (!dedup.isNew(buffer)) continue;

          // Resize to 64x64 max for thumbnail (keep aspect, pad transparent)
          try {
            const resized = await sharp(buffer)
              .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
              .png()
              .toBuffer();

            const imgMeta = await sharp(buffer).metadata();
            if ((imgMeta.width ?? 0) < 8 || (imgMeta.height ?? 0) < 8) continue;

            const dataUrl = `data:image/png;base64,${resized.toString('base64')}`;

            entries.push({
              id: `${category}_${source.name}_${count}`,
              category,
              thumbnail: dataUrl,
              width: imgMeta.width ?? 32,
              height: imgMeta.height ?? 32,
              license: meta?.license ?? (source.name === 'kenney' ? 'CC0' : 'unknown'),
              author: meta?.author ?? (source.name === 'kenney' ? 'Kenney' : 'unknown'),
              sourceUrl: meta?.sourceUrl ?? '',
              sourceName: source.name === 'kenney' ? 'Kenney.nl' : 'OpenGameArt.org',
              title: meta?.title ?? filename.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
            });

            count++;
            if (count % 10 === 0) process.stdout.write('#');
            else process.stdout.write('.');
          } catch { /* skip bad images */ }
        }
      } catch { /* skip source errors */ }

      console.log(` ${count} entries`);
    }

    dedup.save();

    // Filter out unknowns for catalog (we want proper attribution)
    const catalogEntries = entries.filter(e => e.license !== 'unknown');
    fs.writeFileSync(catalogPath, JSON.stringify(catalogEntries, null, 0));
    console.log(`  Catalog: ${catalogEntries.length} entries (${entries.length - catalogEntries.length} skipped: unknown license)`);
  }

  // Print summary
  console.log('\n=== Summary ===');
  for (const category of categories) {
    const p = path.join(OUTPUT_DIR, `${category}.json`);
    if (fs.existsSync(p)) {
      const entries = JSON.parse(fs.readFileSync(p, 'utf-8')) as CatalogEntry[];
      const byLicense: Record<string, number> = {};
      for (const e of entries) { byLicense[e.license] = (byLicense[e.license] ?? 0) + 1; }
      console.log(`  ${category}: ${entries.length} entries — ${JSON.stringify(byLicense)}`);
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
const sources = getArg('sources', 'opengameart,kenney').split(',');
const limit = parseInt(getArg('limit', '200'), 10);

collectCatalog(categories, sources, limit).catch(console.error);
