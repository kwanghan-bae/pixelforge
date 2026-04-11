# Large-Scale Asset Collection Pipeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the asset collection pipeline to reliably collect 2,000+ reference patterns per category from 4 verified sources (OpenGameArt, Kenney, game-icons.net, GitHub CC0), with hash-based deduplication and incremental collection support.

**Architecture:** Rewrite source collectors based on tested-and-verified methods. OGA uses multi-keyword HTML scraping with pagination. Kenney dynamically discovers ZIP URLs from asset pages. game-icons downloads the full GitHub SVG archive and rasterizes via sharp. Pipeline adds SHA-256 deduplication and incremental mode (skip already-collected hashes).

**Tech Stack:** TypeScript, tsx, sharp, node-fetch, crypto (SHA-256)

**Depends on:** Existing analyzers (SilhouetteAnalyzer, ShadingAnalyzer, ColorAnalyzer, StructureAnalyzer) + aggregator + sprite-parser from previous plan.

---

### Task 1: Hash-Based Deduplication Module

**Files:**
- Create: `tools/asset-collector/dedup.ts`
- Create: `tools/asset-collector/dedup.test.ts`

- [ ] **Step 1: Write test**

```typescript
// tools/asset-collector/dedup.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { Deduplicator } from './dedup.js';
import fs from 'fs';

describe('Deduplicator', () => {
  const hashFile = '/tmp/test-dedup-hashes.json';

  beforeEach(() => {
    if (fs.existsSync(hashFile)) fs.unlinkSync(hashFile);
  });

  it('accepts first occurrence of a buffer', () => {
    const dedup = new Deduplicator(hashFile);
    const buf = Buffer.from([1, 2, 3, 4]);
    expect(dedup.isNew(buf)).toBe(true);
  });

  it('rejects duplicate buffer', () => {
    const dedup = new Deduplicator(hashFile);
    const buf = Buffer.from([1, 2, 3, 4]);
    dedup.isNew(buf);
    expect(dedup.isNew(buf)).toBe(false);
  });

  it('accepts different buffers', () => {
    const dedup = new Deduplicator(hashFile);
    expect(dedup.isNew(Buffer.from([1, 2]))).toBe(true);
    expect(dedup.isNew(Buffer.from([3, 4]))).toBe(true);
  });

  it('persists hashes to disk and loads on restart', () => {
    const d1 = new Deduplicator(hashFile);
    d1.isNew(Buffer.from([10, 20, 30]));
    d1.save();
    const d2 = new Deduplicator(hashFile);
    expect(d2.isNew(Buffer.from([10, 20, 30]))).toBe(false);
    expect(d2.isNew(Buffer.from([40, 50]))).toBe(true);
  });

  it('reports count', () => {
    const dedup = new Deduplicator(hashFile);
    dedup.isNew(Buffer.from([1]));
    dedup.isNew(Buffer.from([2]));
    dedup.isNew(Buffer.from([1])); // duplicate
    expect(dedup.count).toBe(2);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// tools/asset-collector/dedup.ts
import { createHash } from 'crypto';
import fs from 'fs';

export class Deduplicator {
  private hashes = new Set<string>();
  private filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as string[];
      for (const h of data) this.hashes.add(h);
    }
  }

  isNew(buffer: Buffer): boolean {
    const hash = createHash('sha256').update(buffer).digest('hex');
    if (this.hashes.has(hash)) return false;
    this.hashes.add(hash);
    return true;
  }

  save(): void {
    fs.writeFileSync(this.filePath, JSON.stringify([...this.hashes]));
  }

  get count(): number {
    return this.hashes.size;
  }
}
```

- [ ] **Step 3: Run test, commit**

```bash
npx vitest run tools/asset-collector/dedup.test.ts
git add tools/asset-collector/dedup*
git commit -m "feat(collector): add SHA-256 hash-based deduplicator with persistence"
```

---

### Task 2: Rewrite OGA Collector (Multi-Keyword + Pagination)

**Files:**
- Rewrite: `tools/asset-collector/sources/opengameart.ts`

