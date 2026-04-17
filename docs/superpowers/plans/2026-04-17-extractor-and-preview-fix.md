# Sprite Extractor + Preview Fix Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Raise sprite-extraction coverage (currently 35% of packs extract zero sprites) and stop gallery thumbnails from misrepresenting pack contents, without re-crawling OpenGameArt.

**Architecture:** Fix `sprite-extractor.ts` — the pipeline's 5 failure modes (bg-detection threshold, tilemap post-filter, 32px min, `sample` skip, low-contrast tolerance) — and `pack-collector.ts` — the 128px gate and the og:image-first preview strategy. Ship a one-shot `re-extract.ts` script that re-runs extraction and regenerates previews over existing packs, so we do not re-crawl. TDD: every fix ships with a failing regression test using real pack images as fixtures.

**Tech Stack:** TypeScript, sharp (raw pixel ops), vitest (existing test runner), node:fs/path/crypto.

---

## Root Causes (evidence from probe run 2026-04-17)

| # | Root cause | Evidence | Cases broken |
|---|---|---|---|
| R1 | `sprite-extractor.ts:55` rejects images where no single 8-bucket color exceeds 5% of pixels (`filter(([_, n]) => n > w*h*0.05)`). | `mountain_landscape_23.png` top color is 2.1% → `bgColors.length===0` → early `return []`. | Realistic landscapes, multi-hue art |
| R2 | `sprite-extractor.ts:232-247` deletes all results when >60% share one size. Designed for brick walls, but icon sheets have many same-sized tiles. | `equipment_8x8.png`: 46 valid components, 86% at 8×8 → killed. `symbols_8x8.png`: 52 valid, 75% same → killed. | Icon grids, uniform tilesets |
| R3 | `sprite-extractor.ts:39` rejects images `<32px`. | `DungeonItems.png` 16×16, `potion_3.png` 26×42 skipped entirely. | Single small sprites |
| R4 | `sprite-extractor.ts:32` has `'sample'` in SKIP_PATTERNS. | `henrysoftware-sampler-cc0.png` legitimate file skipped. | Any filename containing `sample` |
| R5 | `sprite-extractor.ts:61` fixed TOLERANCE=15 + top-2 colors-as-bg absorbs low-contrast silhouette art into background. | `tileset_32_0.png`: bg colors `(48,48,56)+(64,72,72)` both picked, near-black silhouettes collapse to bg, fg drops to 1.1%, single giant component survives. | Dark-on-dark silhouette tilesets |
| R6 | `pack-collector.ts:178` gates extraction on `file.w > 128 \|\| file.h > 128`. | 128×128 minimal tilesets never attempted. | Compact tilesets, single-image packs ≤128px |
| R7 | `pack-collector.ts:154-171` prefers OGA's `og:image` as preview. The og:image is often a usage mockup, not a raw file. | `pack_oga_1b44676c` preview = town scene; files = fontlarge, characters, things, dead, basictiles. | Most packs — systemic UX bug |

---

## File Structure

| File | Role | Change |
|------|------|--------|
| `tools/asset-collector/sprite-extractor.ts` | Spritesheet → individual sprite extraction | Core logic fixes (R1–R5) |
| `tools/asset-collector/pack-collector.ts` | OGA crawler + pack saver | Gate removal (R6), preview strategy (R7) |
| `tools/asset-collector/sprite-extractor.test.ts` | Regression tests (NEW) | TDD for R1–R5 |
| `tools/asset-collector/fixtures/` | Real-pack PNGs for tests (NEW) | Deterministic test data |
| `tools/asset-collector/re-extract.ts` | One-shot migration (NEW) | Re-extract sprites + rebuild preview over existing 160 packs |
| `package.json` | Project scripts | Add `test` script + vitest devDep |

---

## Conventions used throughout this plan

- Absolute paths everywhere.
- Every code step shows full replacement text; no "and similar" abbreviation.
- TDD: red test → implementation → green → commit.
- Commits are one-per-task. Co-author trailer uses the repo's existing format.
- Test commands run from repo root: `/Users/joel/Desktop/git/tools/asset-generator`.

---

### Task 1: Bootstrap test infrastructure

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/package.json`
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/fixtures/README.md`
- Create: fixture PNGs (copied from existing packs — no network)

- [ ] **Step 1: Add vitest as devDep and `test` script**

Open `/Users/joel/Desktop/git/tools/asset-generator/package.json`. Replace the `scripts` block and `devDependencies` block:

```json
  "scripts": {
    "dev": "pnpm --filter @pixelforge/web dev",
    "preview": "pnpm --filter @pixelforge/web preview",
    "build": "pnpm --filter @pixelforge/web build",
    "collect-assets": "tsx tools/asset-collector/pack-collector.ts",
    "re-extract": "tsx tools/asset-collector/re-extract.ts",
    "test": "vitest run",
    "lint": "eslint 'packages/*/src/**/*.ts'",
    "lint:fix": "eslint 'packages/*/src/**/*.ts' --fix",
    "format": "prettier --write 'packages/*/src/**/*.ts'",
    "clean": "pnpm -r exec rm -rf dist",
    "r2-sync": "tsx tools/r2-sync.ts"
  },
  "devDependencies": {
    "prettier": "^3.4.0",
    "sharp": "^0.34.5",
    "tsx": "^4.19.2",
    "typescript": "^5.7.0",
    "vitest": "^4.1.4",
    "wrangler": "^4.82.2"
  },
```

