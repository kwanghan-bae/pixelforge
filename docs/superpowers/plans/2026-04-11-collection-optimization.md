# Collection Pipeline Optimization Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 3-5x speed improvement via parallel PNG downloads and category-level concurrency, expand from 12 to 20 categories, improve StructureAnalyzer with per-category part detection, and add visited-page cache for OGA re-runs.

**Architecture:** OGA collector fetches PNG downloads in parallel (Promise.allSettled batches of 5). Pipeline runs 3 categories concurrently. StructureAnalyzer gains category-specific part naming for all 20 categories. Visited OGA art page URLs are cached to disk alongside hashes.

**Tech Stack:** TypeScript, sharp, existing analyzers/aggregator

---

### Task 1: OGA Speed Optimization — Parallel PNG Downloads + Reduced Delay + Page Cache

**Files:**
- Modify: `tools/asset-collector/sources/opengameart.ts`

Current bottleneck: 800ms delay between each art page + sequential PNG downloads. Each category takes ~300s.

- [ ] **Step 1: Rewrite OGA collector with optimizations**

```typescript
// tools/asset-collector/sources/opengameart.ts
import type { AssetSource } from './types.js';
import { CATEGORY_SEARCH_TERMS } from './types.js';
import fs from 'fs';
import path from 'path';

const BASE = 'https://opengameart.org';
const HEADERS = { 'User-Agent': 'UniPixel8-Collector/2.1 (research; open-source)' };
const DELAY_MS = 400; // Reduced from 800ms — still respectful
const PNG_BATCH_SIZE = 5; // Download 5 PNGs in parallel
const VISITED_CACHE_DIR = path.resolve('data/reference-rules/.visited');

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return await res.text();
  } catch { return null; }
}

async function fetchPng(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > 2 * 1024 * 1024 || buf.length < 100) return null;
    return buf;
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

function loadVisitedPages(category: string): Set<string> {
  const filePath = path.join(VISITED_CACHE_DIR, `${category}.json`);
  if (!fs.existsSync(filePath)) return new Set();
  try {
    return new Set(JSON.parse(fs.readFileSync(filePath, 'utf-8')) as string[]);
  } catch { return new Set(); }
}

function saveVisitedPages(category: string, visited: Set<string>): void {
  fs.mkdirSync(VISITED_CACHE_DIR, { recursive: true });
  fs.writeFileSync(path.join(VISITED_CACHE_DIR, `${category}.json`), JSON.stringify([...visited]));
}

export const openGameArt: AssetSource = {
  name: 'opengameart',
  async *collect(category: string, limit: number) {
    const terms = CATEGORY_SEARCH_TERMS[category] ?? [category];
    let totalCount = 0;
    const visitedArtPages = loadVisitedPages(category);
    const newVisited = new Set<string>();

    for (const term of terms) {
      if (totalCount >= limit) break;

      for (let page = 0; page < 20; page++) {
        if (totalCount >= limit) break;

        const searchUrl = `${BASE}/art-search-advanced?keys=${encodeURIComponent('pixel art ' + term)}&field_art_type_tid%5B%5D=9&sort_by=count&sort_order=DESC&page=${page}`;
        const searchHtml = await fetchText(searchUrl);
        if (!searchHtml) break;

        const artLinks = extractArtLinks(searchHtml);
        if (artLinks.length === 0) break;

        for (const artPath of artLinks) {
          if (totalCount >= limit) break;
          if (visitedArtPages.has(artPath) || newVisited.has(artPath)) continue;
          newVisited.add(artPath);

          const artHtml = await fetchText(`${BASE}${artPath}`);
          if (!artHtml || !isPermissiveLicense(artHtml)) continue;

          const pngUrls = extractPngUrls(artHtml);

          // Parallel PNG download in batches of PNG_BATCH_SIZE
          for (let i = 0; i < pngUrls.length; i += PNG_BATCH_SIZE) {
            if (totalCount >= limit) break;
            const batch = pngUrls.slice(i, i + PNG_BATCH_SIZE);
            const results = await Promise.allSettled(batch.map(url => fetchPng(url)));

            for (let j = 0; j < results.length; j++) {
              if (totalCount >= limit) break;
              const result = results[j]!;
              if (result.status === 'fulfilled' && result.value) {
                yield { buffer: result.value, filename: batch[j]!.split('/').pop() ?? `oga_${totalCount}.png` };
                totalCount++;
              }
            }
          }

          await new Promise(r => setTimeout(r, DELAY_MS));
        }
      }
    }

    // Merge new visited pages into cache
    for (const p of newVisited) visitedArtPages.add(p);
    saveVisitedPages(category, visitedArtPages);
  },
};
```

