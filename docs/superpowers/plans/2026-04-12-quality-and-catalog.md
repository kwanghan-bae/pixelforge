# Quality Fix + CC-BY Catalog + UX Polish Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix 3 critical issues: (1) improve visual quality of generated assets by reducing color distortion in VariationEngine, (2) expand library with CC-BY original assets with attribution, (3) fix Studio thumbnail bug and declutter the gallery.

**Architecture:** VariationEngine rewritten to preserve original color relationships instead of raw index shifting. New CC-BY catalog mode stores original PNGs with attribution metadata, served alongside template variations. Gallery grid improved with better card sizing, category section headers, and consistent background colors.

**Tech Stack:** TypeScript, Svelte 5, sharp, existing pipeline

---

### Task 1: Fix VariationEngine — Preserve Color Harmony

The current `colorShift` does raw palette index offset (`index + 10`), which jumps across unrelated color regions producing garish results. Fix: only apply subtle, harmonious variations.

**Files:**
- Modify: `packages/core/src/templates/VariationEngine.ts`
- Modify: `packages/core/src/templates/VariationEngine.test.ts`

- [ ] **Step 1: Rewrite VariationEngine with subtle variations**

Read current file, then replace `randomVariation` to be much more conservative:

```typescript
// Key changes:
// 1. colorShift: offset 1-5 instead of 10-80 (subtle palette neighbor shift)
// 2. Remove hueRotate entirely (causes garish R↔G↔B swaps)
// 3. brightnessShift: only ±1 (not ±2)
// 4. Mirror: keep at 50% (this is fine, doesn't affect color)
// 5. NEW: "original" mode — 40% chance of NO color change at all

static randomVariation(pixels: Uint8Array<ArrayBuffer>, width: number, height: number, rng: IRNG): Uint8Array<ArrayBuffer> {
  let result: Uint8Array<ArrayBuffer> = Uint8Array.from(pixels);

  // 50% chance: mirror horizontally
  if (rng.next() > 0.5) {
    result = VariationEngine.mirror(result, width, height);
  }

  // 40% chance: keep original colors (best quality)
  if (rng.next() < 0.4) return result;

  // 40% chance: subtle brightness shift only
  if (rng.next() < 0.5) {
    return VariationEngine.brightnessShift(result, rng.pick([-1, 1]));
  }

  // 20% chance: small color shift (1-4 indices)
  return VariationEngine.colorShift(result, width * height, rng.range(1, 4));
}
```

- [ ] **Step 2: Update tests, run, commit**

```bash
cd packages/core && pnpm vitest run src/templates/VariationEngine.test.ts && pnpm build
git commit -am "fix(core): reduce VariationEngine color distortion — preserve original palette harmony"
```

---

### Task 2: Fix Studio Thumbnail Click Bug

**Files:**
- Modify: `packages/web/src/lib/components/Studio/StudioOverlay.svelte`

The variation thumbnails (`<img class="var-thumb">`) have no onclick handler. Clicking should apply that variation's seed to the main canvas.

- [ ] **Step 1: Read current StudioOverlay.svelte and add onclick to variation thumbnails**

Change the variations section from:
```svelte
{#each studio.variations as thumb}
  <img src={thumb} alt="variation" style="image-rendering: pixelated;" class="var-thumb" />
{/each}
```
to:
```svelte
{#each studio.variations as thumb, i}
  <img src={thumb} alt="variation {i}"
    style="image-rendering: pixelated; cursor: pointer;"
    class="var-thumb"
    onclick={() => {
      // Set the main canvas to show this variation
      if (canvasEl) {
        const img = new Image();
        img.onload = () => {
          const ctx2d = canvasEl.getContext('2d');
          if (ctx2d) {
            ctx2d.clearRect(0, 0, canvasEl.width, canvasEl.height);
            ctx2d.drawImage(img, 0, 0, canvasEl.width, canvasEl.height);
          }
        };
        img.src = thumb;
      }
    }}
    role="button"
    tabindex="0"
  />
{/each}
```

- [ ] **Step 2: Build and commit**

```bash
cd packages/web && pnpm build
git commit -am "fix(web): make Studio variation thumbnails clickable — shows selected variation on main canvas"
```

---

### Task 3: Declutter Gallery — Better Card Sizing + Dark Background + Category Labels

**Files:**
- Modify: `packages/web/src/lib/components/Explore/AssetCard.svelte`
- Modify: `packages/web/src/lib/components/Explore/AssetGrid.svelte`

Problems: cards are too small, backgrounds clash, no visual grouping.

- [ ] **Step 1: Fix AssetCard — dark consistent background, larger minimum size**

Read current AssetCard.svelte and update styles:

```css
.card {
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  background: #0d0d1a;  /* Consistent dark bg instead of glass-bg */
  border: 1px solid rgba(255,255,255,0.04);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
.card:hover {
  transform: scale(1.03);
  box-shadow: 0 0 20px rgba(233, 69, 96, 0.15);
  border-color: rgba(233, 69, 96, 0.2);
}
.card img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  padding: 8px;  /* Add padding so sprites don't touch edges */
}
```

- [ ] **Step 2: Fix AssetGrid — larger cards, better spacing**