Run:
```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm install
```
Expected: vitest installed into root `node_modules`. No errors.

- [ ] **Step 2: Copy fixture PNGs from existing packs**

Run:
```bash
cd /Users/joel/Desktop/git/tools/asset-generator
mkdir -p tools/asset-collector/fixtures
cp packages/web/static/assets/packs/pack_oga_a9540c08/mountain_landscape_23.png  tools/asset-collector/fixtures/landscape_512.png
cp packages/web/static/assets/packs/pack_oga_904ecfb7/equipment_8x8.png           tools/asset-collector/fixtures/icons_equipment.png
cp packages/web/static/assets/packs/pack_oga_904ecfb7/symbols_8x8.png             tools/asset-collector/fixtures/icons_symbols.png
cp packages/web/static/assets/packs/pack_oga_4f69e055/tileset_32_0.png            tools/asset-collector/fixtures/silhouette_tileset.png
cp packages/web/static/assets/packs/pack_oga_4f69e055/background_32.png           tools/asset-collector/fixtures/gradient_bg.png
cp packages/web/static/assets/packs/pack_oga_1b44676c/characters_1.png            tools/asset-collector/fixtures/tiny16_characters.png
cp packages/web/static/assets/packs/pack_oga_1b44676c/fontlarge.png               tools/asset-collector/fixtures/tiny16_font.png
```
Expected: all 7 files exist. Verify:
```bash
ls -la tools/asset-collector/fixtures/
```

- [ ] **Step 3: Write fixture README**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/fixtures/README.md`:

```markdown
# Sprite Extractor Test Fixtures

Real PNGs from previously collected OGA packs. Used as regression inputs for `sprite-extractor.test.ts`.

| File | Source pack | What it tests |
|---|---|---|
| `landscape_512.png` | pack_oga_a9540c08 (2d-lost-garden) | R1: no-dominant-bg-color fallback |
| `icons_equipment.png` | pack_oga_904ecfb7 (8x8-icons-and-symbols) | R2: icon-grid not killed by tilemap filter |
| `icons_symbols.png` | pack_oga_904ecfb7 | R2 (second input) |
| `silhouette_tileset.png` | pack_oga_4f69e055 (minimal-sidescroller-tileset) | R5: low-contrast tolerance |
| `gradient_bg.png` | pack_oga_4f69e055 | R5 (negative control — truly no sprites) |
| `tiny16_characters.png` | pack_oga_1b44676c | happy-path regression |
| `tiny16_font.png` | pack_oga_1b44676c | happy-path: font rows should not crash |

All files are CC0 or CC-BY per their pack `meta.json`.
```

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add package.json pnpm-lock.yaml tools/asset-collector/fixtures/
git commit -m "$(cat <<'EOF'
test: add vitest script and sprite-extractor fixtures

Why: set up infrastructure for TDD-driven sprite-extractor fixes —
seven representative real-pack PNGs cover every known failure mode
plus a happy path.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 2: Write red regression tests for R1–R5

**Files:**
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.test.ts`

- [ ] **Step 1: Write the full test file**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.test.ts`:

```typescript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { extractSprites } from './sprite-extractor.js';

const FIX = path.resolve(__dirname, 'fixtures');
let tmpOut: string;

beforeEach(() => {
  tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), 'spr-test-'));
});
afterEach(() => {
  fs.rmSync(tmpOut, { recursive: true, force: true });
});

