# Pack-Based Asset System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace fragment-based collection with pack-based system: one OGA art page = one pack with all original PNGs preserved, full attribution metadata, preview thumbnails, and a pack detail overlay for browsing/downloading.

**Architecture:** New `pack-collector.ts` crawls OGA art pages, downloads ALL PNGs from each page into a pack folder, generates preview thumbnail + meta.json with attribution. Gallery shows pack cards; clicking opens detail overlay with all files. Old 55K fragment PNGs deleted.

**Tech Stack:** TypeScript, sharp, SvelteKit 5, existing OGA/Kenney collectors

---

### Task 1: Delete Fragment PNGs + Create Pack Collector

**Files:**
- Delete: `packages/web/static/assets/` (55K fragment PNGs)
- Delete: `tools/asset-collector/png-collector.ts` (fragment collector)
- Delete: `tools/asset-collector/classifier.ts` (fragment classifier)
- Create: `tools/asset-collector/pack-collector.ts`

- [ ] **Step 1: Delete old fragments**

```bash
rm -rf packages/web/static/assets
rm -f tools/asset-collector/png-collector.ts tools/asset-collector/classifier.ts
mkdir -p packages/web/static/assets/packs packages/web/static/assets/index
```

- [ ] **Step 2: Create pack-collector.ts**

