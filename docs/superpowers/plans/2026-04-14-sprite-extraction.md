# Auto Sprite Extraction Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add automatic sprite extraction to the pack collector: detect background color, extract individual sprites via connected component analysis, save both original spritesheet + extracted sprites per pack. Tested & verified on 4 different spritesheet types.

**Architecture:** New `sprite-extractor.ts` module handles background detection + connected component labeling + bounding box extraction. Pack collector calls it for each image >128px. Extracted sprites saved to `{pack}/sprites/` subfolder. Pack detail overlay shows both original files and extracted individual sprites.

**Tech Stack:** TypeScript, sharp, existing pack-collector.ts

---

### Task 1: Sprite Extractor Module

**Files:**
- Create: `tools/asset-collector/sprite-extractor.ts`

The tested algorithm, cleaned up as a reusable module.

- [ ] **Step 1: Implement sprite-extractor.ts**

```typescript
// tools/asset-collector/sprite-extractor.ts
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

export interface ExtractedSprite {
  filename: string;
  w: number;
  h: number;
}

/**
 * Extract individual sprites from a spritesheet image.
 * Uses connected component analysis with automatic background detection.
 * 
 * @param inputPath - Path to source PNG
 * @param outputDir - Directory to save extracted sprite PNGs
 * @param maxSprites - Maximum sprites to extract (default 200)
 * @returns Array of extracted sprite info
 */
export async function extractSprites(
  inputPath: string,
  outputDir: string,
  maxSprites = 200,
): Promise<ExtractedSprite[]> {
  const meta = await sharp(inputPath).metadata();
  const w = meta.width ?? 0;
  const h = meta.height ?? 0;
  if (w < 32 || h < 32) return []; // Too small to be a spritesheet

  const raw = await sharp(inputPath).ensureAlpha().raw().toBuffer();

  // Step 1: Detect background — most common color (quantized to 8-level buckets)
  const colorCounts = new Map<string, number>();
  for (let i = 0; i < raw.length; i += 4) {
    if (raw[i + 3]! < 30) continue; // Skip transparent
    const key = `${Math.round(raw[i]! / 8) * 8},${Math.round(raw[i + 1]! / 8) * 8},${Math.round(raw[i + 2]! / 8) * 8}`;
    colorCounts.set(key, (colorCounts.get(key) ?? 0) + 1);
  }

  const sorted = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]);
  // Use top 1-2 colors as background (handles checkerboard patterns)
  const bgColors = sorted
    .slice(0, 2)
    .filter(([_, n]) => n > w * h * 0.05)
    .map(([c]) => c.split(',').map(Number));

  if (bgColors.length === 0) return []; // Can't detect background

  // Step 2: Build foreground mask
  const TOLERANCE = 15;
  const mask = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const r = raw[i]!, g = raw[i + 1]!, b = raw[i + 2]!, a = raw[i + 3]!;
      if (a < 30) continue;
      let isBg = false;
      for (const bg of bgColors) {
        if (Math.abs(r - bg[0]!) < TOLERANCE && Math.abs(g - bg[1]!) < TOLERANCE && Math.abs(b - bg[2]!) < TOLERANCE) {
          isBg = true;
          break;
        }
      }
      if (!isBg) mask[y * w + x] = 1;
    }
  }

  // Step 3: Connected component labeling (8-connectivity flood fill)
  const labels = new Int32Array(w * h);
  let nextLabel = 1;

  function floodFill(sx: number, sy: number, label: number): number {
    const stack = [sx, sy];
    let count = 0;
    while (stack.length > 0) {
      const cy = stack.pop()!;
      const cx = stack.pop()!;
      if (cx < 0 || cx >= w || cy < 0 || cy >= h) continue;
      const idx = cy * w + cx;
      if (mask[idx] === 0 || labels[idx] !== 0) continue;
      labels[idx] = label;
      count++;
      stack.push(cx + 1, cy, cx - 1, cy, cx, cy + 1, cx, cy - 1);
      stack.push(cx + 1, cy + 1, cx - 1, cy - 1, cx + 1, cy - 1, cx - 1, cy + 1);
    }
    return count;
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (mask[y * w + x] === 1 && labels[y * w + x] === 0) {
        floodFill(x, y, nextLabel++);
      }
    }
  }

  // Step 4: Extract bounding boxes
  const boxes = new Map<number, { minX: number; minY: number; maxX: number; maxY: number; pixels: number }>();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const label = labels[y * w + x];
      if (label === 0) continue;
      const b = boxes.get(label) ?? { minX: w, minY: h, maxX: 0, maxY: 0, pixels: 0 };
      if (x < b.minX) b.minX = x;
      if (x > b.maxX) b.maxX = x;
      if (y < b.minY) b.minY = y;
      if (y > b.maxY) b.maxY = y;
      b.pixels++;
      boxes.set(label, b);
    }
  }

  // Step 5: Filter and save valid sprites
  fs.mkdirSync(outputDir, { recursive: true });
  const results: ExtractedSprite[] = [];

  for (const [label, box] of boxes) {
    if (results.length >= maxSprites) break;
    const bw = box.maxX - box.minX + 1;
    const bh = box.maxY - box.minY + 1;

    // Filter out noise, text labels, and oversized components
    if (bw < 6 || bh < 6) continue;
    if (box.pixels < 16) continue;
    if (bw / bh > 6 || bh / bw > 6) continue; // Extreme aspect = text
    if (bw > w * 0.8 && bh > h * 0.8) continue; // Too large

    // Create sprite with transparent background
    const spriteData = Buffer.alloc(bw * bh * 4);
    for (let sy = 0; sy < bh; sy++) {
      for (let sx = 0; sx < bw; sx++) {
        const srcX = box.minX + sx;
        const srcY = box.minY + sy;
        const srcIdx = (srcY * w + srcX) * 4;
        const dstIdx = (sy * bw + sx) * 4;
        if (labels[srcY * w + srcX] === label) {
          spriteData[dstIdx] = raw[srcIdx]!;
          spriteData[dstIdx + 1] = raw[srcIdx + 1]!;
          spriteData[dstIdx + 2] = raw[srcIdx + 2]!;
          spriteData[dstIdx + 3] = 255;
        }
      }
    }

    const filename = `sprite_${results.length}_${bw}x${bh}.png`;
    await sharp(spriteData, { raw: { width: bw, height: bh, channels: 4 } })
      .png()
      .toFile(path.join(outputDir, filename));

    results.push({ filename, w: bw, h: bh });
  }

  return results;
}
```