describe('sprite-extractor regression (R1–R5)', () => {
  it('R1: landscape without dominant bg color still extracts sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'landscape_512.png'), tmpOut, 500);
    // 32x32 tileset with trees/rocks/fire/grass → expect at least a handful.
    expect(r.length).toBeGreaterThanOrEqual(10);
  });

  it('R2a: 8x8 icon grid is preserved, not killed as a tilemap', async () => {
    const r = await extractSprites(path.join(FIX, 'icons_equipment.png'), tmpOut, 500);
    // ~30+ distinct equipment icons on the page.
    expect(r.length).toBeGreaterThanOrEqual(20);
  });

  it('R2b: 8x8 symbols grid is preserved', async () => {
    const r = await extractSprites(path.join(FIX, 'icons_symbols.png'), tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(20);
  });

  it('R3: 16x16 minimum accepts small tiles', async () => {
    // Synthesize a 24x24 image with one 10x10 sprite — exercises min-size path.
    const sharp = (await import('sharp')).default;
    const raw = Buffer.alloc(24 * 24 * 4, 0);
    // Fill bg (white) everywhere
    for (let i = 0; i < raw.length; i += 4) { raw[i]=255; raw[i+1]=255; raw[i+2]=255; raw[i+3]=255; }
    // Draw a 10x10 red block at (7,7)
    for (let y = 7; y < 17; y++) for (let x = 7; x < 17; x++) {
      const o = (y * 24 + x) * 4;
      raw[o]=200; raw[o+1]=40; raw[o+2]=40; raw[o+3]=255;
    }
    const small = path.join(tmpOut, 'small.png');
    await sharp(raw, { raw: { width: 24, height: 24, channels: 4 } }).png().toFile(small);
    const r = await extractSprites(small, tmpOut, 50);
    expect(r.length).toBe(1);
    expect(r[0]!.w).toBe(10);
    expect(r[0]!.h).toBe(10);
  });

  it('R4: filename containing "sample" is NOT skipped by default', async () => {
    // Re-use equipment fixture but rename on copy.
    const sampled = path.join(tmpOut, 'my-sampler-pack.png');
    fs.copyFileSync(path.join(FIX, 'icons_equipment.png'), sampled);
    const r = await extractSprites(sampled, tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(10);
  });

  it('R4: filename containing "preview" IS still skipped', async () => {
    const preview = path.join(tmpOut, 'thing-preview.png');
    fs.copyFileSync(path.join(FIX, 'icons_equipment.png'), preview);
    const r = await extractSprites(preview, tmpOut, 500);
    expect(r.length).toBe(0);
  });

  it('R5: low-contrast silhouette tileset yields multiple sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'silhouette_tileset.png'), tmpOut, 500);
    // Visible objects: gate, arches, lamp, moon, platforms = at least 4 distinct shapes.
    expect(r.length).toBeGreaterThanOrEqual(4);
  });

  it('negative control: gradient background returns no sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'gradient_bg.png'), tmpOut, 500);
    expect(r.length).toBe(0);
  });

  it('happy path: tiny16 character sheet still extracts many sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'tiny16_characters.png'), tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(20);
  });
});
```

- [ ] **Step 2: Run the tests and confirm they FAIL in the expected way**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/sprite-extractor.test.ts
```
Expected: R1, R2a, R2b, R3, R4 (first), R5 fail. The two "IS skipped" + "happy path" + gradient cases should already pass. Capture the failure counts — they prove the baseline.

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.test.ts
git commit -m "$(cat <<'EOF'
test(extractor): add failing regression tests for R1–R5

Why: lock in the concrete behaviour we want before touching the
extractor. Each test maps 1:1 to a root cause documented in the
extractor-and-preview-fix plan.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 3: Fix R1 — bg detection fallback when no dominant color

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts:51-58`

- [ ] **Step 1: Replace bg detection block**

Locate the existing block (currently lines 51–58):

```typescript
  const sorted = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]);
  // Use top 1-2 colors as background (handles checkerboard patterns)
  const bgColors = sorted
    .slice(0, 2)
    .filter(([_, n]) => n > w * h * 0.05)
    .map(([c]) => c.split(',').map(Number));

  if (bgColors.length === 0) return []; // Can't detect background
```

Replace with:

```typescript
  const sorted = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]);
  // Use top 1-2 colors as background (handles checkerboard patterns).
  // Threshold scales: prefer ≥5%, but fall back to top color if nothing is that dominant
  // so that high-variety landscapes (R1) still get a usable bg anchor.
  let bgColors = sorted
    .slice(0, 2)
    .filter(([_, n]) => n > w * h * 0.05)
    .map(([c]) => c.split(',').map(Number));

  if (bgColors.length === 0 && sorted.length > 0) {
    // Check if the image has meaningful transparency — if so, transparent IS the bg
    // and we don't need a color-based background at all.
    let alphaPixels = 0;
    for (let i = 3; i < raw.length; i += 4) if (raw[i]! < 30) alphaPixels++;
    const hasTransparentBg = alphaPixels > w * h * 0.1;
    if (hasTransparentBg) {
      bgColors = []; // proceed with alpha-only segmentation below
    } else {
      bgColors = [sorted[0]![0].split(',').map(Number)]; // single top color
    }
  }
```

- [ ] **Step 2: Allow the foreground-mask loop to proceed when `bgColors` is empty**

The current mask-building loop (lines 60–77) already handles `bgColors.length === 0` correctly — it sets `isBg=false` for every non-transparent pixel — but we need to make sure we don't early-return. Locate the existing guard (the line that was `if (bgColors.length === 0) return [];`). We removed it above. Verify no other early-return exists between bg-detection and mask-building.

- [ ] **Step 3: Run R1 test**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/sprite-extractor.test.ts -t R1
```
Expected: R1 passes. R2a/b/R3/R4/R5 still fail.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.ts
git commit -m "$(cat <<'EOF'
fix(extractor): R1 — landscape bg detection falls back to top color or alpha

Why: realistic tilesets like 2d-lost-garden have no single color above the
5% threshold, causing bgColors to be empty and the extractor to early-return.
Fall back to the top color, or to alpha-only segmentation when the image has
meaningful transparency.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 4: Fix R2 — tilemap post-filter misfires on icon grids

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts:231-248`

- [ ] **Step 1: Replace post-filter**

Locate the existing block (currently lines 231–248):

```typescript
  // Post-filter: if >60% of sprites are the same size, it's likely a repetitive tilemap (bricks etc.)
  if (results.length > 10) {
    const sizeCounts = new Map<string, number>();
    for (const s of results) {
      const key = `${s.w}x${s.h}`;
      sizeCounts.set(key, (sizeCounts.get(key) ?? 0) + 1);
    }
    const maxSameSize = Math.max(...sizeCounts.values());
    if (maxSameSize / results.length > 0.6) {
      // Repetitive tiles — likely a tilemap scene, not a spritesheet
      // Clean up saved files
      for (const s of results) {
        const filePath = path.join(outputDir, s.filename);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      }
      return [];
    }
  }
