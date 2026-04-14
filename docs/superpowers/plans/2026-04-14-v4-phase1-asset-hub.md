# PixelForge v4 Phase 1 — Asset Hub MVP

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pivot from procedural generator to free asset hub: new PNG collector with auto-classification, rewritten gallery serving original images via `<img>` tags, progressive background loading, and cleanup of all generator code.

**Architecture:** Single `png-collector.ts` downloads CC0/CC-BY sprites from 3 sources, auto-splits spritesheets, classifies by rules, saves PNGs to `packages/web/static/assets/{type}/` with `index.json` per category. Web app is pure static: `<img>` tags + CSS, lazy load via Intersection Observer, background index loading via Web Worker. No server, no Canvas rendering, no generator engine.

**Tech Stack:** SvelteKit 5, sharp, existing OGA/Kenney/game-icons collectors

---

### Task 1: Clean Up — Remove Generator/Engine Code

Remove all generator infrastructure. Keep only web shell + collectors.

**Files to delete:**
- `packages/core/` (entire directory)
- `packages/generators/` (entire directory)
- `packages/cli/` (entire directory)
- `packages/rust-core/` (entire directory)
- `data/templates/` (entire directory)
- `data/reference-rules/` (entire directory)
- `data/catalog/` (entire directory)
- `packages/web/static/template-manifest.json`
- `packages/web/static/catalog/`
- `packages/web/src/lib/engine/BrowserRenderContext.ts`
- `packages/web/src/lib/stores/generator.svelte.ts`
- `packages/web/src/lib/stores/canvas.svelte.ts`
- `packages/web/src/lib/stores/studio.svelte.ts`
- `packages/web/src/lib/components/Studio/` (entire directory)
- `tests/` (entire directory — old integration tests reference removed packages)
- `vitest.config.ts` (root — integration tests removed)
- `tools/asset-collector/analyzers/` (statistical analysis, not needed)
- `tools/asset-collector/aggregator.ts`
- `tools/asset-collector/aggregator.test.ts`
- `tools/asset-collector/template-collector.ts`
- `tools/asset-collector/catalog-collector.ts`
- `tools/asset-collector/build-template-manifest.ts`
- `tools/asset-collector/pipeline.ts` (old reference-rules pipeline)

**Files to keep:**
- `packages/web/` (SvelteKit shell — will rewrite components)
- `packages/web/src/app.css` (glassmorphism design system)
- `tools/asset-collector/sources/` (OGA, Kenney, game-icons, types, robots)
- `tools/asset-collector/dedup.ts` + test
- `tools/asset-collector/sprite-parser.ts` + test

- [ ] **Step 1: Delete all generator/engine packages**

```bash
rm -rf packages/core packages/generators packages/cli packages/rust-core
rm -rf data/templates data/reference-rules data/catalog
rm -rf tests
rm -f vitest.config.ts
rm -f packages/web/static/template-manifest.json
rm -rf packages/web/static/catalog
rm -f packages/web/src/lib/engine/BrowserRenderContext.ts
rm -f packages/web/src/lib/stores/generator.svelte.ts
rm -f packages/web/src/lib/stores/canvas.svelte.ts
rm -f packages/web/src/lib/stores/studio.svelte.ts
rm -rf packages/web/src/lib/components/Studio
rm -f tools/asset-collector/analyzers/*.ts
rm -f tools/asset-collector/aggregator* tools/asset-collector/template-collector.ts
rm -f tools/asset-collector/catalog-collector.ts tools/asset-collector/build-template-manifest.ts
rm -f tools/asset-collector/pipeline.ts
```

- [ ] **Step 2: Update root package.json — remove workspace refs to deleted packages**

Remove from root package.json scripts: anything referencing `@pixelforge/core`, `@pixelforge/generators`, `collect-and-analyze`, `collect-templates`, `catalog-collect`, `build-manifest`, `test:integration`, `test:all`, `test:coverage`.

Keep: `dev`, `build`, `preview`, `lint`, `format`, `clean`.

Add: `"collect-assets": "tsx tools/asset-collector/png-collector.ts"` (created in Task 2).

Remove from dependencies: `@msgpack/msgpack`, `pngjs`.

- [ ] **Step 3: Update pnpm-workspace.yaml — only web package**

```yaml
packages:
  - 'packages/web'
```

- [ ] **Step 4: pnpm install (rebuild lockfile without deleted packages)**

```bash
pnpm install
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: remove generator/engine/Rust code — pivot to asset hub"
```

---

### Task 2: PNG Collector with Auto-Classification

