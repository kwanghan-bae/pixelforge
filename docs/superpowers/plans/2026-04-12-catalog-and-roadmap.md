# CC-BY Catalog + Roadmap to Launch Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a CC-BY asset catalog with attribution, expand the template library via OGA mass collection, fix the failing test, and prepare the app for public deployment as a free pixel art asset service.

**Architecture:** Two asset modes: (1) CC0 templates with procedural variations (existing), (2) CC-BY originals served as-is with attribution metadata. OGA scraper enhanced to extract license type + author. Catalog stored as JSON with base64 thumbnails. Gallery shows both modes with license badges. Deployment via static build to any CDN.

**Tech Stack:** TypeScript, Svelte 5, sharp, existing collectors

---

### Task 1: Fix Failing TemplateBasedGenerator Test

**Files:**
- Modify: `packages/generators/src/template/TemplateBasedGenerator.test.ts`

The VariationEngine now preserves original colors 40% of the time. With mock templates that all have the same fill color (40), two different seeds can produce identical output when both hit the "keep original" path.

- [ ] **Step 1: Fix test by using more diverse mock templates**

Read current test file. Change mock templates to have distinct pixel patterns so even without color variation, different template selection produces different output:

```typescript
const mockTemplates = [
  { id: 'test_0', pixels: new Uint8Array(16), size: 4 },
  { id: 'test_1', pixels: new Uint8Array(16), size: 4 },
  { id: 'test_2', pixels: new Uint8Array(16), size: 4 },
];
// Fill with DIFFERENT patterns (not all the same color)
mockTemplates[0]!.pixels.set([0,40,40,40, 40,40,40,40, 40,40,40,40, 40,40,40,0]);
mockTemplates[1]!.pixels.set([0,60,60,60, 60,60,60,60, 60,60,60,60, 60,60,60,0]);
mockTemplates[2]!.pixels.set([0,80,80,80, 80,80,80,80, 80,80,80,80, 80,80,80,0]);
```

Also change the "different seeds" test to use seeds that are far apart (e.g., 1 and 50000) to ensure different template selection.

- [ ] **Step 2: Run test, commit**

```bash
cd packages/generators && pnpm vitest run src/template/TemplateBasedGenerator.test.ts
git commit -am "fix(generators): fix TemplateBasedGenerator test for conservative VariationEngine"
```

---

### Task 2: OGA Scraper — Extract License + Author Metadata

**Files:**
- Modify: `tools/asset-collector/sources/types.ts`
- Modify: `tools/asset-collector/sources/opengameart.ts`

Extend the `AssetSource` yield to include optional license/author metadata.

- [ ] **Step 1: Extend AssetSource interface**

Add to `tools/asset-collector/sources/types.ts`:
```typescript
export interface AssetMetadata {
  license?: 'CC0' | 'CC-BY-3.0' | 'CC-BY-4.0' | 'CC-BY-SA-3.0' | 'CC-BY-SA-4.0';
  author?: string;
  sourceUrl?: string;
  title?: string;
}

export interface AssetSource {
  name: string;
  collect(category: string, limit: number): AsyncGenerator<{
    buffer: Buffer;
    filename: string;
    meta?: AssetMetadata;
  }>;
}
```

- [ ] **Step 2: Update OGA collector to parse license + author from art pages**

Read `tools/asset-collector/sources/opengameart.ts`. In the art page HTML parsing section, add:

```typescript
function extractLicense(html: string): string | undefined {
  if (html.includes('CC0') || html.includes('Public Domain')) return 'CC0';
  if (html.includes('CC-BY-SA 4')) return 'CC-BY-SA-4.0';
  if (html.includes('CC-BY-SA 3') || html.includes('CC-BY-SA')) return 'CC-BY-SA-3.0';
  if (html.includes('CC-BY 4')) return 'CC-BY-4.0';
  if (html.includes('CC-BY 3') || html.includes('CC-BY ')) return 'CC-BY-3.0';
  return undefined;
}

function extractAuthor(html: string): string | undefined {
  const match = html.match(/class="username"[^>]*>([^<]+)</);
  return match ? match[1]!.trim() : undefined;
}
```