```

Replace with:

```typescript
  // Post-filter: repetitive-tilemap heuristic.
  //
  // Intent: reject brick-wall / checkerboard scenes where most components are
  // the same-sized ~16px filler block.
  //
  // Regression (R2): icon grids are also "same size" (8×8, 16×16) but have many
  // components, often >30. Those are legitimate — the more components we see,
  // the more confidence the page is actually an icon sheet, not a wall.
  //
  // Rule: only discard when same-size dominance exceeds 60% AND the total count
  // is in the "wall" range (10–29). 30+ same-sized items = icon pack, keep.
  if (results.length >= 10 && results.length < 30) {
    const sizeCounts = new Map<string, number>();
    for (const s of results) {
      const key = `${s.w}x${s.h}`;
      sizeCounts.set(key, (sizeCounts.get(key) ?? 0) + 1);
    }
    const maxSameSize = Math.max(...sizeCounts.values());
    if (maxSameSize / results.length > 0.6) {
      for (const s of results) {
        const filePath = path.join(outputDir, s.filename);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      }
      return [];
    }
  }
```

- [ ] **Step 2: Run R2 tests**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/sprite-extractor.test.ts -t R2
```
Expected: R2a and R2b pass.

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.ts
git commit -m "$(cat <<'EOF'
fix(extractor): R2 — tilemap post-filter no longer nukes icon grids

Why: the same-size>60% rule was designed to reject brick-wall scenes (10–20
uniform components) but it also killed legitimate icon sheets with 30+
uniform 8×8 icons. Scope the filter to the 10–29 range; anything denser is
an icon pack by construction.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 5: Fix R3 — relax the hard 32px minimum

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts:36-39`

- [ ] **Step 1: Lower the minimum size**

Locate:

```typescript
  const meta = await sharp(inputPath).metadata();
  const w = meta.width ?? 0;
  const h = meta.height ?? 0;
  if (w < 32 || h < 32) return []; // Too small to be a spritesheet
```

Replace with:

```typescript
  const meta = await sharp(inputPath).metadata();
  const w = meta.width ?? 0;
  const h = meta.height ?? 0;
  // 16×16 is a legitimate pixel-art sprite size (single items, tile samples).
  // Smaller than 16 is almost always a UI badge we don't want.
  if (w < 16 || h < 16) return [];
```

- [ ] **Step 2: Run R3 test**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/sprite-extractor.test.ts -t R3
```
Expected: R3 passes.

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.ts
git commit -m "$(cat <<'EOF'
fix(extractor): R3 — accept images down to 16x16

Why: single-item packs (potion, dungeon items) are often 16×16 or slightly
larger. The 32×32 floor excluded all of them from extraction.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 6: Fix R4 — remove `sample` from SKIP_PATTERNS

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts:27-34`

- [ ] **Step 1: Edit SKIP_PATTERNS**

Locate:

```typescript
  const SKIP_PATTERNS = [
    'sample', 'preview', 'mockup', 'screenshot', 'example', 'demo',
    'scene', 'bump', 'grayscale', 'heightmap', 'normal_map',
    'cover', 'banner', 'logo', 'icon_preview', 'thumb',
    'labeled', 'watermark', 'credit', 'licence', 'license',
  ];
```

Replace with:

```typescript
  // Filenames that almost always indicate usage shots, not raw spritesheets.
  // `sample` was removed (false-positives on "sampler" packs — R4).
  // `example` and `demo` kept — they consistently indicate mockups on OGA.
  const SKIP_PATTERNS = [
    'preview', 'mockup', 'screenshot', 'example', 'demo',
    'scene', 'bump', 'grayscale', 'heightmap', 'normal_map',
    'cover', 'banner', 'logo', 'icon_preview', 'thumb',
    'labeled', 'watermark', 'credit', 'licence', 'license',
  ];
```

- [ ] **Step 2: Run R4 tests**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/sprite-extractor.test.ts -t R4
```
Expected: both R4 cases pass (sample-named accepted, preview-named still skipped).

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.ts
git commit -m "$(cat <<'EOF'
fix(extractor): R4 — drop 'sample' from SKIP_PATTERNS