**Files:**
- Create: `tools/asset-collector/classifier.ts`
- Create: `tools/asset-collector/png-collector.ts`

- [ ] **Step 1: Create classifier**

```typescript
// tools/asset-collector/classifier.ts

export type AssetType = 'characters' | 'tilesets' | 'objects' | 'ui' | 'icons' | 'backgrounds' | 'effects' | 'fonts';

export interface Classification {
  type: AssetType;
  tags: string[];
}

const FILENAME_RULES: Array<{ pattern: RegExp; type: AssetType; tags: string[] }> = [
  // Characters
  { pattern: /walk|idle|run|attack|death|hero|player|npc|enemy|char/i, type: 'characters', tags: ['character'] },
  // Tilesets
  { pattern: /tile|tileset|tilemap|ground|wall|platform|floor|dungeon/i, type: 'tilesets', tags: ['tileset'] },
  // UI
  { pattern: /btn|button|frame|panel|menu|hud|bar|slot|gui|ui/i, type: 'ui', tags: ['ui'] },
  // Icons
  { pattern: /icon|skill|ability|buff|status/i, type: 'icons', tags: ['icon'] },
  // Backgrounds
  { pattern: /bg|background|sky|parallax|backdrop/i, type: 'backgrounds', tags: ['background'] },
  // Effects
  { pattern: /fx|effect|particle|explo|fire|smoke|spark|magic|lightning/i, type: 'effects', tags: ['effect'] },
  // Fonts
  { pattern: /font|typeface|glyph|letter/i, type: 'fonts', tags: ['font'] },
  // Objects (weapons, items, props — catch-all for content)
  { pattern: /sword|axe|bow|weapon|shield|armor|helmet/i, type: 'objects', tags: ['weapon'] },
  { pattern: /potion|scroll|gem|key|coin|treasure|item/i, type: 'objects', tags: ['item'] },
  { pattern: /barrel|crate|chest|torch|door|sign|furniture|prop/i, type: 'objects', tags: ['prop'] },
  { pattern: /tree|flower|rock|bush|plant|mushroom/i, type: 'objects', tags: ['nature'] },
  { pattern: /house|castle|tower|building|shop|temple/i, type: 'objects', tags: ['building'] },
  { pattern: /monster|beast|dragon|slime|skeleton|zombie|creature/i, type: 'characters', tags: ['creature', 'enemy'] },
];

const STYLE_TAGS: Array<{ pattern: RegExp; tag: string }> = [
  { pattern: /pixel|8.?bit|16.?bit|retro/i, tag: 'pixel-art' },
  { pattern: /1.?bit|monochrome/i, tag: '1-bit' },
  { pattern: /vector|svg/i, tag: 'vector' },
  { pattern: /hand.?drawn|sketch|paint/i, tag: 'hand-drawn' },
];

const PERSPECTIVE_TAGS: Array<{ pattern: RegExp; tag: string }> = [
  { pattern: /top.?down|overhead|topdown/i, tag: 'top-down' },
  { pattern: /side|platform|sidescroll/i, tag: 'side-scroll' },
  { pattern: /iso|isometric/i, tag: 'isometric' },
];

const GENRE_TAGS: Array<{ pattern: RegExp; tag: string }> = [
  { pattern: /rpg|fantasy|medieval|knight|mage/i, tag: 'rpg' },
  { pattern: /sci.?fi|space|robot|cyber/i, tag: 'sci-fi' },
  { pattern: /horror|dark|undead|ghost/i, tag: 'horror' },
  { pattern: /platformer|jump|run/i, tag: 'platformer' },
  { pattern: /roguelike|dungeon|rogue/i, tag: 'roguelike' },
];

export function classify(filename: string, folderHints: string[], sourceCategory: string, w: number, h: number): Classification {
  const searchText = [filename, ...folderHints, sourceCategory].join(' ').toLowerCase();
  const tags: string[] = [];
  let type: AssetType = 'objects'; // default

  // 1. Filename + folder rule matching
  for (const rule of FILENAME_RULES) {
    if (rule.pattern.test(searchText)) {
      type = rule.type;
      tags.push(...rule.tags);
      break;
    }
  }

  // 2. Style tags
  for (const s of STYLE_TAGS) {
    if (s.pattern.test(searchText)) tags.push(s.tag);
  }

  // 3. Perspective tags
  for (const p of PERSPECTIVE_TAGS) {
    if (p.pattern.test(searchText)) tags.push(p.tag);
  }

  // 4. Genre tags
  for (const g of GENRE_TAGS) {
    if (g.pattern.test(searchText)) tags.push(g.tag);
  }

  // 5. Size tags
  if (w <= 16 && h <= 16) tags.push('16px');
  else if (w <= 32 && h <= 32) tags.push('32px');
  else if (w <= 64 && h <= 64) tags.push('64px');
  else tags.push('128px+');

  // Deduplicate tags
  return { type, tags: [...new Set(tags)] };
}
```