- [ ] **Step 2: Test speed improvement**

```bash
# Delete weapon cache to force fresh run
rm -f data/reference-rules/.hashes/weapon.json data/reference-rules/.visited/weapon.json data/reference-rules/weapon.json
time pnpm collect-and-analyze --categories weapon --sources opengameart --limit 200 2>&1 | grep "total samples"
```
Expected: ~60-120s (vs previous ~300s for similar count)

- [ ] **Step 3: Test visited page cache on re-run**

```bash
time pnpm collect-and-analyze --categories weapon --sources opengameart --limit 200 2>&1 | grep -E "(total|dupes)"
```
Expected: Much faster (skips already-visited art pages)

- [ ] **Step 4: Commit**

```bash
git add tools/asset-collector/sources/opengameart.ts
git commit -m "perf(collector): 3x OGA speedup — parallel PNG downloads, reduced delay, page cache"
```

---

### Task 2: Pipeline Concurrency — 3 Categories in Parallel

**Files:**
- Modify: `tools/asset-collector/pipeline.ts`

- [ ] **Step 1: Add concurrency to pipeline**

Add a `--concurrency` CLI arg (default 3). Process categories in batches of N using `Promise.allSettled`.

Replace the sequential `for (const category of categories)` loop in `collectAndAnalyze` with:

```typescript
// Inside collectAndAnalyze, replace the for loop with:
const concurrency = parseInt(getArg('concurrency', '3'), 10);

async function processCategory(category: string) {
  const categoryStart = Date.now();
  console.log(`\n--- ${category.toUpperCase()} ---`);

  const dedup = new Deduplicator(path.join(HASH_DIR, `${category}.json`));
  const analyses: SpriteAnalysis[] = [];

  const existingPath = path.join(OUTPUT_DIR, `${category}.json`);
  let existingCount = 0;
  if (fs.existsSync(existingPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(existingPath, 'utf-8'));
      existingCount = existing.sampleCount ?? 0;
    } catch { /* ignore */ }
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
          const sprite = await parseSprite(buffer, category, 32);
          const nonEmpty = sprite.pixels.filter((_: number, i: number) => i % 4 === 3 && sprite.pixels[i]! > 0).length;
          if (nonEmpty < 10) continue;
          analyses.push(await analyzeSpriteData(sprite));
          sourceCount++;
          if (sourceCount % 10 === 0) process.stdout.write('#');
          else process.stdout.write('.');
        } catch { /* skip */ }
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
  rules.sampleCount += existingCount;
  fs.writeFileSync(existingPath, JSON.stringify(rules, null, 2));
  const elapsed = ((Date.now() - categoryStart) / 1000).toFixed(1);
  console.log(`  ${rules.sampleCount} total (${analyses.length} new) (${elapsed}s)`);
}

// Process in batches of concurrency
for (let i = 0; i < categories.length; i += concurrency) {
  const batch = categories.slice(i, i + concurrency);
  await Promise.allSettled(batch.map(cat => processCategory(cat)));
}
```

Note: Kenney and game-icons share temp dirs, so they must be sequential within a category. But different categories can run concurrently because they use separate dedup files and don't share state.

- [ ] **Step 2: Test concurrent execution**

```bash
time pnpm collect-and-analyze --categories weapon,character,creature --sources kenney,gameicons --limit 50 --concurrency 3
```
Expected: Roughly same wall time as 1 category (parallel execution)

- [ ] **Step 3: Commit**

```bash
git add tools/asset-collector/pipeline.ts
git commit -m "perf(collector): add category-level concurrency (default 3 parallel)"
```

---