Why: 'sample' was matching legitimate filenames like
henrysoftware-sampler-cc0.png. 'preview', 'mockup', 'screenshot',
'example', 'demo' still cover the actual usage-shot cases.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 7: Fix R5 — adaptive tolerance for low-contrast silhouette art

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts:51-78`

- [ ] **Step 1: Make TOLERANCE adaptive to inter-bg-color distance**

Currently the code picks TOP-2 colors as bg with fixed TOLERANCE=15. When both top colors are already close (both dark), TOLERANCE balloons the effective bg region and swallows foreground. Fix: use one bg color when top-2 are similar, and tighten TOLERANCE proportionally.

Locate the block (currently lines 51–76):

```typescript
  const sorted = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]);
  // Use top 1-2 colors as background (handles checkerboard patterns).
  // Threshold scales: prefer ≥5%, but fall back to top color if nothing is that dominant
  // so that high-variety landscapes (R1) still get a usable bg anchor.
  let bgColors = sorted
    .slice(0, 2)
    .filter(([_, n]) => n > w * h * 0.05)
    .map(([c]) => c.split(',').map(Number));

  if (bgColors.length === 0 && sorted.length > 0) {
    // Check if the image has meaningful transparency — if so, transparent IS the bg
    // and we don't need a color-based background at all.
    let alphaPixels = 0;
    for (let i = 3; i < raw.length; i += 4) if (raw[i]! < 30) alphaPixels++;
    const hasTransparentBg = alphaPixels > w * h * 0.1;
    if (hasTransparentBg) {
      bgColors = []; // proceed with alpha-only segmentation below
    } else {
      bgColors = [sorted[0]![0].split(',').map(Number)]; // single top color
    }
  }

  // Step 2: Build foreground mask
  const TOLERANCE = 15;
```

Replace with:

```typescript
  const sorted = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]);
  let bgColors = sorted
    .slice(0, 2)
    .filter(([_, n]) => n > w * h * 0.05)
    .map(([c]) => c.split(',').map(Number));

  if (bgColors.length === 0 && sorted.length > 0) {
    let alphaPixels = 0;
    for (let i = 3; i < raw.length; i += 4) if (raw[i]! < 30) alphaPixels++;
    const hasTransparentBg = alphaPixels > w * h * 0.1;
    if (hasTransparentBg) {
      bgColors = [];
    } else {
      bgColors = [sorted[0]![0].split(',').map(Number)];
    }
  }

  // R5: when top-2 bg colors are close (dark-on-dark silhouettes), collapse to
  // one bg color and tighten tolerance so we don't absorb near-black foreground.
  let TOLERANCE = 15;
  if (bgColors.length === 2) {
    const [a, b] = bgColors;
    const dist = Math.max(Math.abs(a![0]! - b![0]!), Math.abs(a![1]! - b![1]!), Math.abs(a![2]! - b![2]!));
    if (dist <= 24) {
      bgColors = [a!];
      TOLERANCE = 8;
    }
  }
```

Note: `TOLERANCE` was previously `const`; it is now `let` so we can reassign it. The later use on line 70 inside the mask-building loop will pick up the new value.

- [ ] **Step 2: Run R5 test**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/sprite-extractor.test.ts -t R5
```
Expected: R5 passes.

- [ ] **Step 3: Run the FULL test suite to catch regressions**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test
```
Expected: all tests pass — R1–R5, both R4 variants, happy-path, gradient negative control, plus the original sprite-parser and dedup tests.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.ts
git commit -m "$(cat <<'EOF'
fix(extractor): R5 — adaptive tolerance for dark-on-dark silhouettes

Why: when top-2 bg colors are close (as in minimal-sidescroller-tileset,
both ~dark grey), the fixed TOLERANCE=15 widens effective bg until it
absorbs near-black foreground silhouettes. Detect that case and fall
back to a single bg color with TOLERANCE=8.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 8: Fix R6 — drop the 128px gate in pack-collector

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts:173-184`

- [ ] **Step 1: Remove the size gate**

Locate:

```typescript
  // Extract sprites from images large enough to be spritesheets
  const sprites: ExtractedSprite[] = [];
  const spritesDir = path.join(packDir, 'sprites');
  for (const file of files) {
    const filePath = path.join(packDir, file.name);
    if (file.w > 128 || file.h > 128) {
      try {
        const extracted = await extractSprites(filePath, spritesDir, 100);
        sprites.push(...extracted);
      } catch { /* skip failed extractions */ }
    }
  }
```

Replace with:

```typescript
  // Attempt extraction on every file. sprite-extractor.ts itself decides what
  // is too small or skippable (R3, R4). The 128px gate here was over-filtering.
  const sprites: ExtractedSprite[] = [];
  const spritesDir = path.join(packDir, 'sprites');
  for (const file of files) {
    const filePath = path.join(packDir, file.name);
    try {
      const extracted = await extractSprites(filePath, spritesDir, 100);
      sprites.push(...extracted);
    } catch { /* skip failed extractions */ }
  }
```

- [ ] **Step 2: Commit (no new test — covered by extractor tests)**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/pack-collector.ts
git commit -m "$(cat <<'EOF'
fix(collector): R6 — drop the 128px gate before extraction