Then in the yield statement, add the metadata:
```typescript
yield {
  buffer,
  filename,
  meta: {
    license: extractLicense(artHtml),
    author: extractAuthor(artHtml),
    sourceUrl: `${BASE}${artPath}`,
    title: artPath.split('/').pop()?.replace(/-/g, ' '),
  },
};
```

- [ ] **Step 3: Commit**

```bash
git add tools/asset-collector/sources/
git commit -m "feat(collector): extract license + author metadata from OGA art pages"
```

---

### Task 3: CC-BY Catalog Collector

**Files:**
- Create: `tools/asset-collector/catalog-collector.ts`

Collects CC-BY (and CC0) sprites as original PNGs with full attribution. Stores as JSON catalog files.

- [ ] **Step 1: Implement catalog collector**

```typescript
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
```

- [ ] **Step 2: Add to root package.json scripts**

```json
"catalog-collect": "tsx tools/asset-collector/catalog-collector.ts"
```

- [ ] **Step 3: Commit**

```bash
git add tools/asset-collector/catalog-collector.ts package.json
mkdir -p data/catalog
git commit -m "feat(collector): add CC-BY catalog collector with attribution metadata"
```

---

### Task 4: Web — Load Catalog + Show Attribution Badges

**Files:**
- Modify: `packages/web/src/lib/stores/explore.svelte.ts` (extend AssetEntry)
- Modify: `packages/web/src/lib/components/Explore/AssetCard.svelte` (attribution badge)
- Modify: `packages/web/src/lib/components/Explore/AssetGrid.svelte` (load catalog)

- [ ] **Step 1: Extend AssetEntry type**

Read `packages/web/src/lib/stores/explore.svelte.ts`. Add optional catalog fields to `AssetEntry`:

```typescript
export interface AssetEntry {
  id: string;
  category: string;
  seed: number;
  params: Record<string, unknown>;
  thumbnail: string;
  generator: IGenerator | null;  // null for catalog items
  // Catalog fields:
  isCatalog?: boolean;
  license?: string;
  author?: string;
  sourceUrl?: string;
  title?: string;
}
```

- [ ] **Step 2: Add attribution badge to AssetCard**

Read `packages/web/src/lib/components/Explore/AssetCard.svelte`. Add after the `<img>` and before the overlay:

```svelte
{#if asset.isCatalog && asset.license}
  <div class="badge">
    <span class="license">{asset.license === 'CC0' ? 'CC0' : 'CC-BY'}</span>
  </div>
{/if}
```

Add CSS:
```css
.badge {
  position: absolute;
  bottom: 4px;
  right: 4px;
  z-index: 2;
}
.license {
  font-size: 8px;
  padding: 1px 4px;
  border-radius: 3px;
  background: rgba(0,0,0,0.7);
  color: #aaa;
}
```

Also update the overlay for catalog items — show author instead of seed:
```svelte
<div class="meta">
  {#if asset.isCatalog}
    {asset.title ?? asset.category} · by {asset.author}
  {:else}
    {asset.category} · #{asset.seed}
  {/if}
</div>
```

- [ ] **Step 3: Load catalog in AssetGrid**

Read `packages/web/src/lib/components/Explore/AssetGrid.svelte`. Add catalog loading before template generation in onMount:

```typescript
async function loadCatalog() {
  const categories = ['weapon','character','creature','building','terrain','nature',
    'armor','item','vfx','ui','equipment','props'];
  for (const cat of categories) {
    try {
      const res = await fetch(`/catalog/${cat}.json`);
      if (!res.ok) continue;
      const entries = await res.json() as Array<{
        id: string; category: string; thumbnail: string;
        license: string; author: string; sourceUrl: string; title: string;
      }>;
      const assetEntries = entries.slice(0, 20).map(e => ({
        id: e.id,
        category: e.category,
        seed: 0,
        params: {},
        thumbnail: e.thumbnail,
        generator: null,
        isCatalog: true,
        license: e.license,
        author: e.author,
        sourceUrl: e.sourceUrl,
        title: e.title,
      }));
      explore.addAssets(assetEntries);
    } catch { /* no catalog for this category */ }
  }
}
```

