import fs from 'fs';
import path from 'path';
import { parseSprite } from './sprite-parser.js';
import { analyzeSilhouette } from './analyzers/SilhouetteAnalyzer.js';
import { analyzeShading } from './analyzers/ShadingAnalyzer.js';
import { analyzeColor } from './analyzers/ColorAnalyzer.js';
import { analyzeStructure } from './analyzers/StructureAnalyzer.js';
import { aggregate } from './aggregator.js';
import { openGameArt } from './sources/opengameart.js';
import { kenney } from './sources/kenney.js';
import { gameIcons, cleanupGameIcons } from './sources/gameicons.js';
import { ALL_CATEGORIES, type AssetSource } from './sources/types.js';
import { Deduplicator } from './dedup.js';
import type { SpriteAnalysis } from './analyzers/types.js';

const ALL_SOURCES: AssetSource[] = [openGameArt, kenney, gameIcons];
const OUTPUT_DIR = path.resolve('data/reference-rules');
const HASH_DIR = path.resolve('data/reference-rules/.hashes');

async function analyzeSpriteData(sprite: Awaited<ReturnType<typeof parseSprite>>): Promise<SpriteAnalysis> {
  const sil = analyzeSilhouette(sprite);
  const shading = analyzeShading(sprite);
  const color = analyzeColor(sprite);
  const structure = analyzeStructure(sprite);
  return {
    aspectRatio: sil.aspectRatio,
    centerOfMassX: sil.centerOfMassX,
    centerOfMassY: sil.centerOfMassY,
    fillRatio: sil.fillRatio,
    brightnessHistogram: [],
    highlightX: shading.highlightX,
    highlightY: shading.highlightY,
    dominantHues: color.dominantHues,
    saturation: (color.saturationRange[0] + color.saturationRange[1]) / 2,
    contrast: color.contrastRatio,
    parts: structure.parts,
  };
}

async function collectAndAnalyze(categories: string[], sourceNames: string[], limitPerSource: number, concurrency: number) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(HASH_DIR, { recursive: true });

  const activeSources = ALL_SOURCES.filter(s => sourceNames.includes(s.name));
  const startTime = Date.now();

  console.log(`\nUniPixel-8 Asset Reference Pipeline`);
  console.log(`   Sources: ${activeSources.map(s => s.name).join(', ')}`);
  console.log(`   Categories: ${categories.join(', ')}`);
  console.log(`   Limit per source/category: ${limitPerSource}`);
  console.log(`   Concurrency: ${concurrency}`);
  console.log(`   Max potential: ${limitPerSource * activeSources.length} per category\n`);

  async function processCategory(category: string) {
    const categoryStart = Date.now();
    console.log(`\n--- ${category.toUpperCase()} ---`);

    const dedup = new Deduplicator(path.join(HASH_DIR, `${category}.json`));
    const analyses: SpriteAnalysis[] = [];

    // Load existing analyses if incremental
    const existingPath = path.join(OUTPUT_DIR, `${category}.json`);
    let existingCount = 0;
    if (fs.existsSync(existingPath)) {
      try {
        const existing = JSON.parse(fs.readFileSync(existingPath, 'utf-8'));
        existingCount = existing.sampleCount ?? 0;
      } catch { /* ignore parse errors */ }
    }

    for (const source of activeSources) {
      const sourceStart = Date.now();
      let sourceCount = 0;
      let skipCount = 0;
      process.stdout.write(`  [${source.name}:${category}] `);

      try {
        for await (const { buffer } of source.collect(category, limitPerSource)) {
          try {
            if (!dedup.isNew(buffer)) { skipCount++; continue; }

            // Try as single sprite first
            const sprite = await parseSprite(buffer, category, 32);
            const nonEmpty = sprite.pixels.filter((_: number, i: number) => i % 4 === 3 && sprite.pixels[i]! > 0).length;
            if (nonEmpty < 10) continue;

            analyses.push(await analyzeSpriteData(sprite));
            sourceCount++;
            if (sourceCount % 10 === 0) process.stdout.write('#');
            else process.stdout.write('.');
          } catch { /* skip unparseable */ }
        }
      } catch (e) {
        process.stdout.write(` ERR:${(e as Error).message?.slice(0, 40)}`);
      }

      const elapsed = ((Date.now() - sourceStart) / 1000).toFixed(1);
      console.log(` -> ${sourceCount} new, ${skipCount} dupes (${elapsed}s)`);
    }

    dedup.save();

    if (analyses.length === 0 && existingCount === 0) {
      console.log(`  No samples, skipping.`);
      return;
    }

    const rules = aggregate(category, analyses);
    // Merge with existing count for incremental reporting
    rules.sampleCount += existingCount;
    fs.writeFileSync(existingPath, JSON.stringify(rules, null, 2));

    const elapsed = ((Date.now() - categoryStart) / 1000).toFixed(1);
    console.log(`  ${rules.sampleCount} total samples (${analyses.length} new) -> ${existingPath} (${elapsed}s)`);
  }

  // Process categories in batches of `concurrency`
  for (let i = 0; i < categories.length; i += concurrency) {
    const batch = categories.slice(i, i + concurrency);
    await Promise.allSettled(batch.map(cat => processCategory(cat)));
  }

  cleanupGameIcons();

  const totalElapsed = ((Date.now() - startTime) / 1000).toFixed(0);
  console.log(`\nDone in ${totalElapsed}s.`);
  console.log(`   Rules: ${fs.readdirSync(OUTPUT_DIR).filter(f => f.endsWith('.json')).length} categories`);

  // Print summary table
  console.log('\n   Category       | Samples');
  console.log('   ----------------+---------');
  for (const cat of categories) {
    const rulePath = path.join(OUTPUT_DIR, `${cat}.json`);
    if (fs.existsSync(rulePath)) {
      try {
        const r = JSON.parse(fs.readFileSync(rulePath, 'utf-8'));
        console.log(`   ${cat.padEnd(16)} | ${r.sampleCount}`);
      } catch { /* skip */ }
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
const limitPerSource = parseInt(getArg('limit', '500'), 10);
const concurrency = parseInt(getArg('concurrency', '3'), 10);

collectAndAnalyze(categories, sources, limitPerSource, concurrency).catch(console.error);