Why: every image ≤128px was skipped before extractSprites could even see
it, losing compact tilesets and single-item packs. Let the extractor's
own 16px floor (R3) make the call.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 9: Fix R7 — preview prefers real files, og:image only as fallback

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts:153-171`

- [ ] **Step 1: Add a helper to pick the best file for preview**

At the top of `pack-collector.ts`, directly after the `extractOgImage` function (around line 106), add:

```typescript
function pickPreviewSource(files: Array<{ name: string; w: number; h: number }>): string | null {
  // Prefer the largest raw image that isn't obviously a font/text-only sheet.
  // Fonts: wide and short (aspect > 4) AND name contains 'font'.
  const ranked = [...files]
    .filter(f => !(f.name.toLowerCase().includes('font') && f.w / Math.max(f.h, 1) > 4))
    .sort((a, b) => (b.w * b.h) - (a.w * a.h));
  return ranked[0]?.name ?? files[0]?.name ?? null;
}
```

- [ ] **Step 2: Rewrite preview selection in `savePack`**

Locate (currently lines 153–171):

```typescript
  // Generate preview: prefer OGA's og:image, fall back to first file
  try {
    let previewBuffer: Buffer | null = null;
    if (ogPreviewUrl) {
      try {
        const res = await fetch(ogPreviewUrl);
        if (res.ok) previewBuffer = Buffer.from(await res.arrayBuffer());
      } catch { /* fall back */ }
    }
    if (!previewBuffer) {
      previewBuffer = fs.readFileSync(path.join(packDir, files[0]!.name));
    }
    await sharp(previewBuffer)
      .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(packDir, 'preview.png'));
  } catch {
    // If preview fails, still save the pack
  }
```

Replace with:

```typescript
  // Generate preview.
  //
  // Previously we preferred OGA's og:image, but that's often a usage mockup
  // the author made — it doesn't represent what the pack actually contains
  // (R7). Now: prefer the largest real file; use og:image only as a last
  // resort when no file is large enough to look like a preview.
  try {
    let previewBuffer: Buffer | null = null;
    const previewFile = pickPreviewSource(files);
    if (previewFile) {
      try {
        previewBuffer = fs.readFileSync(path.join(packDir, previewFile));
      } catch { /* fall through to og:image */ }
    }
    if (!previewBuffer && ogPreviewUrl) {
      try {
        const res = await fetch(ogPreviewUrl);
        if (res.ok) previewBuffer = Buffer.from(await res.arrayBuffer());
      } catch { /* no preview */ }
    }
    if (previewBuffer) {
      await sharp(previewBuffer)
        .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(path.join(packDir, 'preview.png'));
    }
  } catch {
    // If preview fails, still save the pack
  }
```

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/pack-collector.ts
git commit -m "$(cat <<'EOF'
fix(collector): R7 — preview uses the largest real file, og:image as fallback

Why: OGA's og:image is typically a usage mockup the author made, not a
picture of the files inside the pack. Users clicked a town-scene thumbnail
expecting a town scene and got font sheets instead. Prefer the biggest
non-font file; fall back to og:image only if we have no usable file.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 10: Write the `re-extract.ts` migration script

**Files:**
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/re-extract.ts`

Purpose: iterate over existing `packages/web/static/assets/packs/*`, clear `sprites/`, re-run `extractSprites` on every file, rewrite `preview.png` using the new strategy, update `meta.json`'s `sprites` field. No network; no new packs.

- [ ] **Step 1: Write the script**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/re-extract.ts`:

```typescript
// tools/asset-collector/re-extract.ts
// One-shot migration: re-run sprite extraction and rebuild previews on every
// existing pack using the current (post-fix) logic. No network I/O.
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';

const PACKS_DIR = path.resolve('packages/web/static/assets/packs');
const INDEX_DIR = path.resolve('packages/web/static/assets/index');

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
  sprites: Array<{ filename: string; w: number; h: number }>;
}

function pickPreviewSource(files: Array<{ name: string; w: number; h: number }>): string | null {
  const ranked = [...files]
    .filter(f => !(f.name.toLowerCase().includes('font') && f.w / Math.max(f.h, 1) > 4))
    .sort((a, b) => (b.w * b.h) - (a.w * a.h));
  return ranked[0]?.name ?? files[0]?.name ?? null;
}

async function reExtractPack(packId: string): Promise<{ id: string; before: number; after: number } | null> {
  const packDir = path.join(PACKS_DIR, packId);
  const metaPath = path.join(packDir, 'meta.json');
  if (!fs.existsSync(metaPath)) return null;

  const meta: PackMeta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
  const spritesDir = path.join(packDir, 'sprites');
  const before = fs.existsSync(spritesDir) ? fs.readdirSync(spritesDir).length : 0;

  // Clear previous sprites
  if (fs.existsSync(spritesDir)) fs.rmSync(spritesDir, { recursive: true });

  // Re-extract on every file
  const sprites: ExtractedSprite[] = [];
  for (const file of meta.files) {
    const filePath = path.join(packDir, file.name);
    if (!fs.existsSync(filePath)) continue;
    try {
      const extracted = await extractSprites(filePath, spritesDir, 100);
      sprites.push(...extracted);
    } catch { /* skip */ }
  }

  // Rebuild preview using new strategy — real file first, existing og:image fallback
  const previewFile = pickPreviewSource(meta.files);
  const previewOut = path.join(packDir, 'preview.png');
  try {
    let srcBuf: Buffer | null = null;
    if (previewFile) {
      const p = path.join(packDir, previewFile);
      if (fs.existsSync(p)) srcBuf = fs.readFileSync(p);
    }
    if (!srcBuf && fs.existsSync(previewOut)) {
      // Keep whatever preview.png existed — it was the OGA og:image downloaded before.
      // But we only keep it if no file was usable. Re-saving with resize ensures 280x280.
      srcBuf = fs.readFileSync(previewOut);
    }
    if (srcBuf) {
      await sharp(srcBuf)
        .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(previewOut);
    }
  } catch { /* keep old preview if anything went wrong */ }

  // Persist updated meta
  meta.sprites = sprites;
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));

  return { id: packId, before, after: sprites.length };
}