The current OGA collector works but only uses 1 search term and 1 page. Rewrite to use all CATEGORY_SEARCH_TERMS (5 terms/category) and paginate up to 20 pages per term.

- [ ] **Step 1: Rewrite OGA collector**

```typescript
// tools/asset-collector/sources/opengameart.ts
import type { AssetSource } from './types.js';
import { CATEGORY_SEARCH_TERMS } from './types.js';

const BASE = 'https://opengameart.org';
const HEADERS = { 'User-Agent': 'UniPixel8-Collector/2.0 (research; open-source)' };
const DELAY_MS = 800; // Rate limiting between requests

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return await res.text();
  } catch { return null; }
}

function extractArtLinks(html: string): string[] {
  const links: string[] = [];
  const pattern = /href="(\/content\/[^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(html)) !== null) {
    const link = m[1]!;
    if (!links.includes(link) && !link.includes('/faq')) links.push(link);
  }
  return links;
}

function extractPngUrls(html: string): string[] {
  const urls: string[] = [];
  const pattern = /href="(https:\/\/opengameart\.org\/sites\/default\/files\/[^"]+\.png)"/gi;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(html)) !== null) {
    const url = m[1]!;
    if (!url.includes('license') && !url.includes('styles/') && !urls.includes(url)) {
      urls.push(url);
    }
  }
  return urls;
}

function isPermissiveLicense(html: string): boolean {
  return html.includes('CC0') || html.includes('Public Domain')
    || html.includes('CC-BY ') || html.includes('CC-BY-');
}

export const openGameArt: AssetSource = {
  name: 'opengameart',
  async *collect(category: string, limit: number) {
    const terms = CATEGORY_SEARCH_TERMS[category] ?? [category];
    let totalCount = 0;
    const visitedArtPages = new Set<string>();

    for (const term of terms) {
      if (totalCount >= limit) return;

      for (let page = 0; page < 20; page++) {
        if (totalCount >= limit) break;

        const searchUrl = `${BASE}/art-search-advanced?keys=${encodeURIComponent('pixel art ' + term)}&field_art_type_tid%5B%5D=9&sort_by=count&sort_order=DESC&page=${page}`;
        const searchHtml = await fetchText(searchUrl);
        if (!searchHtml) break;

        const artLinks = extractArtLinks(searchHtml);
        if (artLinks.length === 0) break;

        for (const artPath of artLinks) {
          if (totalCount >= limit) break;
          if (visitedArtPages.has(artPath)) continue;
          visitedArtPages.add(artPath);

          const artHtml = await fetchText(`${BASE}${artPath}`);
          if (!artHtml || !isPermissiveLicense(artHtml)) continue;

          const pngUrls = extractPngUrls(artHtml);
          for (const pngUrl of pngUrls) {
            if (totalCount >= limit) break;
            try {
              const imgRes = await fetch(pngUrl);
              if (!imgRes.ok) continue;
              const buffer = Buffer.from(await imgRes.arrayBuffer());
              if (buffer.length > 2 * 1024 * 1024 || buffer.length < 100) continue;
              yield { buffer, filename: pngUrl.split('/').pop() ?? `oga_${totalCount}.png` };
              totalCount++;
            } catch { /* skip */ }
          }

          await new Promise(r => setTimeout(r, DELAY_MS));
        }
      }
    }
  },
};
```

- [ ] **Step 2: Test manually**

```bash
pnpm collect-and-analyze --categories weapon --sources opengameart --limit 30 2>&1 | tail -5
```
Expected: "Rules saved: ... (30 samples)"

- [ ] **Step 3: Commit**

```bash
git add tools/asset-collector/sources/opengameart.ts
git commit -m "feat(collector): rewrite OGA collector with multi-keyword search and pagination"
```

---

### Task 3: Rewrite Kenney Collector (Dynamic ZIP URL Discovery)

**Files:**
- Rewrite: `tools/asset-collector/sources/kenney.ts`