- [ ] **Step 2: Commit**

```bash
git add tools/asset-collector/sprite-extractor.ts
git commit -m "feat(collector): add sprite extractor — connected component analysis with auto bg detection"
```

---

### Task 2: Integrate Extractor into Pack Collector

**Files:**
- Modify: `tools/asset-collector/pack-collector.ts`

After saving original PNGs to the pack folder, run sprite extractor on each image >128px. Save extracted sprites to `{pack}/sprites/` subfolder. Add sprite info to pack meta.json.

- [ ] **Step 1: Update pack-collector.ts**

Read current file. Add these changes:

1. Import extractor:
```typescript
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';
```

2. Add `sprites` field to PackMeta interface:
```typescript
interface PackMeta {
  // ... existing fields ...
  sprites: Array<{ filename: string; w: number; h: number }>;
}
```

3. After saving original files, add extraction step:
```typescript
// After writing all original PNGs to packDir:
const sprites: ExtractedSprite[] = [];
const spritesDir = path.join(packDir, 'sprites');
for (const file of files) {
  const filePath = path.join(packDir, file.name);
  // Only extract from images large enough to be spritesheets
  if (file.w > 128 || file.h > 128) {
    const extracted = await extractSprites(filePath, spritesDir, 100);
    sprites.push(...extracted);
  }
}

// Add to meta
meta.sprites = sprites;
```

4. Initialize `sprites: []` in the meta object.

- [ ] **Step 2: Commit**

```bash
git add tools/asset-collector/pack-collector.ts
git commit -m "feat(collector): integrate sprite extraction into pack collection pipeline"
```

---

### Task 3: Update Web UI — Show Extracted Sprites in Pack Detail