async function rebuildIndices(): Promise<void> {
  // Walk every pack, regroup by type, write indices with fresh meta.
  const allPacks: PackMeta[] = [];
  for (const packId of fs.readdirSync(PACKS_DIR)) {
    const metaPath = path.join(PACKS_DIR, packId, 'meta.json');
    if (!fs.existsSync(metaPath)) continue;
    try { allPacks.push(JSON.parse(fs.readFileSync(metaPath, 'utf-8'))); } catch { /* skip */ }
  }
  const byType: Record<string, PackMeta[]> = {};
  for (const p of allPacks) {
    (byType[p.type] ??= []).push(p);
  }
  for (const [type, packs] of Object.entries(byType)) {
    fs.writeFileSync(path.join(INDEX_DIR, `${type}.json`), JSON.stringify(packs));
    console.log(`  Index ${type}: ${packs.length} packs`);
  }
}

async function main() {
  const packIds = fs.readdirSync(PACKS_DIR).filter(n => fs.statSync(path.join(PACKS_DIR, n)).isDirectory());
  console.log(`Re-extracting ${packIds.length} packs...`);

  let improved = 0, worsened = 0, unchanged = 0;
  let totalBefore = 0, totalAfter = 0;
  let i = 0;

  for (const id of packIds) {
    i++;
    const r = await reExtractPack(id);
    if (!r) continue;
    totalBefore += r.before;
    totalAfter += r.after;
    if (r.after > r.before) improved++;
    else if (r.after < r.before) worsened++;
    else unchanged++;
    if (i % 20 === 0) {
      process.stdout.write(`  [${i}/${packIds.length}] improved=${improved} worsened=${worsened} unchanged=${unchanged}\n`);
    }
  }

  console.log(`\n=== Re-extract complete ===`);
  console.log(`  total sprites: ${totalBefore} → ${totalAfter} (${totalAfter - totalBefore >= 0 ? '+' : ''}${totalAfter - totalBefore})`);
  console.log(`  improved: ${improved}, worsened: ${worsened}, unchanged: ${unchanged}`);

  console.log(`\nRebuilding indices...`);
  await rebuildIndices();
}

main().catch(e => { console.error(e); process.exit(1); });
```

- [ ] **Step 2: Dry-run on a single pack first**

Before processing all 160 packs, run the script against a single known-bad pack to verify correctness. Adapt the script temporarily — easier: pick a pack ID and test `reExtractPack` by running via `tsx`:

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
tsx -e "import('./tools/asset-collector/re-extract.ts').then(async () => { /* noop */ });"
```

That won't work because `main()` runs on import. Instead, run the full script but check one pack's output right after. Run the full thing in the next step.

- [ ] **Step 3: Commit the script (without running it yet)**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/re-extract.ts
git commit -m "$(cat <<'EOF'
feat(collector): add re-extract migration script

Why: existing 160 packs have sprites extracted with the old logic. This
script re-runs extraction and rebuilds previews in place, so we don't
have to re-crawl OGA.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 11: Run the migration and capture before/after stats

**Files:**
- Writes many files under `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/packs/*`
- Modifies `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/index/*.json`

- [ ] **Step 1: Capture baseline sprite counts**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
python3 -c "
import os
d='packages/web/static/assets/packs'
cs=[len(os.listdir(os.path.join(d,p,'sprites'))) if os.path.isdir(os.path.join(d,p,'sprites')) else 0 for p in os.listdir(d)]
z=sum(1 for c in cs if c==0)
print(f'packs={len(cs)} zero={z} ({z*100//len(cs)}%) total_sprites={sum(cs)} median={sorted(cs)[len(cs)//2]}')
" > /tmp/baseline.txt
cat /tmp/baseline.txt
```
Expected format (approximate): `packs=160 zero=56 (35%) total_sprites=7904 median=20`.

- [ ] **Step 2: Run the migration**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm re-extract 2>&1 | tee /tmp/re-extract.log
```
Expected: the script prints progress every 20 packs and a summary at the end. Nothing should error out; "worsened" count should be very small (tilemap post-filter change can legitimately reduce some counts).