Update grid CSS:

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));  /* Was 100px — too small */
  gap: 8px;
  padding: 8px 24px 24px;
}
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));  /* Was 120px */
    gap: 10px;
    padding: 8px 32px 32px;
  }
}
```

- [ ] **Step 3: Build and commit**

```bash
cd packages/web && pnpm build
git commit -am "fix(web): declutter gallery — larger cards, dark backgrounds, padded sprites"
```

---

### Task 4: CC-BY Catalog System — Store Originals with Attribution

**Files:**
- Create: `tools/asset-collector/catalog-collector.ts`
- Create: `packages/core/src/templates/CatalogEntry.ts`
- Modify: `tools/asset-collector/sources/opengameart.ts` (extract license + author info)

The catalog stores original CC-BY sprites as PNGs with attribution metadata. These are NOT modified — served as-is with proper credits.

- [ ] **Step 1: Define CatalogEntry type**

```typescript
// packages/core/src/templates/CatalogEntry.ts
export interface CatalogEntry {
  id: string;
  category: string;
  size: number;
  license: 'CC0' | 'CC-BY-3.0' | 'CC-BY-4.0' | 'CC-BY-SA-3.0' | 'CC-BY-SA-4.0';
  author: string;
  sourceUrl: string;
  sourceName: string;  // 'OpenGameArt', 'Kenney', etc.
  thumbnail: string;   // base64 data URL or path
}
```

Add to core exports.

- [ ] **Step 2: Update OGA collector to extract license + author**

In `tools/asset-collector/sources/opengameart.ts`, modify the art page parser to also extract:
- License type (CC0, CC-BY, CC-BY-SA from the license image/text)
- Author name (from the page's author field)
- Source URL (the art page URL)

Yield these along with the buffer:
```typescript
yield { buffer, filename, license, author, sourceUrl };
```

Update the `AssetSource` interface to support optional metadata.

- [ ] **Step 3: Create catalog-collector.ts**

Similar to template-collector but:
- Accepts CC-BY (not just CC0)
- Stores original PNG (not palette-remapped) as base64 in a JSON catalog
- Includes attribution metadata per entry
- Output: `data/catalog/{category}.json` — array of CatalogEntry

```bash
pnpm catalog-collect --categories weapon,character --sources opengameart --limit 200
```

- [ ] **Step 4: Commit**

```bash
git add packages/core/src/templates/CatalogEntry.ts tools/asset-collector/catalog-collector.ts
git commit -m "feat(catalog): add CC-BY catalog collector with attribution metadata"
```

---

### Task 5: Integrate Catalog into Web Gallery

**Files:**
- Modify: `packages/web/src/lib/stores/explore.svelte.ts` (add catalog entries)
- Modify: `packages/web/src/lib/components/Explore/AssetCard.svelte` (show attribution badge)
- Modify: `packages/web/src/lib/components/Explore/AssetGrid.svelte` (load catalog on mount)

- [ ] **Step 1: Extend AssetEntry to support catalog items**

Add to explore.svelte.ts `AssetEntry`:
```typescript
export interface AssetEntry {
  id: string;
  category: string;
  seed: number;
  params: Record<string, unknown>;
  thumbnail: string;
  generator: IGenerator | null;  // null for catalog items
  // Catalog fields (optional):
  license?: string;
  author?: string;
  sourceUrl?: string;
  isCatalog?: boolean;
}
```

- [ ] **Step 2: Show attribution badge on catalog cards**

In AssetCard.svelte, add a small badge for catalog items:
```svelte
{#if asset.isCatalog}
  <div class="attribution">
    <span class="license-badge">{asset.license}</span>
    <span class="author">by {asset.author}</span>
  </div>
{/if}
```

Style it as a subtle bottom bar on the card.

- [ ] **Step 3: Load catalog JSON on mount and mix with generated assets**

In AssetGrid, fetch `/catalog/{category}.json` for each category and merge catalog entries with generated entries. Catalog entries appear first (higher quality), generated variations fill in.

- [ ] **Step 4: Build and commit**

```bash
cd packages/web && pnpm build
git commit -am "feat(web): integrate CC-BY catalog with attribution badges in gallery"
```

---

### Task 6: Mass Collection + Manifest Rebuild + Visual Verification

- [ ] **Step 1: Run OGA template collection for all categories**

```bash
for cat in weapon character creature building terrain nature armor item vfx ui equipment props; do
  pnpm collect-templates --categories $cat --sources opengameart --limit 500
done
```

- [ ] **Step 2: Run catalog collection (CC-BY)**

```bash
pnpm catalog-collect --categories weapon,character,creature,building,terrain,nature,armor,item --sources opengameart --limit 300
```

- [ ] **Step 3: Rebuild manifest**

```bash
pnpm build-manifest
```

- [ ] **Step 4: Build and run**

```bash
pnpm build && pnpm dev
```

- [ ] **Step 5: Verify in browser**

Checklist:
- Assets look like real pixel art (not garish colors)
- Cards have consistent dark backgrounds with padding
- Category filter shows 10+ per category
- Studio thumbnails are clickable
- CC-BY items show attribution badge
- Load More works

- [ ] **Step 6: Commit all data + code**

```bash
git add -A && git commit -m "data: mass collection + quality fix + catalog integration"
```