```typescript
// tools/asset-collector/pack-collector.ts
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { Deduplicator } from './dedup.js';
import { CATEGORY_SEARCH_TERMS, type AssetMetadata } from './sources/types.js';

const PACKS_DIR = path.resolve('packages/web/static/assets/packs');
const INDEX_DIR = path.resolve('packages/web/static/assets/index');
const HASH_FILE = path.resolve('packages/web/static/assets/.dedup.json');
const VISITED_DIR = path.resolve('data/reference-rules/.visited');

const BASE = 'https://opengameart.org';
const HEADERS = { 'User-Agent': 'PixelForge-Collector/4.0 (asset-hub; open-source)' };
const DELAY_MS = 500;

// --- OGA HTML Parsing (reuse from existing opengameart.ts patterns) ---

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

function extractTitle(html: string, artPath: string): string {
  const match = html.match(/<h1[^>]*>([^<]+)<\/h1>/);
  return match ? match[1]!.trim() : artPath.split('/').pop()?.replace(/-/g, ' ') ?? 'Untitled';
}

function extractLicense(html: string): string {
  if (html.includes('CC0') || html.includes('Public Domain')) return 'CC0';
  if (html.includes('CC-BY-SA 4')) return 'CC-BY-SA-4.0';
  if (html.includes('CC-BY-SA 3') || html.includes('CC-BY-SA')) return 'CC-BY-SA-3.0';
  if (html.includes('CC-BY 4')) return 'CC-BY-4.0';
  if (html.includes('CC-BY 3') || html.includes('CC-BY ')) return 'CC-BY-3.0';
  return 'unknown';
}

function extractAuthor(html: string): string {
  const match = html.match(/class="username"[^>]*>([^<]+)</);
  return match ? match[1]!.trim() : 'unknown';
}

function classifyType(title: string, tags: string, searchCategory: string): string {
  const text = `${title} ${tags} ${searchCategory}`.toLowerCase();
  if (/character|hero|player|npc|walk|idle|attack|sprite/i.test(text)) return 'characters';
  if (/tile|tileset|tilemap|ground|platform/i.test(text)) return 'tilesets';
  if (/icon|skill|ability|item icon/i.test(text)) return 'icons';
  if (/ui|gui|button|frame|menu|hud/i.test(text)) return 'ui';
  if (/background|bg|sky|parallax/i.test(text)) return 'backgrounds';
  if (/effect|fx|particle|explo|fire|magic/i.test(text)) return 'effects';
  if (/font|typeface/i.test(text)) return 'fonts';
  return 'objects';
}

function extractTags(html: string): string[] {
  // Extract OGA tags from the page
  const tags: string[] = [];
  const tagPattern = /class="tag"[^>]*>([^<]+)</g;
  let m: RegExpExecArray | null;
  while ((m = tagPattern.exec(html)) !== null) {
    tags.push(m[1]!.trim().toLowerCase());
  }
  return tags;
}

// --- Pack saving ---

interface PackMeta {
  id: string;
  title: string;
  author: string;
  license: string;
  sourceUrl: string;
  sourceName: string;
  collectedAt: string;
  preview: string;
  files: Array<{ name: string; w: number; h: number }>;
  fileCount: number;
  tags: string[];
  type: string;
}

async function savePack(
  packId: string, title: string, author: string, license: string,
  sourceUrl: string, pngBuffers: Array<{ buffer: Buffer; filename: string }>,
  searchCategory: string, ogaTags: string[],
): Promise<PackMeta | null> {
  if (pngBuffers.length === 0) return null;
  if (license === 'unknown') return null;

  const packDir = path.join(PACKS_DIR, packId);
  fs.mkdirSync(packDir, { recursive: true });

  const files: Array<{ name: string; w: number; h: number }> = [];

  for (const { buffer, filename } of pngBuffers) {
    const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = path.join(packDir, safeName);
    try {
      fs.writeFileSync(filePath, buffer);
      const meta = await sharp(buffer).metadata();
      files.push({ name: safeName, w: meta.width ?? 0, h: meta.height ?? 0 });
    } catch { /* skip bad files */ }
  }

  if (files.length === 0) return null;

  // Generate preview thumbnail from first image
  try {
    const firstFile = path.join(packDir, files[0]!.name);
    await sharp(firstFile)
      .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(packDir, 'preview.png'));
  } catch {
    // If preview fails, still save the pack
  }

  const type = classifyType(title, ogaTags.join(' '), searchCategory);

  const meta: PackMeta = {
    id: packId,
    title,
    author,
    license,
    sourceUrl,
    sourceName: 'OpenGameArt.org',
    collectedAt: new Date().toISOString(),
    preview: `/assets/packs/${packId}/preview.png`,
    files,
    fileCount: files.length,
    tags: [...ogaTags, searchCategory].filter((v, i, a) => a.indexOf(v) === i).slice(0, 10),
    type,
  };

  fs.writeFileSync(path.join(packDir, 'meta.json'), JSON.stringify(meta, null, 2));
  return meta;
}

// --- Main collection loop ---

async function collectPacks(searchCategories: string[], limit: number) {
  fs.mkdirSync(PACKS_DIR, { recursive: true });
  fs.mkdirSync(INDEX_DIR, { recursive: true });
  fs.mkdirSync(VISITED_DIR, { recursive: true });

  const dedup = new Deduplicator(HASH_FILE);
  const allPacks: PackMeta[] = [];
  let packCount = 0;

  console.log(`\nPixelForge Pack Collector v4`);
  console.log(`  Search: ${searchCategories.join(', ')}`);
  console.log(`  Limit: ${limit} packs per search category\n`);

  for (const searchCat of searchCategories) {
    console.log(`\n--- ${searchCat} ---`);
    let catPacks = 0;

    // Load visited pages for this category
    const visitedPath = path.join(VISITED_DIR, `packs_${searchCat}.json`);
    const visited = new Set<string>(
      fs.existsSync(visitedPath) ? JSON.parse(fs.readFileSync(visitedPath, 'utf-8')) as string[] : []
    );
    const newVisited = new Set<string>();

    const terms = CATEGORY_SEARCH_TERMS[searchCat] ?? [searchCat];

    for (const term of terms) {
      if (catPacks >= limit) break;

      for (let page = 0; page < 10; page++) {
        if (catPacks >= limit) break;

        const searchUrl = `${BASE}/art-search-advanced?keys=${encodeURIComponent('pixel art ' + term)}&field_art_type_tid%5B%5D=9&sort_by=count&sort_order=DESC&page=${page}`;
        const searchHtml = await fetchText(searchUrl);
        if (!searchHtml) break;

        const artLinks = extractArtLinks(searchHtml);
        if (artLinks.length === 0) break;

        for (const artPath of artLinks) {
          if (catPacks >= limit) break;
          if (visited.has(artPath) || newVisited.has(artPath)) continue;
          newVisited.add(artPath);

          const artUrl = `${BASE}${artPath}`;
          const artHtml = await fetchText(artUrl);
          if (!artHtml) continue;

          const license = extractLicense(artHtml);
          if (license === 'unknown') continue;

          const title = extractTitle(artHtml, artPath);
          const author = extractAuthor(artHtml);
          const ogaTags = extractTags(artHtml);
          const pngUrls = extractPngUrls(artHtml);

          if (pngUrls.length === 0) continue;

          // Download all PNGs from this art page
          const pngBuffers: Array<{ buffer: Buffer; filename: string }> = [];
          for (const pngUrl of pngUrls) {
            try {
              const res = await fetch(pngUrl);
              if (!res.ok) continue;
              const buffer = Buffer.from(await res.arrayBuffer());
              if (buffer.length < 100 || buffer.length > 10 * 1024 * 1024) continue;
              if (!dedup.isNew(buffer)) continue;
              const filename = pngUrl.split('/').pop() ?? 'image.png';
              pngBuffers.push({ buffer, filename });
            } catch { /* skip */ }
          }

          if (pngBuffers.length === 0) continue;

          const packId = `pack_oga_${packCount}`;
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags);
          if (pack) {
            allPacks.push(pack);
            packCount++;
            catPacks++;
            process.stdout.write(`  [${catPacks}] ${title.slice(0, 40)} (${pack.fileCount} files)\n`);
          }

          await new Promise(r => setTimeout(r, DELAY_MS));
        }
      }
    }

    // Save visited pages
    for (const v of newVisited) visited.add(v);
    fs.writeFileSync(visitedPath, JSON.stringify([...visited]));

    console.log(`  → ${catPacks} packs for "${searchCat}"`);
  }

  dedup.save();

  // Build indices per type
  const byType: Record<string, PackMeta[]> = {};
  for (const pack of allPacks) {
    if (!byType[pack.type]) byType[pack.type] = [];
    byType[pack.type]!.push(pack);
  }

  // Merge with existing indices
  for (const [type, packs] of Object.entries(byType)) {
    const indexPath = path.join(INDEX_DIR, `${type}.json`);
    let existing: PackMeta[] = [];
    if (fs.existsSync(indexPath)) {
      try { existing = JSON.parse(fs.readFileSync(indexPath, 'utf-8')); } catch { /* fresh */ }
    }
    const merged = [...existing, ...packs];
    // Dedup by id
    const seen = new Set<string>();
    const unique = merged.filter(p => { if (seen.has(p.id)) return false; seen.add(p.id); return true; });
    fs.writeFileSync(indexPath, JSON.stringify(unique));
    console.log(`  Index ${type}: ${unique.length} packs`);
  }

  console.log(`\n=== Total: ${packCount} new packs ===`);
}

// CLI
const args = process.argv.slice(2);
const getArg = (name: string, def: string) => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
};
const search = getArg('search', 'weapon,character,creature,building,terrain,nature,item,armor').split(',');
const limit = parseInt(getArg('limit', '50'), 10);

collectPacks(search, limit).catch(console.error);
```

