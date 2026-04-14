// tools/asset-collector/png-collector.ts
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { openGameArt } from './sources/opengameart.js';
import { kenney } from './sources/kenney.js';
import { gameIcons } from './sources/gameicons.js';
import { Deduplicator } from './dedup.js';
import { classify, type AssetType } from './classifier.js';
import { ALL_CATEGORIES } from './sources/types.js';

const SOURCES = [openGameArt, kenney, gameIcons];
const OUTPUT_BASE = path.resolve('packages/web/static/assets');
const HASH_FILE = path.resolve('packages/web/static/assets/.dedup.json');

interface IndexEntry {
  id: string;
  file: string;
  license: string;
  author: string;
  source: string;
  sourceUrl: string;
  tags: string[];
  w: number;
  h: number;
}

const indices: Record<string, IndexEntry[]> = {};

function getIndex(type: AssetType): IndexEntry[] {
  if (!indices[type]) indices[type] = [];
  return indices[type]!;
}

function loadExistingIndices() {
  const types: AssetType[] = ['characters', 'tilesets', 'objects', 'ui', 'icons', 'backgrounds', 'effects', 'fonts'];
  for (const t of types) {
    const indexPath = path.join(OUTPUT_BASE, t, 'index.json');
    if (fs.existsSync(indexPath)) {
      try { indices[t] = JSON.parse(fs.readFileSync(indexPath, 'utf-8')); } catch { /* fresh */ }
    }
  }
}

async function savePng(buffer: Buffer, type: AssetType, id: string): Promise<{ file: string; w: number; h: number } | null> {
  const dir = path.join(OUTPUT_BASE, type);
  fs.mkdirSync(dir, { recursive: true });
  const file = `${id}.png`;
  const filePath = path.join(dir, file);

  try {
    const meta = await sharp(buffer).metadata();
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    if (w < 8 || h < 8) return null;

    if (w <= 128 && h <= 128) {
      // Small enough — save directly
      await sharp(buffer).png().toFile(filePath);
      return { file, w, h };
    } else {
      // Spritesheet — split into tiles
      const tileSize = Math.min(w, h) >= 64 ? 32 : 16;
      const cols = Math.floor(w / tileSize);
      const rows = Math.floor(h / tileSize);
      let saved = 0;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const tileId = `${id}_${r}_${c}`;
          const tilePath = path.join(dir, `${tileId}.png`);
          try {
            const tile = await sharp(buffer)
              .extract({ left: c * tileSize, top: r * tileSize, width: tileSize, height: tileSize })
              .ensureAlpha().raw().toBuffer();
            // Skip empty tiles
            let hasContent = false;
            for (let px = 3; px < tile.length; px += 4) {
              if ((tile[px] ?? 0) > 10) { hasContent = true; break; }
            }
            if (!hasContent) continue;
            await sharp(tile, { raw: { width: tileSize, height: tileSize, channels: 4 } })
              .png().toFile(tilePath);
            saved++;
          } catch { /* skip bad tile */ }
        }
      }
      // Return info for first tile (others added separately in collect loop)
      return saved > 0 ? { file: `${id}_0_0.png`, w: tileSize, h: tileSize } : null;
    }
  } catch { return null; }
}

async function collect(sourceNames: string[], searchCategories: string[], limit: number) {
  const dedup = new Deduplicator(HASH_FILE);
  loadExistingIndices();
  const activeSources = SOURCES.filter(s => sourceNames.includes(s.name));

  console.log(`\nPixelForge Asset Collector v4`);
  console.log(`  Sources: ${activeSources.map(s => s.name).join(', ')}`);
  console.log(`  Search categories: ${searchCategories.join(', ')}`);
  console.log(`  Limit per source/category: ${limit}\n`);

  let totalNew = 0;

  for (const searchCat of searchCategories) {
    console.log(`\n--- Searching: ${searchCat} ---`);

    for (const source of activeSources) {
      let count = 0;
      process.stdout.write(`  [${source.name}] `);

      try {
        for await (const { buffer, filename, meta } of source.collect(searchCat, limit)) {
          if (!dedup.isNew(buffer)) continue;

          const imgMeta = await sharp(buffer).metadata().catch(() => null);
          if (!imgMeta) continue;
          const w = imgMeta.width ?? 0;
          const h = imgMeta.height ?? 0;

          const folderHints = [searchCat, source.name];
          const cls = classify(filename, folderHints, searchCat, w, h);
          const id = `${cls.type}_${source.name}_${searchCat}_${count}`;

          const license = meta?.license ?? (source.name === 'kenney' ? 'CC0' : 'unknown');
          if (license === 'unknown') continue;

          const author = meta?.author ?? (source.name === 'kenney' ? 'Kenney' : source.name === 'gameicons' ? 'game-icons.net' : 'unknown');

          if (w <= 128 && h <= 128) {
            const saved = await savePng(buffer, cls.type, id);
            if (!saved) continue;
            getIndex(cls.type).push({
              id, file: saved.file, license, author,
              source: source.name, sourceUrl: meta?.sourceUrl ?? '',
              tags: cls.tags, w: saved.w, h: saved.h,
            });
            count++;
          } else {
            // Spritesheet: save tiles and add each to index
            const tileSize = Math.min(w, h) >= 64 ? 32 : 16;
            const cols = Math.floor(w / tileSize);
            const rows = Math.floor(h / tileSize);
            const dir = path.join(OUTPUT_BASE, cls.type);
            fs.mkdirSync(dir, { recursive: true });

            for (let r = 0; r < rows; r++) {
              for (let c = 0; c < cols; c++) {
                const tileId = `${id}_${r}_${c}`;
                try {
                  const tile = await sharp(buffer)
                    .extract({ left: c * tileSize, top: r * tileSize, width: tileSize, height: tileSize })
                    .ensureAlpha().raw().toBuffer();
                  let hasContent = false;
                  for (let px = 3; px < tile.length; px += 4) {
                    if ((tile[px] ?? 0) > 10) { hasContent = true; break; }
                  }
                  if (!hasContent) continue;
                  await sharp(tile, { raw: { width: tileSize, height: tileSize, channels: 4 } })
                    .png().toFile(path.join(dir, `${tileId}.png`));
                  getIndex(cls.type).push({
                    id: tileId, file: `${tileId}.png`, license, author,
                    source: source.name, sourceUrl: meta?.sourceUrl ?? '',
                    tags: cls.tags, w: tileSize, h: tileSize,
                  });
                  count++;
                } catch { /* skip */ }
              }
            }
          }

          if (count % 10 === 0) process.stdout.write('#');
          else process.stdout.write('.');
        }
      } catch (err) {
        console.error(` error: ${err}`);
      }

      console.log(` ${count} assets`);
      totalNew += count;
    }
  }

  dedup.save();

  // Save all indices
  for (const [type, entries] of Object.entries(indices)) {
    const dir = path.join(OUTPUT_BASE, type);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(entries));
  }

  // Summary
  console.log(`\n=== Summary ===`);
  console.log(`  New assets: ${totalNew}`);
  for (const [type, entries] of Object.entries(indices)) {
    console.log(`  ${type}: ${entries.length}`);
  }
}

// CLI
const args = process.argv.slice(2);
const getArg = (name: string, def: string) => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
};
const sources = getArg('sources', 'opengameart,kenney,gameicons').split(',');
const categories = getArg('search', ALL_CATEGORIES.join(',')).split(',');
const limit = parseInt(getArg('limit', '200'), 10);

collect(sources, categories, limit).catch(console.error);
