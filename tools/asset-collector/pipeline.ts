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
import { CATEGORY_SEARCH_TERMS, type AssetSource } from './sources/types.js';
import type { SpriteAnalysis } from './analyzers/types.js';

const SOURCES: AssetSource[] = [openGameArt, kenney];
const OUTPUT_DIR = path.resolve('data/reference-rules');

async function analyzeSprite(sprite: Awaited<ReturnType<typeof parseSprite>>): Promise<SpriteAnalysis> {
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

async function collectAndAnalyze(categories: string[], sourcesToUse: string[], limit: number) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const activeSources = SOURCES.filter(s => sourcesToUse.includes(s.name));

  for (const category of categories) {
    console.log(`\n=== ${category} ===`);
    const analyses: SpriteAnalysis[] = [];

    for (const source of activeSources) {
      console.log(`  [${source.name}] collecting...`);
      let count = 0;
      for await (const { buffer, filename: _filename } of source.collect(category, limit)) {
        try {
          const sprite = await parseSprite(buffer, category, 32);
          // Skip nearly empty sprites
          if (sprite.pixels.filter((_v, i) => i % 4 === 3 && sprite.pixels[i]! > 0).length < 10) continue;
          analyses.push(await analyzeSprite(sprite));
          count++;
          process.stdout.write('.');
        } catch { /* skip unparseable */ }
      }
      console.log(` ${count} sprites`);
    }

    if (analyses.length === 0) {
      console.log(`  No samples collected, skipping.`);
      continue;
    }

    const rules = aggregate(category, analyses);
    const outPath = path.join(OUTPUT_DIR, `${category}.json`);
    fs.writeFileSync(outPath, JSON.stringify(rules, null, 2));
    console.log(`  Rules saved: ${outPath} (${rules.sampleCount} samples)`);
  }

  console.log('\nDone.');
}

// CLI
const args = process.argv.slice(2);
const getArg = (name: string, def: string) => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
};

const categories = getArg('categories', Object.keys(CATEGORY_SEARCH_TERMS).join(',')).split(',');
const sources = getArg('sources', 'opengameart,kenney').split(',');
const limit = parseInt(getArg('limit', '50'), 10);

collectAndAnalyze(categories, sources, limit).catch(console.error);