- [ ] **Step 3: Update root package.json**

Change `"collect-assets"` script to:
```json
"collect-assets": "tsx tools/asset-collector/pack-collector.ts"
```

- [ ] **Step 4: Test with small run**

```bash
pnpm collect-assets --search weapon --limit 3
ls packages/web/static/assets/packs/
cat packages/web/static/assets/packs/pack_oga_0/meta.json
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(collector): pack-based collector — 1 OGA page = 1 pack with all original PNGs"
```

---

### Task 2: Rewrite AssetStore for Pack Model

**Files:**
- Rewrite: `packages/web/src/lib/stores/assets.svelte.ts`

- [ ] **Step 1: Rewrite store for pack model**

Read current file, then replace entirely with pack-based model:

```typescript
// packages/web/src/lib/stores/assets.svelte.ts

export type AssetType = 'characters' | 'tilesets' | 'objects' | 'ui' | 'icons' | 'backgrounds' | 'effects' | 'fonts';
export const ASSET_TYPES: AssetType[] = ['characters', 'tilesets', 'objects', 'ui', 'icons', 'backgrounds', 'effects', 'fonts'];

export interface PackFile {
  name: string;
  w: number;
  h: number;
}

export interface PackEntry {
  id: string;
  title: string;
  author: string;
  license: string;
  sourceUrl: string;
  sourceName: string;
  collectedAt: string;
  preview: string;
  files: PackFile[];
  fileCount: number;
  tags: string[];
  type: string;
}

export class AssetStore {
  private allPacks = $state<Record<string, PackEntry[]>>({});

  activeType = $state<AssetType>('characters');
  activeTags = $state<string[]>([]);
  searchQuery = $state('');
  visibleCount = $state(30);
  loading = $state(false);
  ready = $state(false);

  // Selected pack for detail overlay
  selectedPack = $state<PackEntry | null>(null);

  get filtered(): PackEntry[] {
    const pool = this.allPacks[this.activeType] ?? [];
    let result = pool;
    if (this.activeTags.length > 0) {
      result = result.filter(p => this.activeTags.every(t => p.tags.includes(t)));
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }
    return result;
  }

  get visible(): PackEntry[] {
    return this.filtered.slice(0, this.visibleCount);
  }

  get totalForType(): number {
    return this.filtered.length;
  }

  get allTags(): string[] {
    const pool = this.allPacks[this.activeType] ?? [];
    const tagSet = new Set<string>();
    for (const p of pool) for (const t of p.tags) tagSet.add(t);
    return [...tagSet].sort();
  }

  setType(type: AssetType) { this.activeType = type; this.visibleCount = 30; this.activeTags = []; }
  toggleTag(tag: string) {
    this.activeTags = this.activeTags.includes(tag)
      ? this.activeTags.filter(t => t !== tag)
      : [...this.activeTags, tag];
    this.visibleCount = 30;
  }
  setSearch(q: string) { this.searchQuery = q; this.visibleCount = 30; }
  loadMore() { this.visibleCount += 30; }
  selectPack(pack: PackEntry) { this.selectedPack = pack; }
  closePack() { this.selectedPack = null; }

  async init() {
    this.loading = true;
    await this.loadType(this.activeType);
    this.ready = true;
    this.loading = false;
    for (const type of ASSET_TYPES) {
      if (type !== this.activeType) this.loadType(type);
    }
  }

  private async loadType(type: AssetType) {
    try {
      const res = await fetch(`/assets/index/${type}.json`);
      if (!res.ok) return;
      const packs = (await res.json()) as PackEntry[];
      this.allPacks = { ...this.allPacks, [type]: packs };
    } catch { /* not collected yet */ }
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/web/src/lib/stores/assets.svelte.ts
git commit -m "feat(web): rewrite AssetStore for pack model with detail selection"
```