Call `loadCatalog()` before `generateBatch()` in onMount.

Copy catalog JSON files to web static dir:
```bash
cp data/catalog/*.json packages/web/static/catalog/ 2>/dev/null || mkdir -p packages/web/static/catalog
```

- [ ] **Step 4: Build and commit**

```bash
cd packages/web && pnpm build
git add packages/web/
git commit -m "feat(web): integrate CC-BY catalog with attribution badges and mixed gallery"
```

---

### Task 5: Mass OGA Template + Catalog Collection

Run template collection for all categories from OGA (CC0 only), then catalog collection (CC0 + CC-BY).

- [ ] **Step 1: OGA template collection (CC0)**

```bash
for cat in weapon character creature building terrain nature armor item vfx ui equipment props; do
  echo "=== Templates: $cat ==="
  pnpm collect-templates --categories $cat --sources opengameart --limit 300
done
```

- [ ] **Step 2: CC-BY catalog collection**

```bash
for cat in weapon character creature building terrain nature armor item vfx ui equipment props; do
  echo "=== Catalog: $cat ==="
  pnpm catalog-collect --categories $cat --sources opengameart,kenney --limit 200
done
```

- [ ] **Step 3: Rebuild manifest + copy catalog**

```bash
pnpm build-manifest
mkdir -p packages/web/static/catalog
cp data/catalog/*.json packages/web/static/catalog/
```

- [ ] **Step 4: Commit data**

```bash
git add data/ packages/web/static/
git commit -m "data: mass OGA templates + CC-BY catalog across 12 categories"
```

---

### Task 6: Deployment Preparation

**Files:**
- Modify: `packages/web/svelte.config.js` (verify static adapter)
- Create: `packages/web/static/_headers` (CDN cache headers)
- Create: `packages/web/static/robots.txt`

- [ ] **Step 1: Verify static adapter config**

Read `packages/web/svelte.config.js` — it already uses `adapter-static`. Verify `fallback: 'index.html'` is set for SPA routing.

- [ ] **Step 2: Create CDN cache headers**

```
# packages/web/static/_headers (Cloudflare Pages / Netlify format)
/template-manifest.json
  Cache-Control: public, max-age=3600
/catalog/*
  Cache-Control: public, max-age=3600
/_app/*
  Cache-Control: public, max-age=31536000, immutable
```

- [ ] **Step 3: Create robots.txt**

```
# packages/web/static/robots.txt
User-agent: *
Allow: /
Sitemap: /sitemap.xml
```

- [ ] **Step 4: Final build + verify**

```bash
pnpm build
ls packages/web/build/
# Should contain: index.html, _app/, template-manifest.json, catalog/
```

The `packages/web/build/` directory is deployment-ready. Upload to:
- **Cloudflare Pages**: `npx wrangler pages deploy packages/web/build`
- **Netlify**: drag & drop or `netlify deploy --dir=packages/web/build`
- **Vercel**: `vercel --cwd packages/web`
- **GitHub Pages**: push `build/` to `gh-pages` branch

- [ ] **Step 5: Commit**

```bash
git add packages/web/static/
git commit -m "chore(web): add deployment config — cache headers, robots.txt"
```

---

### Task 7: Final Build + Full Test + Screenshot Verification

- [ ] **Step 1: Run all tests**

```bash
pnpm test && pnpm test:integration
cd packages/rust-core && cargo test
```

Expected: all passing (TemplateBasedGenerator test fixed in Task 1)

- [ ] **Step 2: Build and start dev server**

```bash
pnpm build && pnpm dev
```

- [ ] **Step 3: Verify in browser at http://localhost:5173**

Checklist:
- Gallery shows mix of template variations + CC-BY originals
- CC-BY assets have license badge (CC0 or CC-BY label)
- Hover shows "by Author" for catalog items
- Category filter works with both types
- Studio still works for template items
- ⌘K search works
- Load More generates additional assets
- Cards look clean (dark bg, padding, good sizing)

- [ ] **Step 4: Commit**

```bash
git commit --allow-empty -m "chore: final verification — all tests pass, UI verified"
```