Tested method: scrape asset page HTML for the ZIP URL pattern `https://kenney.nl/media/pages/assets/.../...zip`.

- [ ] **Step 1: Rewrite Kenney collector**

```typescript
// tools/asset-collector/sources/kenney.ts
import type { AssetSource } from './types.js';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Verified working Kenney pixel art asset page slugs (tested 2026-04-11)
const KENNEY_PIXEL_PACKS = [
  'tiny-dungeon', 'tiny-town', 'pixel-platformer', 'pixel-shmup',
  '1-bit-platformer-pack', 'monochrome-rpg',
];

const HEADERS = 'User-Agent: Mozilla/5.0';

async function getZipUrl(assetSlug: string): Promise<string | null> {
  try {
    const res = await fetch(`https://kenney.nl/assets/${assetSlug}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(/https:\/\/kenney\.nl\/media\/pages\/assets\/[^"]*\.zip/);
    return match ? match[0] : null;
  } catch { return null; }
}

function findPngs(dir: string): string[] {
  const results: string[] = [];
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...findPngs(full));
      else if (entry.name.endsWith('.png') && !entry.name.startsWith('.')) results.push(full);
    }
  } catch { /* skip */ }
  return results;
}

export const kenney: AssetSource = {
  name: 'kenney',
  async *collect(_category: string, limit: number) {
    let count = 0;

    for (const slug of KENNEY_PIXEL_PACKS) {
      if (count >= limit) return;

      const zipUrl = await getZipUrl(slug);
      if (!zipUrl) { console.warn(`  [Kenney] No ZIP for ${slug}`); continue; }

      const tmpDir = path.join('/tmp', `kenney-${Date.now()}-${slug}`);
      const zipPath = path.join(tmpDir, 'pack.zip');

      try {
        fs.mkdirSync(tmpDir, { recursive: true });
        execSync(`curl -sL "${zipUrl}" -o "${zipPath}"`, { timeout: 60000 });
        if (!fs.existsSync(zipPath) || fs.statSync(zipPath).size < 200) continue;

        execSync(`unzip -qo "${zipPath}" -d "${tmpDir}"`, { timeout: 30000 });
        const pngs = findPngs(tmpDir);

        for (const png of pngs) {
          if (count >= limit) break;
          const buffer = fs.readFileSync(png);
          if (buffer.length > 1024 * 1024 || buffer.length < 50) continue;
          yield { buffer, filename: path.basename(png) };
          count++;
        }
      } catch (e) {
        console.warn(`  [Kenney] ${slug}: ${(e as Error).message?.slice(0, 80)}`);
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    }
  },
};
```

- [ ] **Step 2: Test**

```bash
pnpm collect-and-analyze --categories weapon --sources kenney --limit 50 2>&1 | tail -5
```

- [ ] **Step 3: Commit**

```bash
git add tools/asset-collector/sources/kenney.ts
git commit -m "feat(collector): rewrite Kenney collector with dynamic ZIP URL discovery"
```

---

### Task 4: Add game-icons.net Collector (SVG→PNG)

**Files:**
- Create: `tools/asset-collector/sources/gameicons.ts`

Tested: GitHub ZIP has 4,229 SVGs. Sharp can rasterize SVG→32x32 PNG.

- [ ] **Step 1: Implement**

```typescript
// tools/asset-collector/sources/gameicons.ts
import type { AssetSource } from './types.js';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const GITHUB_ZIP = 'https://github.com/game-icons/icons/archive/refs/heads/master.zip';

// Category → icon path keywords mapping
const ICON_KEYWORDS: Record<string, string[]> = {
  weapon: ['sword', 'axe', 'dagger', 'bow', 'spear', 'mace', 'blade', 'hammer'],
  armor: ['shield', 'helmet', 'armor', 'chest', 'gauntlet', 'breastplate'],
  character: ['person', 'ninja', 'knight', 'wizard', 'archer', 'warrior'],
  creature: ['dragon', 'beast', 'wolf', 'spider', 'snake', 'demon', 'ghost'],
  item: ['potion', 'scroll', 'gem', 'ring', 'key', 'bottle', 'crystal'],
  nature: ['tree', 'leaf', 'flower', 'mushroom', 'plant', 'oak'],
  building: ['tower', 'castle', 'house', 'door', 'gate', 'wall', 'fortress'],
  equipment: ['ring', 'amulet', 'necklace', 'bracelet', 'pendant'],
  props: ['barrel', 'chest', 'crate', 'torch', 'candle', 'anvil', 'cauldron'],
  vfx: ['fire', 'lightning', 'explosion', 'magic', 'spark', 'flame'],
  terrain: ['mountain', 'hill', 'river', 'island', 'cliff'],
  ui: ['heart', 'star', 'arrow', 'cross', 'circle', 'square'],
};

function findSvgs(dir: string): string[] {
  const results: string[] = [];
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...findSvgs(full));
      else if (entry.name.endsWith('.svg')) results.push(full);
    }
  } catch { /* skip */ }
  return results;
}