- [ ] **Step 3: Capture post-migration stats**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
python3 -c "
import os
d='packages/web/static/assets/packs'
cs=[len(os.listdir(os.path.join(d,p,'sprites'))) if os.path.isdir(os.path.join(d,p,'sprites')) else 0 for p in os.listdir(d)]
z=sum(1 for c in cs if c==0)
print(f'packs={len(cs)} zero={z} ({z*100//len(cs)}%) total_sprites={sum(cs)} median={sorted(cs)[len(cs)//2]}')
" > /tmp/after.txt
diff /tmp/baseline.txt /tmp/after.txt || true
```
Success criterion: `zero` drops materially (target: <20%), `total_sprites` increases.

- [ ] **Step 4: Spot-check the 3 cases from the plan**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
for p in pack_oga_a9540c08 pack_oga_904ecfb7 pack_oga_4f69e055 pack_oga_1b44676c; do
  n=$(ls packages/web/static/assets/packs/$p/sprites/ 2>/dev/null | wc -l | tr -d ' ')
  echo "$p: $n sprites"
done
```
Expected all four non-zero. `pack_oga_1b44676c` preview.png should now look like a sprite sheet, not a town scene — open it to confirm:
```bash
open packages/web/static/assets/packs/pack_oga_1b44676c/preview.png
```

- [ ] **Step 5: Commit the data changes**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add packages/web/static/assets/packs packages/web/static/assets/index
git commit -m "$(cat <<'EOF'
data: re-extract 160 packs with new extractor + preview logic

Why: apply R1–R7 fixes to every existing pack without re-crawling OGA.
Baseline → after: see /tmp/baseline.txt and /tmp/after.txt (recorded
during migration run).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 12: Final verification

**Files:**
- No code changes. Runs full regression.

- [ ] **Step 1: Run all tests**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test
```
Expected: all sprite-extractor, sprite-parser, dedup tests pass.

- [ ] **Step 2: Build the web app**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```
Expected: Svelte/Vite build succeeds; new pack data and previews are included in the static output.

- [ ] **Step 3: Eyeball the gallery**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm dev
```
Open `http://localhost:5173` (or whichever port Vite prints), click 캐릭터/타일셋/아이콘/오브젝트 tabs. For each of the three originally-failing packs (2d lost garden, 8x8 icons and symbols, minimal sidescroller tileset):
- thumbnail visibly represents the pack contents, not a mockup,
- "추출된 스프라이트" section has ≥1 sprite (0 is acceptable only for the gradient-background negative case).

Close the dev server. No commit here unless something visibly regressed.

---

## Self-review checklist

- **Spec coverage:** all seven root causes (R1–R7) → Tasks 3, 4, 5, 6, 7, 8, 9 respectively. Migration & verification → Tasks 10, 11, 12. Test harness → Tasks 1, 2.
- **Placeholder scan:** none — every step shows the code or command verbatim.
- **Type consistency:** `ExtractedSprite` used by both `extractSprites` and `re-extract.ts`; `PackMeta` shape mirrors the one already in `pack-collector.ts`; `pickPreviewSource` defined identically in both files (intentionally duplicated — the migration script is one-shot and the dup is cheaper than a shared module right now).
- **YAGNI:** no new abstractions beyond the migration script. `pickPreviewSource` duplication is fine for a one-shot migration; if we later need it in a third place, factor then, not now.
- **TDD:** every behavioural fix (R1–R5) has a failing test first. R6/R7 are plumbing visible through the extractor tests already + the migration spot-check.
- **Frequent commits:** one commit per task. 12 commits total.

---

## Deviations applied during execution

These are principled deviations from the literal plan above, each documented in the commit body that made the change.

**R2 (commit `09ab25b`):** The plan's simple `results.length < 30` upper bound was not sufficient because `gradient_bg.png` now produces 311 tiny components all at 100% same-size dominance (R1's bg fallback path admits them). The literal plan would let all 311 through, breaking the "negative control" test. Adopted an OR condition: `(isWallRange && dominance > 0.6) || (!isWallRange && dominance > 0.95)`. Near-perfect dominance at 30+ items flags noise fragments; icon packs top out around 87%, so legitimate packs are unaffected.

**R3 (commit `3545686`):** In addition to the 32→16 floor change, two supporting fixes were needed to make the R3 test pass:
1. Clamp quantized RGB values to [0, 255]. `Math.round(255/8)*8 = 256` was producing out-of-range color keys — a latent bug.
2. Only include the 2nd bg color when the top color's share is <80%. In high-dominance single-sprite-on-flat-bg images (R3 synthetic: 82.6% white + 17.4% red), the old code absorbed the sole sprite as "2nd background". R1 (2.1% top) hits the fallback path before this check; R2 (75–77%) and R5 (23%) stay under 80%, so unaffected.

**R5 (commit `63f8975`):** Threshold is `dist <= 24` (not strict `<`) because the fixture's two bg colors are at Chebyshev distance exactly 24 (`[48,48,56]` vs `[64,72,72]`). The code above reflects the corrected threshold.

---

## Follow-up discovered during final code review

**C1 — sprite filename collisions (commit `ae03b05`):** `extractSprites` named its output files using a per-call counter (`sprite_0`, `sprite_1`, …). Packs with multiple source images had later calls overwrite earlier calls' outputs on disk while the caller accumulated both arrays into `meta.sprites`. Added an optional `filePrefix` parameter to `extractSprites`; both callers now pass the sanitised source-file stem as prefix. Regression test `C1: multi-file extraction does not collide when filePrefix is used` locks the fix in. Second migration run (after the fix) rebuilds `meta.sprites` cleanly.

**I2 — font fixture coverage (commit `c513524`):** Added a happy-path test that `tiny16_font.png` extraction does not throw, so the fixture is no longer orphaned from the test suite.