- [ ] **Step 2: Create png-collector.ts**

```typescript
// tools/asset-collector/png-collector.ts
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { openGameArt } from './sources/opengameart.js';
import { kenney } from './sources/kenney.js';
import { gameIcons } from './sources/gameicons.js';
import { Deduplicator } from './dedup.js';
import { classify, type AssetType } from './classifier.js';
import { ALL_CATEGORIES, type AssetSource } from './sources/types.js';

const SOURCES: AssetSource[] = [openGameArt, kenney, gameIcons];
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
      } catch { /* source error */ }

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
```

- [ ] **Step 3: Add script to root package.json**

```json
"collect-assets": "tsx tools/asset-collector/png-collector.ts"
```

- [ ] **Step 4: Test with small run**

```bash
mkdir -p packages/web/static/assets
pnpm collect-assets --search weapon,character --sources kenney,gameicons --limit 20
ls packages/web/static/assets/*/
cat packages/web/static/assets/objects/index.json | head -5
```

- [ ] **Step 5: Commit**

```bash
git add tools/asset-collector/classifier.ts tools/asset-collector/png-collector.ts package.json
git commit -m "feat(collector): add PNG collector with auto-classification for asset hub"
```

---

### Task 3: Rewrite Web Stores — Asset Hub Mode

**Files:**
- Create: `packages/web/src/lib/stores/assets.svelte.ts` (replaces generator + explore + studio)
- Delete: `packages/web/src/lib/stores/explore.svelte.ts`
- Keep: `packages/web/src/lib/stores/command.svelte.ts`

- [ ] **Step 1: Create asset hub store**

```typescript
// packages/web/src/lib/stores/assets.svelte.ts

export type AssetType = 'characters' | 'tilesets' | 'objects' | 'ui' | 'icons' | 'backgrounds' | 'effects' | 'fonts';

export const ASSET_TYPES: AssetType[] = ['characters', 'tilesets', 'objects', 'ui', 'icons', 'backgrounds', 'effects', 'fonts'];

export interface AssetEntry {
  id: string;
  file: string;
  license: string;
  author: string;
  source: string;
  sourceUrl: string;
  tags: string[];
  w: number;
  h: number;
  type: AssetType; // added at load time
}

export class AssetStore {
  // All loaded assets by type
  private allAssets = $state<Record<string, AssetEntry[]>>({});

  // UI state
  activeType = $state<AssetType>('characters');
  activeTags = $state<string[]>([]);
  searchQuery = $state('');
  visibleCount = $state(40); // how many to show
  loading = $state(false);
  ready = $state(false);

  // Filtered view
  get filtered(): AssetEntry[] {
    const pool = this.allAssets[this.activeType] ?? [];
    let result = pool;

    if (this.activeTags.length > 0) {
      result = result.filter(a => this.activeTags.every(t => a.tags.includes(t)));
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(a =>
        a.tags.some(t => t.includes(q)) || a.id.includes(q) || a.author.toLowerCase().includes(q)
      );
    }
    return result;
  }

  get visible(): AssetEntry[] {
    return this.filtered.slice(0, this.visibleCount);
  }

  get totalForType(): number {
    return this.filtered.length;
  }

  get allTags(): string[] {
    const pool = this.allAssets[this.activeType] ?? [];
    const tagSet = new Set<string>();
    for (const a of pool) {
      for (const t of a.tags) tagSet.add(t);
    }
    return [...tagSet].sort();
  }

  setType(type: AssetType) {
    this.activeType = type;
    this.visibleCount = 40;
    this.activeTags = [];
  }

  toggleTag(tag: string) {
    if (this.activeTags.includes(tag)) {
      this.activeTags = this.activeTags.filter(t => t !== tag);
    } else {
      this.activeTags = [...this.activeTags, tag];
    }
    this.visibleCount = 40;
  }

  setSearch(q: string) {
    this.searchQuery = q;
    this.visibleCount = 40;
  }

  loadMore() {
    this.visibleCount += 60;
  }

  // Progressive loading
  async init() {
    this.loading = true;
    // Load active type first (fast)
    await this.loadType(this.activeType);
    this.ready = true;
    this.loading = false;
    // Background: load all other types
    for (const type of ASSET_TYPES) {
      if (type !== this.activeType) {
        this.loadType(type); // no await — background
      }
    }
  }

  private async loadType(type: AssetType) {
    try {
      const res = await fetch(`/assets/${type}/index.json`);
      if (!res.ok) return;
      const entries = (await res.json()) as Omit<AssetEntry, 'type'>[];
      this.allAssets = {
        ...this.allAssets,
        [type]: entries.map(e => ({ ...e, type })),
      };
    } catch { /* category not collected yet */ }
  }
}
```