**Files:**
- Modify: `packages/web/src/lib/stores/assets.svelte.ts` (add sprites to PackEntry)
- Modify: `packages/web/src/lib/components/Explore/PackDetail.svelte` (show sprites section)

- [ ] **Step 1: Add sprites to PackEntry**

Read `assets.svelte.ts`. Add to `PackEntry` interface:
```typescript
sprites: Array<{ filename: string; w: number; h: number }>;
```

- [ ] **Step 2: Add sprites section to PackDetail**

Read `PackDetail.svelte`. After the original files grid, add a new section:

```svelte
{#if store.selectedPack?.sprites && store.selectedPack.sprites.length > 0}
  <div class="section-divider">
    <h3>Extracted Sprites ({store.selectedPack.sprites.length})</h3>
    <p class="hint">Individual sprites auto-extracted with transparent backgrounds. Ready to use.</p>
  </div>
  <div class="sprites-grid">
    {#each store.selectedPack.sprites as sprite}
      <div class="sprite-card">
        <img
          src="/assets/packs/{store.selectedPack.id}/sprites/{sprite.filename}"
          alt={sprite.filename}
          loading="lazy"
          style="image-rendering: pixelated;"
        />
        <div class="sprite-info">{sprite.w}×{sprite.h}</div>
        <a
          href="/assets/packs/{store.selectedPack.id}/sprites/{sprite.filename}"
          download={sprite.filename}
          class="sprite-download"
        >↓</a>
      </div>
    {/each}
  </div>
{/if}
```

Add CSS:
```css
.section-divider {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--glass-border);
}
.section-divider h3 { color: var(--accent); font-size: 14px; font-weight: 500; }
.hint { font-size: 11px; color: var(--text-muted); margin-top: 4px; }
.sprites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
  gap: 6px;
  margin-top: 12px;
  max-height: 300px;
  overflow-y: auto;
}
.sprite-card {
  position: relative;
  aspect-ratio: 1;
  background: var(--bg-deep);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}
.sprite-card img { max-width: 100%; max-height: 100%; object-fit: contain; }
.sprite-info {
  position: absolute;
  bottom: 2px;
  right: 2px;
  font-size: 7px;
  color: var(--text-muted);
}
.sprite-download {
  position: absolute;
  top: 2px;
  right: 2px;
  font-size: 10px;
  color: var(--accent);
  text-decoration: none;
  opacity: 0;
  transition: opacity var(--transition-fast);
}
.sprite-card:hover .sprite-download { opacity: 1; }
```

- [ ] **Step 3: Build**

```bash
cd packages/web && pnpm build
```

- [ ] **Step 4: Commit**

```bash
git add packages/web/src/
git commit -m "feat(web): show extracted sprites in pack detail with download buttons"
```

---

### Task 4: Re-collect Packs with Sprite Extraction + Verify

- [ ] **Step 1: Clear existing packs**

```bash
rm -rf packages/web/static/assets/packs/*
rm -rf packages/web/static/assets/index/*
```

- [ ] **Step 2: Collect with extraction enabled**

```bash
pnpm collect-assets --search weapon,character,creature,building,terrain,nature,item,armor --limit 30
```

- [ ] **Step 3: Check extracted sprites**

```bash
# Count packs with sprites
for pack in packages/web/static/assets/packs/pack_*/; do
  sprites=$(ls "$pack/sprites/"*.png 2>/dev/null | wc -l)
  if [ "$sprites" -gt 0 ]; then
    title=$(python3 -c "import json; print(json.load(open('${pack}meta.json'))['title'])" 2>/dev/null)
    echo "  $title: $sprites sprites extracted"
  fi
done
```

- [ ] **Step 4: Build and run**

```bash
pnpm build && pnpm dev
```

- [ ] **Step 5: Verify in browser**

Checklist:
- Pack cards show as before
- Click a pack with spritesheets → detail shows "Original Files" section
- Below original files: "Extracted Sprites (N)" section
- Individual sprites shown in grid with transparent backgrounds
- Each sprite has download button on hover
- Sprites are clean (no background color, proper bounds)

- [ ] **Step 6: Commit data**

```bash
git add -A
git commit -m "data: re-collect packs with auto sprite extraction"
```