let cachedSvgDir: string | null = null;

async function ensureDownloaded(): Promise<string> {
  if (cachedSvgDir && fs.existsSync(cachedSvgDir)) return cachedSvgDir;

  const tmpDir = path.join('/tmp', `gameicons-${Date.now()}`);
  fs.mkdirSync(tmpDir, { recursive: true });
  console.log('  [game-icons] Downloading SVG archive...');
  execSync(`curl -sL "${GITHUB_ZIP}" -o "${tmpDir}/icons.zip"`, { timeout: 120000 });
  execSync(`unzip -qo "${tmpDir}/icons.zip" -d "${tmpDir}"`, { timeout: 30000 });
  cachedSvgDir = tmpDir;
  return tmpDir;
}

export const gameIcons: AssetSource = {
  name: 'gameicons',
  async *collect(category: string, limit: number) {
    const sharp = (await import('sharp')).default;
    const tmpDir = await ensureDownloaded();
    const allSvgs = findSvgs(tmpDir);
    const keywords = ICON_KEYWORDS[category] ?? [category];

    let count = 0;
    for (const svgPath of allSvgs) {
      if (count >= limit) return;
      const name = path.basename(svgPath, '.svg').toLowerCase();
      const dirName = path.basename(path.dirname(svgPath)).toLowerCase();

      // Filter by category keywords
      if (!keywords.some(kw => name.includes(kw) || dirName.includes(kw))) continue;

      try {
        const svgBuf = fs.readFileSync(svgPath);
        const pngBuf = await sharp(svgBuf)
          .resize(32, 32)
          .flatten({ background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toBuffer();

        yield { buffer: pngBuf, filename: `${name}.png` };
        count++;
      } catch { /* skip failed SVG conversions */ }
    }
  },
};

/** Clean up temp directory (call after all categories processed) */
export function cleanupGameIcons(): void {
  if (cachedSvgDir) {
    fs.rmSync(cachedSvgDir, { recursive: true, force: true });
    cachedSvgDir = null;
  }
}
```

- [ ] **Step 2: Test**

```bash
pnpm collect-and-analyze --categories weapon --sources gameicons --limit 20 2>&1 | tail -5
```

- [ ] **Step 3: Commit**

```bash
git add tools/asset-collector/sources/gameicons.ts
git commit -m "feat(collector): add game-icons.net SVG→PNG collector (4229 icons)"
```

---

### Task 5: Upgrade Pipeline (Dedup + All Sources + Progress)

**Files:**
- Rewrite: `tools/asset-collector/pipeline.ts`
- Modify: `tools/asset-collector/sources/types.ts` (add search terms)

- [ ] **Step 1: Update sources/types.ts — expand search terms**

```typescript
// tools/asset-collector/sources/types.ts
export interface AssetSource {
  name: string;
  collect(category: string, limit: number): AsyncGenerator<{ buffer: Buffer; filename: string }>;
}

export const CATEGORY_SEARCH_TERMS: Record<string, string[]> = {
  weapon: ['sword', 'axe', 'weapon', 'blade', 'dagger', 'spear', 'bow', 'mace', 'knife', 'halberd'],
  character: ['character', 'hero', 'sprite', 'rpg character', 'player', 'warrior', 'mage', 'rogue', 'knight', 'npc'],
  creature: ['monster', 'creature', 'enemy', 'beast', 'dragon', 'slime', 'goblin', 'skeleton', 'zombie', 'demon'],
  building: ['building', 'house', 'castle', 'tower', 'structure', 'church', 'shop', 'inn', 'fortress', 'ruins'],
  terrain: ['tileset', 'terrain', 'ground', 'grass', 'tile', 'dirt', 'water', 'sand', 'stone', 'lava'],
  nature: ['tree', 'plant', 'flower', 'forest', 'bush', 'mushroom', 'vine', 'rock', 'crystal', 'cave'],
  armor: ['armor', 'shield', 'helmet', 'chestplate', 'gauntlet', 'boots', 'plate', 'chainmail', 'leather armor', 'guard'],
  item: ['potion', 'item', 'treasure', 'gem', 'scroll', 'key', 'coin', 'flask', 'book', 'orb'],
  vfx: ['effect', 'particle', 'explosion', 'fire effect', 'magic effect', 'lightning', 'heal', 'smoke', 'aura', 'spell'],
  ui: ['ui', 'button', 'frame', 'icon', 'hud', 'health bar', 'mana bar', 'inventory', 'cursor', 'border'],
  equipment: ['ring', 'amulet', 'accessory', 'jewelry', 'necklace', 'bracelet', 'pendant', 'talisman', 'charm', 'brooch'],
  props: ['barrel', 'crate', 'chest', 'torch', 'furniture', 'table', 'chair', 'pot', 'lamp', 'sign'],
};

export const ALL_CATEGORIES = Object.keys(CATEGORY_SEARCH_TERMS);
```

- [ ] **Step 2: Rewrite pipeline.ts**

```typescript
// tools/asset-collector/pipeline.ts
import fs from 'fs';
import path from 'path';
import { parseSprite, parseSpritesheet } from './sprite-parser.js';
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

async function collectAndAnalyze(categories: string[], sourceNames: string[], limitPerSource: number) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(HASH_DIR, { recursive: true });

  const activeSources = ALL_SOURCES.filter(s => sourceNames.includes(s.name));
  const startTime = Date.now();

  console.log(`\n🎨 UniPixel-8 Asset Reference Pipeline`);
  console.log(`   Sources: ${activeSources.map(s => s.name).join(', ')}`);
  console.log(`   Categories: ${categories.join(', ')}`);
  console.log(`   Limit per source/category: ${limitPerSource}`);
  console.log(`   Max potential: ${limitPerSource * activeSources.length} per category\n`);

  for (const category of categories) {
    const categoryStart = Date.now();
    console.log(`\n━━━ ${category.toUpperCase()} ━━━`);

    const dedup = new Deduplicator(path.join(HASH_DIR, `${category}.json`));
    const analyses: SpriteAnalysis[] = [];

    // Load existing analyses if incremental
    const existingPath = path.join(OUTPUT_DIR, `${category}.json`);
    let existingCount = 0;
    if (fs.existsSync(existingPath)) {
      const existing = JSON.parse(fs.readFileSync(existingPath, 'utf-8'));
      existingCount = existing.sampleCount ?? 0;
    }

    for (const source of activeSources) {
      const sourceStart = Date.now();
      let sourceCount = 0;
      let skipCount = 0;

      process.stdout.write(`  [${source.name}] `);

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
            if (sourceCount % 10 === 0) process.stdout.write('█');
            else process.stdout.write('▪');
          } catch { /* skip unparseable */ }
        }
      } catch (e) {
        process.stdout.write(` ERR:${(e as Error).message?.slice(0, 40)}`);
      }

      const elapsed = ((Date.now() - sourceStart) / 1000).toFixed(1);
      console.log(` → ${sourceCount} new, ${skipCount} dupes (${elapsed}s)`);
    }

    dedup.save();

    if (analyses.length === 0 && existingCount === 0) {
      console.log(`  ⚠ No samples, skipping.`);
      continue;
    }

    const rules = aggregate(category, analyses);
    // Merge with existing count for reporting
    rules.sampleCount += existingCount;
    fs.writeFileSync(existingPath, JSON.stringify(rules, null, 2));

    const elapsed = ((Date.now() - categoryStart) / 1000).toFixed(1);
    console.log(`  ✅ ${rules.sampleCount} total samples (${analyses.length} new) → ${existingPath} (${elapsed}s)`);
  }

  cleanupGameIcons();

  const totalElapsed = ((Date.now() - startTime) / 1000).toFixed(0);
  console.log(`\n🏁 Done in ${totalElapsed}s.`);
  console.log(`   Rules: ${fs.readdirSync(OUTPUT_DIR).filter(f => f.endsWith('.json')).length} categories`);

  // Print summary table
  console.log('\n   Category       | Samples');
  console.log('   ────────────────┼────────');
  for (const cat of categories) {
    const rulePath = path.join(OUTPUT_DIR, `${cat}.json`);
    if (fs.existsSync(rulePath)) {
      const r = JSON.parse(fs.readFileSync(rulePath, 'utf-8'));
      console.log(`   ${cat.padEnd(16)} | ${r.sampleCount}`);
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

collectAndAnalyze(categories, sources, limitPerSource).catch(console.error);
```

- [ ] **Step 3: Update root package.json script**

The script already exists. No change needed.

- [ ] **Step 4: Test with small run**

```bash
pnpm collect-and-analyze --categories weapon,character --sources opengameart,kenney,gameicons --limit 30
```

Expected: Both categories collect from all 3 sources with dedup and progress display.

- [ ] **Step 5: Commit**

```bash
git add tools/asset-collector/pipeline.ts tools/asset-collector/sources/types.ts
git commit -m "feat(collector): upgrade pipeline with dedup, 3 sources, progress display"
```

---

### Task 6: Full-Scale Collection Run + Verification

This is the execution task. Run the pipeline for all 12 categories with high limits.

- [ ] **Step 1: Run full collection**

```bash
pnpm collect-and-analyze --categories weapon,character,creature,building,terrain,nature,armor,item,vfx,ui,equipment,props --sources opengameart,kenney,gameicons --limit 2000
```

This will take significant time (potentially 30-60 minutes due to rate limiting). Run in background if needed.

- [ ] **Step 2: Verify results**

```bash
# Check all rule files exist and have reasonable sample counts
for f in data/reference-rules/*.json; do
  cat "$f" | python3 -c "import sys,json; d=json.load(sys.stdin); print(f'{d[\"category\"]:16s} {d[\"sampleCount\"]:5d} samples')"
done
```

Expected: Each category has 100+ samples (2000 is the target but depends on source availability).

- [ ] **Step 3: Re-run to test deduplication**

```bash
pnpm collect-and-analyze --categories weapon --sources opengameart --limit 100
```

Expected: Most sprites show as "dupes", new count should be near 0.

- [ ] **Step 4: Verify rule quality**

```bash
# Spot-check weapon rules
python3 -c "
import json
d = json.load(open('data/reference-rules/weapon.json'))
print(f'Samples: {d[\"sampleCount\"]}')
print(f'Aspect ratio: {d[\"silhouette\"][\"aspectRatio\"][\"mean\"]:.2f} ± {d[\"silhouette\"][\"aspectRatio\"][\"std\"]:.2f}')
print(f'Fill ratio: {d[\"silhouette\"][\"fillRatio\"][\"mean\"]:.2f}')
print(f'Dominant hues: {d[\"color\"][\"dominantHues\"]}')
print(f'Parts: {list(d[\"structure\"][\"parts\"].keys())}')
"
```

- [ ] **Step 5: Commit rules and hashes**

```bash
git add data/reference-rules/
git commit -m "data: generate reference rules from large-scale collection across 12 categories"
```