- [ ] **Step 2: Delete old stores**

```bash
rm -f packages/web/src/lib/stores/explore.svelte.ts
rm -f packages/web/src/lib/stores/generator.svelte.ts
rm -f packages/web/src/lib/stores/canvas.svelte.ts
rm -f packages/web/src/lib/stores/studio.svelte.ts
```

- [ ] **Step 3: Commit**

```bash
git add packages/web/src/lib/stores/
git commit -m "feat(web): add AssetStore for browse-only hub mode, remove generator stores"
```

---

### Task 4: Rewrite Gallery Components — img Tags + Lazy Load

**Files:**
- Rewrite: `packages/web/src/lib/components/Explore/AssetCard.svelte`
- Rewrite: `packages/web/src/lib/components/Explore/AssetGrid.svelte`
- Rewrite: `packages/web/src/lib/components/Explore/FilterBar.svelte`
- Keep: `packages/web/src/lib/components/Explore/SubFilters.svelte` (adapt for tag chips)
- Keep: `packages/web/src/lib/components/Layout/Header.svelte`
- Keep: `packages/web/src/lib/components/Shared/PillButton.svelte`
- Keep: `packages/web/src/lib/components/CommandPalette/CommandPalette.svelte` (adapt)

- [ ] **Step 1: Rewrite AssetCard — simple img + license badge + lazy load**

Read current file, then replace entirely. No Canvas, no generator, no Studio overlay. Just `<img>` + hover overlay with download + license badge.

Key changes:
- `src="/assets/{type}/{file}"` instead of data URL
- `loading="lazy"` for native lazy loading
- Click → download PNG (not open Studio)
- License badge always visible (bottom-right)
- Hover: show title + author + download button

- [ ] **Step 2: Rewrite FilterBar — 8 type tabs instead of generator categories**

Use `ASSET_TYPES` from assets store. Each tab shows count: "Characters (342)"

- [ ] **Step 3: Rewrite SubFilters — dynamic tags from active type**

Show `allTags` from store as toggleable chips. Active tags highlighted.

- [ ] **Step 4: Rewrite AssetGrid — pure img rendering, no Canvas**

Remove all Canvas/BrowserRenderContext/generation code. Simply render `store.visible` as AssetCard components. Load More button adds 60 more. Show count: "Showing 40 of 342"

- [ ] **Step 5: Adapt CommandPalette — search assets by tag/name**

Update to search asset store instead of generator registry.

- [ ] **Step 6: Build and verify**

```bash
cd packages/web && pnpm build
```

- [ ] **Step 7: Commit**

```bash
git add packages/web/src/lib/components/ packages/web/src/lib/stores/
git commit -m "feat(web): rewrite gallery for asset hub — img tags, lazy load, no Canvas"
```

---

### Task 5: Wire Layout + Packs Placeholder + About Page

**Files:**
- Rewrite: `packages/web/src/routes/+layout.svelte`
- Rewrite: `packages/web/src/routes/+page.svelte`
- Create: `packages/web/src/routes/packs/+page.svelte`
- Create: `packages/web/src/routes/about/+page.svelte`

- [ ] **Step 1: Rewrite layout — only AssetStore + CommandStore**

```svelte
<script>
  import { setContext } from 'svelte';
  import '../app.css';
  import { AssetStore } from '$lib/stores/assets.svelte.js';
  import { CommandStore } from '$lib/stores/command.svelte.js';
  import CommandPalette from '$lib/components/CommandPalette/CommandPalette.svelte';

  const assetStore = new AssetStore();
  const commandStore = new CommandStore();
  setContext('assetStore', assetStore);
  setContext('commandStore', commandStore);

  // Init progressive loading
  assetStore.init();

  function handleKeydown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      commandStore.toggle();
    }
  }

  let { children } = $props();
</script>

<svelte:window onkeydown={handleKeydown} />
<div style="background: var(--bg-gradient); min-height: 100vh;">
  {@render children()}
</div>
<CommandPalette />
```