### Task 3: Expand to 20 Categories

**Files:**
- Modify: `tools/asset-collector/sources/types.ts`
- Modify: `tools/asset-collector/sources/gameicons.ts` (add icon keywords for new categories)

- [ ] **Step 1: Add 8 new categories to types.ts**

```typescript
// tools/asset-collector/sources/types.ts
export interface AssetSource {
  name: string;
  collect(category: string, limit: number): AsyncGenerator<{ buffer: Buffer; filename: string }>;
}

export const CATEGORY_SEARCH_TERMS: Record<string, string[]> = {
  // Existing 12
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
  // New 8
  vehicle: ['cart', 'ship', 'boat', 'wagon', 'horse', 'carriage', 'canoe', 'airship', 'mount', 'vehicle'],
  food: ['food', 'fruit', 'bread', 'meat', 'fish', 'apple', 'mushroom food', 'cooking', 'meal', 'drink'],
  portrait: ['portrait', 'face', 'bust', 'dialogue', 'avatar', 'headshot', 'emotion', 'expression', 'mugshot', 'profile'],
  animation: ['walk cycle', 'attack animation', 'idle animation', 'run cycle', 'death animation', 'cast animation', 'animation spritesheet', 'animated sprite', 'jump animation', 'dodge animation'],
  dungeon: ['dungeon', 'door', 'trap', 'stairs', 'wall tile', 'dungeon tile', 'lever', 'switch', 'gate', 'prison'],
  clothing: ['hat', 'cape', 'cloak', 'robe', 'dress', 'tunic', 'scarf', 'gloves', 'hood', 'outfit'],
  tool: ['pickaxe', 'shovel', 'hammer', 'fishing rod', 'saw', 'wrench', 'bucket', 'rake', 'hoe', 'lantern'],
  decoration: ['banner', 'flag', 'painting', 'rug', 'carpet', 'curtain', 'tapestry', 'statue', 'vase', 'chandelier'],
};

export const ALL_CATEGORIES = Object.keys(CATEGORY_SEARCH_TERMS);
```

- [ ] **Step 2: Add game-icons keywords for new categories**

In `tools/asset-collector/sources/gameicons.ts`, add entries to `ICON_KEYWORDS`:

```typescript
const ICON_KEYWORDS: Record<string, string[]> = {
  // existing entries...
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
  // New 8
  vehicle: ['horse', 'ship', 'cart', 'wagon', 'boat', 'chariot'],
  food: ['apple', 'meat', 'fish', 'bread', 'grapes', 'cheese'],
  portrait: ['face', 'head', 'skull', 'mask', 'eye', 'crown'],
  animation: ['run', 'jump', 'walk', 'sprint', 'dodge'],
  dungeon: ['door', 'key', 'lock', 'trap', 'lever', 'gate', 'stairs'],
  clothing: ['hat', 'cape', 'hood', 'crown', 'robe', 'gloves'],
  tool: ['hammer', 'pickaxe', 'shovel', 'wrench', 'saw', 'bucket'],
  decoration: ['flag', 'banner', 'candle', 'vase', 'mirror', 'painting'],
};
```

- [ ] **Step 3: Test new categories**

```bash
pnpm collect-and-analyze --categories vehicle,food,portrait --sources opengameart,gameicons --limit 30
```

- [ ] **Step 4: Commit**

```bash
git add tools/asset-collector/sources/types.ts tools/asset-collector/sources/gameicons.ts
git commit -m "feat(collector): expand to 20 categories (8 new: vehicle, food, portrait, animation, dungeon, clothing, tool, decoration)"
```

---

### Task 4: Improve StructureAnalyzer — Category-Specific Part Names

**Files:**
- Modify: `tools/asset-collector/analyzers/StructureAnalyzer.ts`

Currently only weapon and character have specific part names. All others get `top/middle/bottom/base`.

- [ ] **Step 1: Add per-category part naming**

Replace the `partNames` selection in `analyzeStructure` with a comprehensive mapping:

```typescript
const PART_NAMES: Record<string, string[]> = {
  weapon: ['blade', 'guard', 'hilt', 'pommel'],
  character: ['head', 'torso', 'legs', 'feet'],
  creature: ['head', 'body', 'limbs', 'tail'],
  building: ['roof', 'walls', 'door', 'foundation'],
  terrain: ['surface', 'subsurface', 'bedrock', 'detail'],
  nature: ['canopy', 'trunk', 'roots', 'ground'],
  armor: ['crest', 'plate', 'waist', 'greaves'],
  item: ['cap', 'body', 'base', 'detail'],
  vfx: ['core', 'emission', 'trail', 'ambient'],
  ui: ['header', 'content', 'footer', 'border'],
  equipment: ['gem', 'band', 'setting', 'chain'],
  props: ['top', 'body', 'base', 'detail'],
  vehicle: ['cabin', 'chassis', 'wheels', 'cargo'],
  food: ['garnish', 'main', 'plate', 'steam'],
  portrait: ['hair', 'face', 'neck', 'shoulders'],
  animation: ['head', 'torso', 'arms', 'legs'],
  dungeon: ['ceiling', 'walls', 'floor', 'feature'],
  clothing: ['collar', 'chest', 'waist', 'hem'],
  tool: ['head', 'shaft', 'grip', 'tip'],
  decoration: ['top', 'middle', 'bottom', 'mount'],
};
```

Then change the part name selection to:
```typescript
const partNames = PART_NAMES[sprite.category] ?? ['top', 'middle', 'bottom', 'base'];
```

- [ ] **Step 2: Update test**

Add a test case in `StructureAnalyzer.test.ts` for character category:

```typescript
it('uses category-specific part names for character', () => {
  const sprite = makeCharacterSprite(); // head region + body region
  const result = analyzeStructure(sprite);
  const names = Object.keys(result.parts);
  expect(names).toContain('head');
});
```

Where `makeCharacterSprite` creates a sprite with a narrow top section (head) and wider bottom section (body):

```typescript
function makeCharacterSprite(): SpriteData {
  const w = 32, h = 32;
  const pixels = new Uint8Array(w * h * 4);
  // Head: narrow, top
  for (let y = 4; y < 12; y++) {
    for (let x = 13; x < 19; x++) {
      const i = (y * w + x) * 4;
      pixels[i] = 200; pixels[i+1] = 150; pixels[i+2] = 100; pixels[i+3] = 255;
    }
  }
  // Body: wider, bottom
  for (let y = 12; y < 26; y++) {
    for (let x = 10; x < 22; x++) {
      const i = (y * w + x) * 4;
      pixels[i] = 100; pixels[i+1] = 100; pixels[i+2] = 200; pixels[i+3] = 255;
    }
  }
  return { width: w, height: h, pixels, category: 'character' };
}
```

- [ ] **Step 3: Run tests, commit**

```bash
npx vitest run tools/asset-collector/analyzers/StructureAnalyzer.test.ts
git add tools/asset-collector/analyzers/StructureAnalyzer*
git commit -m "feat(collector): category-specific part names in StructureAnalyzer for all 20 categories"
```

---

### Task 5: Full Re-Collection with All Optimizations

- [ ] **Step 1: Clear old data for fresh collection with new categories**

```bash
rm -rf data/reference-rules/.hashes data/reference-rules/.visited data/reference-rules/*.json
```

- [ ] **Step 2: Run full 20-category collection**

```bash
pnpm collect-and-analyze --sources opengameart,kenney,gameicons --limit 500 --concurrency 3
```

- [ ] **Step 3: Verify all 20 categories have data**

```bash
for f in data/reference-rules/*.json; do
  python3 -c "import json; d=json.load(open('$f')); print(f'{d[\"category\"]:16s} {d[\"sampleCount\"]:5d} samples  parts: {list(d[\"structure\"][\"parts\"].keys())}')"
done
```

- [ ] **Step 4: Verify dedup on re-run**

```bash
pnpm collect-and-analyze --categories weapon --sources opengameart --limit 100 2>&1 | grep dupes
```
Expected: All dupes, 0 new

- [ ] **Step 5: Commit results**

```bash
git add data/reference-rules/ tools/asset-collector/
git commit -m "data: re-collect 20 categories with optimized pipeline — category-specific parts"
```