---

### Task 3: Rewrite Gallery — Pack Cards + Detail Overlay

**Files:**
- Rewrite: `packages/web/src/lib/components/Explore/AssetCard.svelte`
- Rewrite: `packages/web/src/lib/components/Explore/AssetGrid.svelte`
- Create: `packages/web/src/lib/components/Explore/PackDetail.svelte`

- [ ] **Step 1: Rewrite AssetCard as PackCard**

Read current file. Replace entirely — a pack card shows preview image + title + author + license. Click opens detail.

Key points:
- `<img src={pack.preview} loading="lazy" style="image-rendering: pixelated; object-fit: contain;">`
- Bottom: `{pack.license} · {pack.author} · {pack.fileCount} files`
- Click → `store.selectPack(pack)`
- No hover download button (download is in detail overlay)

- [ ] **Step 2: Create PackDetail overlay**

```svelte
<!-- packages/web/src/lib/components/Explore/PackDetail.svelte -->
```

Shows when `store.selectedPack !== null`. Contains:
- Title, author, license badge, source link (clickable), collection date
- Grid of all files in the pack: `<img src="/assets/packs/{packId}/{filename}">`
- Each file: click to view full size in new tab
- "Download" button per file (direct link)
- "Download All" button (opens all files — or future ZIP)
- "Copy Attribution" button → copies formatted text to clipboard
- ESC / backdrop click to close

Attribution format:
```
"{title}" by {author} ({license})
Source: {sourceUrl}
Via PixelForge
```

- [ ] **Step 3: Rewrite AssetGrid**

Read current. Replace to render pack cards, show count ("Showing 30 of 142 packs"), Load More.

- [ ] **Step 4: Wire PackDetail into layout**

In `+layout.svelte`, add `<PackDetail />` next to CommandPalette (renders when selectedPack !== null).

- [ ] **Step 5: Build**

```bash
cd packages/web && pnpm build
```

- [ ] **Step 6: Commit**

```bash
git add packages/web/src/
git commit -m "feat(web): pack cards + detail overlay with full attribution and file grid"
```

---

### Task 4: Collect Packs + Browser Verification

- [ ] **Step 1: Collect packs from OGA**

```bash
pnpm collect-assets --search weapon,character,creature,building,terrain,nature,item,armor --limit 30
```

This will take ~15-30 minutes (30 packs × 8 categories × 500ms delay).

- [ ] **Step 2: Check results**

```bash
ls packages/web/static/assets/packs/ | wc -l
echo "packs"
for f in packages/web/static/assets/index/*.json; do
  type=$(basename "$f" .json)
  count=$(python3 -c "import json; print(len(json.load(open('$f'))))")
  echo "  $type: $count packs"
done
```

- [ ] **Step 3: Build and run**

```bash
pnpm build && pnpm dev
```

- [ ] **Step 4: Verify in browser at http://localhost:5173**

Checklist:
- Pack cards show preview images (not fragments)
- Title + author + license visible on each card
- Click pack → detail overlay with all files
- Source link is clickable
- Collection date shown
- "Copy Attribution" works
- Type tabs filter correctly
- Load More adds 30 packs
- /packs → placeholder (no 404)
- /about → sources page

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "data: collect asset packs from OGA across 8 categories"
```