- [ ] **Step 2: Rewrite main page**

```svelte
<script>
  import Header from '$lib/components/Layout/Header.svelte';
  import FilterBar from '$lib/components/Explore/FilterBar.svelte';
  import SubFilters from '$lib/components/Explore/SubFilters.svelte';
  import AssetGrid from '$lib/components/Explore/AssetGrid.svelte';
</script>

<Header />
<FilterBar />
<SubFilters />
<AssetGrid />
```

- [ ] **Step 3: Create Packs placeholder**

```svelte
<!-- packages/web/src/routes/packs/+page.svelte -->
<script>
  import Header from '$lib/components/Layout/Header.svelte';
</script>

<Header />
<div style="padding: 80px 24px; text-align: center;">
  <h2 style="color: var(--text-primary); font-size: 24px; font-weight: 300;">Asset Packs</h2>
  <p style="color: var(--text-muted); margin-top: 12px;">Curated packs coming soon. Browse individual assets on the main page.</p>
  <a href="/" style="color: var(--accent); margin-top: 24px; display: inline-block;">← Back to Gallery</a>
</div>
```

- [ ] **Step 4: Create About page**

```svelte
<!-- packages/web/src/routes/about/+page.svelte -->
<script>
  import Header from '$lib/components/Layout/Header.svelte';
</script>

<Header />
<div style="max-width: 640px; margin: 0 auto; padding: 40px 24px;">
  <h2 style="color: var(--text-primary); font-weight: 300;">About PixelForge</h2>
  <p style="color: var(--text-secondary); margin-top: 16px; line-height: 1.7;">
    PixelForge collects free 2D game assets from across the internet and makes them easy to browse and download.
    All assets are sourced from CC0 (public domain) or CC-BY (attribution required) licensed creators.
  </p>
  <h3 style="color: var(--text-primary); margin-top: 32px; font-weight: 400;">Sources</h3>
  <ul style="color: var(--text-secondary); margin-top: 8px; line-height: 2;">
    <li><a href="https://opengameart.org" style="color: var(--accent);">OpenGameArt.org</a> — CC0 / CC-BY</li>
    <li><a href="https://kenney.nl" style="color: var(--accent);">Kenney.nl</a> — CC0 (40,000+ assets)</li>
    <li><a href="https://game-icons.net" style="color: var(--accent);">game-icons.net</a> — CC-BY-3.0 (4,000+ icons)</li>
  </ul>
  <h3 style="color: var(--text-primary); margin-top: 32px; font-weight: 400;">Licenses</h3>
  <p style="color: var(--text-secondary); margin-top: 8px; line-height: 1.7;">
    <strong>CC0:</strong> Free to use, no attribution required.<br/>
    <strong>CC-BY:</strong> Free to use, credit the author (shown on each asset card).
  </p>
</div>
```

- [ ] **Step 5: Update Header nav links**

Add `/about` link. Fix `/packs` to work now.

- [ ] **Step 6: Build, verify**

```bash
cd packages/web && pnpm build
```

- [ ] **Step 7: Commit**

```bash
git add packages/web/src/
git commit -m "feat(web): wire layout, add Packs placeholder and About page, fix 404s"
```

---

### Task 6: Mass Collection + Build + Browser Verification

- [ ] **Step 1: Collect from Kenney + game-icons (fast)**

```bash
pnpm collect-assets --search weapon,character,creature,building,terrain,nature,armor,item,vfx,ui,equipment,props --sources kenney,gameicons --limit 200
```

- [ ] **Step 2: Collect from OGA (slower, run per category)**

```bash
for cat in weapon character creature building terrain nature item; do
  pnpm collect-assets --search $cat --sources opengameart --limit 100
done
```

- [ ] **Step 3: Build and start dev server**

```bash
pnpm build && pnpm dev
```

- [ ] **Step 4: Verify in browser at http://localhost:5173**

Checklist:
- Gallery shows real pixel art PNGs (no palette distortion)
- 8 type tabs work (Characters, Tilesets, Objects, etc.)
- Tag filter chips show and filter correctly
- License badges (CC0/CC-BY) on each card
- Load More adds 60 more assets
- /packs shows placeholder (no 404)
- /about shows source info
- ⌘K search works
- Images lazy load on scroll

- [ ] **Step 5: Commit everything**

```bash
git add -A
git commit -m "feat: PixelForge v4 MVP — free 2D game asset hub with auto-classification"
```
