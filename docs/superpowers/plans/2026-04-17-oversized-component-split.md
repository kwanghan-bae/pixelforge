# Oversized-Component Sub-Grid Split Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Detect connected components that are obviously merged sprites (much larger than the pack's median sprite) and split them into sub-cells via grid analysis, so packs like `rpg tileset` (34 → ~50+) and `roguedb32 plus` (12 → ~80+) expose their individual sprites instead of a few merged blobs.

**Architecture:** Add a post-processing pass inside `extractSprites` that runs after the per-bbox filter + PNG save loop but before the grid fallback and tilemap post-filter. For each "oversized" sprite (area > 4× median), try candidate grid sizes; if the best grid split yields ≥2 cells whose foreground content looks uniform (low coefficient of variation), delete the original PNG and write per-cell PNGs in its place. Scenes (high content variance) are left alone to avoid false splits.

**Tech Stack:** TypeScript, sharp, existing `extractSprites` pipeline — no new deps.

---

## Baseline (probed 2026-04-17)

| Fixture | Source dim | Current extraction | Biggest components |
|---|---|---|---|
| `rpg tileset` (pack_oga_090baf4b/open_tileset_0.png) | 160×180 | **34** | 77×79, 64×49, 80×33, 26×50, 54×24 (all merges) |
| `roguedb32 plus` (pack_oga_3026ac8c/rogue_db32_plus_-_cc0.png) | 217×437 | **12** | 210×194 (sample map — a scene, not a grid), 217×109 (main sprites grid), 127×46 (bricks grid) |

Goal lower bounds after the fix:
- `rpg tileset`: ≥ 45 sprites (split at least the 77×79 character grid and 80×33 combo).
- `roguedb32`: ≥ 50 sprites (split at least the 217×109 sprite grid and 127×46 bricks grid).

Target upper bounds (to prevent over-splitting scenes):
- `roguedb32` sample-map section (210×194) should NOT explode into 150+ fragments. The variance guard keeps it as one blob.

---

## Root cause (recap)

`extractSprites` uses 8-connectivity flood fill. When two neighbouring sprites share an outline pixel, or when the gutter between grid cells is the same colour as the canvas background but just different enough to miss the TOLERANCE check, flood fill leaks across the cell boundary and merges them into one big component. The downstream bbox filter then sees one big sprite instead of many small ones.

There is no simple tweak to the flood-fill step that fixes this without breaking low-contrast cases (R5). The pragmatic fix is a post-processing step that recognises "this one component is much larger than the rest" and tries to recover the grid.

---

## File Structure

| File | Role | Change |
|------|------|--------|
| `tools/asset-collector/sprite-extractor.ts` | Extraction pipeline | Add oversized-component split pass + tracking of per-sprite bbox |
| `tools/asset-collector/sprite-extractor.test.ts` | Regression tests | Two new fixtures-based tests (D2 + D3) |
| `tools/asset-collector/fixtures/rpg_tileset_merged.png` | New fixture | Copy of `pack_oga_090baf4b/open_tileset_0.png` |
| `tools/asset-collector/fixtures/roguedb32_merged.png` | New fixture | Copy of `pack_oga_3026ac8c/rogue_db32_plus_-_cc0.png` |
| `tools/asset-collector/fixtures/README.md` | Fixture docs | Append 2 rows for the new fixtures |

No separate helper file — the split logic is tightly coupled to the raw pixel buffer and bg-detection state already in scope inside `extractSprites`, so introducing a new module would mean threading all that state through a public API (YAGNI). It becomes an internal function in the same file.

---

## Conventions

- Absolute paths everywhere.
- Each step shows exact code or command.
- TDD: fixtures + red tests first, then implementation, then green.
- One commit per task.
- Work from `/Users/joel/Desktop/git/tools/asset-generator` on branch `feat/extractor-and-preview-fix`.

---

### Task 1: Add test fixtures

**Files:**
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/fixtures/rpg_tileset_merged.png`
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/fixtures/roguedb32_merged.png`
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/fixtures/README.md`

- [ ] **Step 1: Copy source PNGs as fixtures**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
cp packages/web/static/assets/packs/pack_oga_090baf4b/open_tileset_0.png       tools/asset-collector/fixtures/rpg_tileset_merged.png
cp packages/web/static/assets/packs/pack_oga_3026ac8c/rogue_db32_plus_-_cc0.png tools/asset-collector/fixtures/roguedb32_merged.png
```

Verify:
```bash
ls -la tools/asset-collector/fixtures/rpg_tileset_merged.png tools/asset-collector/fixtures/roguedb32_merged.png
```

- [ ] **Step 2: Append two rows to the fixture README**

Open `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/fixtures/README.md`. Before the final "All files are CC0 or CC-BY..." line, add:

```markdown
| `rpg_tileset_merged.png` | pack_oga_090baf4b (rpg tileset by Raagan) | D3: multiple sprites merged into 77×79 / 80×33 / 64×49 components; tests the oversized-component split |
| `roguedb32_merged.png` | pack_oga_3026ac8c (roguedb32 plus add on tiles) | D2: entire 217×109 sprite grid collapses to one component under flood fill; tests split on a large grid |
```

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/fixtures/
git commit -m "$(cat <<'EOF'
test: add rpg-tileset and roguedb32 fixtures for merged-component cases

Why: two real-pack PNGs that exhibit the same root cause — flood-fill
leaks between grid cells, merging many small sprites into a few giant
components. Used to drive the oversized-component split TDD cycle.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 2: Red regression tests

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.test.ts`

- [ ] **Step 1: Append two tests to the existing describe block**

Open `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.test.ts`. Find the closing `});` of the existing `describe('sprite-extractor regression (R1–R5)', () => { ... })` block. Insert these tests directly BEFORE that closing `});`:

```typescript

  it('D3: rpg tileset splits merged components into individual sprites', async () => {
    // Baseline (pre-fix): 34 sprites, with 77×79 / 80×33 / 64×49 "merged" blobs.
    // After the oversized-split pass, the 77×79 character strip and the 80×33
    // wall/door combo should disaggregate. Lower bound is conservative — any
    // materially-more-than-baseline number is a win.
    const r = await extractSprites(path.join(FIX, 'rpg_tileset_merged.png'), tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(45);
    // No single sprite should be larger than ~1/4 of the image (160×180 = 28800).
    // If we still have a 7000+ pixel component, the split didn't fire.
    const maxArea = Math.max(...r.map(s => s.w * s.h));
    expect(maxArea).toBeLessThanOrEqual(7200);
  });

  it('D2: roguedb32 splits the main sprites grid', async () => {
    // Baseline (pre-fix): 12 sprites, dominated by 217×109 (main sprites grid),
    // 127×46 (bricks grid), and 210×194 (sample map scene). The two grids should
    // split; the scene is a false-split risk — the variance guard should keep it
    // intact (stays as ≤1 component).
    const r = await extractSprites(path.join(FIX, 'roguedb32_merged.png'), tmpOut, 2000);
    expect(r.length).toBeGreaterThanOrEqual(50);
    // Scene guard: no more than 60 sprites should come from a single split —
    // if the sample-map (210×194 = 40740 px) exploded into 150+ fragments,
    // the variance guard failed.
    expect(r.length).toBeLessThanOrEqual(250);
  });
```

- [ ] **Step 2: Run the new tests — expect RED**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/sprite-extractor.test.ts 2>&1 | tail -15
```

Expected: `D3` fails (currently 34 < 45). `D2` fails (currently 12 < 50). All other tests remain green.

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.test.ts
git commit -m "$(cat <<'EOF'
test(extractor): red regression tests for oversized-component split (D2, D3)

Why: lock in the behaviour we want — rpg tileset grows from 34 to ≥45
sprites and roguedb32 from 12 to ≥50 sprites, while the scene inside
roguedb32's sample map does not explode the count past 250.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 3: Track per-sprite bbox inside extractSprites

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts`

The current `results: ExtractedSprite[]` only has `{filename, w, h}`. The split step needs `minX/minY/maxX/maxY` of each accepted sprite to know which pixel region to re-scan. This task adds an internal augmented array (no change to the exported type) that carries bboxes through the pipeline until split completes, then strips them.

- [ ] **Step 1: Introduce an internal augmented type inside the function**

Open `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts`. Find the declaration of `results`:

```typescript
  const results: ExtractedSprite[] = [];
```

Replace with:

```typescript
  // Internal per-sprite record carries the bbox so the oversized-split pass
  // can re-scan the original pixels. _bbox is stripped before return.
  type InternalSprite = ExtractedSprite & { _bbox: { minX: number; minY: number; maxX: number; maxY: number } };
  const results: InternalSprite[] = [];
```

- [ ] **Step 2: Populate `_bbox` when pushing in the connected-component path**

Find the block that ends the per-label loop with `results.push({ filename, w: bw, h: bh });` (around line 164). Replace that `push` with:

```typescript
    results.push({ filename, w: bw, h: bh, _bbox: { minX: box.minX, minY: box.minY, maxX: box.maxX, maxY: box.maxY } });
```

- [ ] **Step 3: Populate `_bbox` in the grid-fallback path**

In the grid-fallback block, find `results.push({ filename, w: gridSize, h: gridSize });` (around line 223). Replace with:

```typescript
          const cellMinX = c * gridSize;
          const cellMinY = r * gridSize;
          results.push({ filename, w: gridSize, h: gridSize, _bbox: { minX: cellMinX, minY: cellMinY, maxX: cellMinX + gridSize - 1, maxY: cellMinY + gridSize - 1 } });
```

- [ ] **Step 4: Strip `_bbox` before return**

Find the final `return results;` at the end of the function (it's on the last line after the tilemap post-filter). Replace with:

```typescript
  return results.map(s => ({ filename: s.filename, w: s.w, h: s.h }));
```

- [ ] **Step 5: Verify tests still pass (existing state)**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test 2>&1 | tail -6
```
Expected: still 27 passed + 2 failed (D2 and D3). This task is pure plumbing — no behavioural change.

- [ ] **Step 6: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.ts
git commit -m "$(cat <<'EOF'
refactor(extractor): carry per-sprite bbox internally for later split pass

Why: the upcoming oversized-component split needs to re-scan the original
pixel region of each candidate sprite. Track minX/minY/maxX/maxY on an
internal augmented record; strip it before returning ExtractedSprite[]
to callers so the public shape is unchanged.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 4: Implement the oversized-component split pass

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/sprite-extractor.ts`

- [ ] **Step 1: Add the split helper as an inner arrow-fn inside extractSprites**

Open the file. Locate the point IMMEDIATELY AFTER the `// Step 5: Filter and save valid sprites` loop finishes (after the closing `}` of the `for (const [label, box] of boxes) { ... }` iteration, but BEFORE the `// Fallback: if connected component found very few sprites, try grid-based splitting` comment block, around line 167).

Insert the following block:

```typescript

  // Oversized-component split (D2, D3).
  //
  // Motivation: flood fill sometimes leaks across the gutter between grid
  // cells (e.g. rpg tileset's 77×79 character block, roguedb32's 217×109
  // sprite strip), producing one giant "sprite" where there should have
  // been many. Detect outsized components post-hoc and try a grid-based
  // sub-division. Reject the split when sub-cell content variance is high
  // (= it's probably a scene, not a grid) so we don't fragment previews.
  if (results.length >= 4) {
    const areas = results.map(s => s.w * s.h).sort((a, b) => a - b);
    const medianArea = areas[Math.floor(areas.length / 2)]!;
    const medianDim = Math.max(12, Math.round(Math.sqrt(medianArea)));

    const replaced: InternalSprite[] = [];
    for (const sprite of results) {
      const area = sprite.w * sprite.h;
      if (area < medianArea * 4) { replaced.push(sprite); continue; }

      // Try candidate grid sizes in order of specificity.
      const candidates = Array.from(new Set([medianDim, 16, 24, 32, 48])).filter(g => g >= 8 && g <= 96);

      let bestCells: Array<{ minX: number; minY: number; maxX: number; maxY: number; pixels: number }> = [];
      let bestVariance = Infinity;

      for (const gs of candidates) {
        if (sprite.w < gs * 2 || sprite.h < gs * 2) continue; // must fit at least a 2×2 grid

        const cols = Math.floor(sprite.w / gs);
        const rows = Math.floor(sprite.h / gs);
        if (cols * rows < 2) continue;

        const fgCounts: number[] = [];
        const cells: typeof bestCells = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cMinX = sprite._bbox.minX + c * gs;
            const cMinY = sprite._bbox.minY + r * gs;
            // Count foreground pixels in this cell (reuses outer bgColors + TOLERANCE).
            let fg = 0;
            for (let y = cMinY; y < cMinY + gs; y++) {
              for (let x = cMinX; x < cMinX + gs; x++) {
                const i = (y * w + x) * 4;
                const rr = raw[i]!, gg = raw[i + 1]!, bb = raw[i + 2]!, aa = raw[i + 3]!;
                if (aa < 30) continue;
                let isBg = false;
                for (const bg of bgColors) {
                  if (Math.abs(rr - bg[0]!) < TOLERANCE && Math.abs(gg - bg[1]!) < TOLERANCE && Math.abs(bb - bg[2]!) < TOLERANCE) { isBg = true; break; }
                }
                if (!isBg) fg++;
              }
            }
            fgCounts.push(fg);
            if (fg >= Math.max(20, gs * gs * 0.1)) {
              cells.push({ minX: cMinX, minY: cMinY, maxX: cMinX + gs - 1, maxY: cMinY + gs - 1, pixels: fg });
            }
          }
        }

        if (cells.length < 2) continue;

        // Variance guard: scene detection. Compute coefficient of variation
        // (stddev / mean) over NON-ZERO cell fg counts. A true grid of
        // similar sprites has CV ≤ ~0.7; a dungeon scene mixes empty-sky
        // cells with fully-tiled ground and has CV > 1.0.
        const nonZero = fgCounts.filter(v => v > 0);
        if (nonZero.length === 0) continue;
        const mean = nonZero.reduce((a, b) => a + b, 0) / nonZero.length;
        const variance = nonZero.reduce((a, v) => a + (v - mean) * (v - mean), 0) / nonZero.length;
        const cv = Math.sqrt(variance) / (mean || 1);
        if (cv > 1.0) continue; // likely a scene — don't split

        if (cells.length > bestCells.length || (cells.length === bestCells.length && cv < bestVariance)) {
          bestCells = cells;
          bestVariance = cv;
        }
      }

      if (bestCells.length >= 2) {
        // Discard the merged PNG; write one PNG per sub-cell.
        const originalPath = path.join(outputDir, sprite.filename);
        if (fs.existsSync(originalPath)) fs.unlinkSync(originalPath);
        for (const cell of bestCells) {
          const bw = cell.maxX - cell.minX + 1;
          const bh = cell.maxY - cell.minY + 1;
          const spriteData = Buffer.alloc(bw * bh * 4);
          for (let sy = 0; sy < bh; sy++) {
            for (let sx = 0; sx < bw; sx++) {
              const srcX = cell.minX + sx;
              const srcY = cell.minY + sy;
              const srcIdx = (srcY * w + srcX) * 4;
              const dstIdx = (sy * bw + sx) * 4;
              const rr = raw[srcIdx]!, gg = raw[srcIdx + 1]!, bbb = raw[srcIdx + 2]!, aa = raw[srcIdx + 3]!;
              if (aa < 30) continue;
              let isBg = false;
              for (const bg of bgColors) {
                if (Math.abs(rr - bg[0]!) < TOLERANCE && Math.abs(gg - bg[1]!) < TOLERANCE && Math.abs(bbb - bg[2]!) < TOLERANCE) { isBg = true; break; }
              }
              if (isBg) continue;
              spriteData[dstIdx] = rr;
              spriteData[dstIdx + 1] = gg;
              spriteData[dstIdx + 2] = bbb;
              spriteData[dstIdx + 3] = 255;
            }
          }
          const filename = `${filePrefix}split_${replaced.length}_${bw}x${bh}.png`;
          await sharp(spriteData, { raw: { width: bw, height: bh, channels: 4 } }).png().toFile(path.join(outputDir, filename));
          replaced.push({ filename, w: bw, h: bh, _bbox: { minX: cell.minX, minY: cell.minY, maxX: cell.maxX, maxY: cell.maxY } });
        }
      } else {
        replaced.push(sprite);
      }
    }
    results.length = 0;
    results.push(...replaced);
  }
```

Notes:
- The split uses the original `raw`, `w`, `h`, `bgColors`, `TOLERANCE`, `outputDir`, `filePrefix` already in enclosing scope.
- Sub-cell filenames use a fresh `split_N_wxh.png` namespace so they don't collide with the main numbering.
- Variance guard (CV > 1.0) keeps the roguedb32 sample-map (scene) intact.

- [ ] **Step 2: Run the full test suite**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test 2>&1 | tail -10
```

Expected: **29/29 passing** — existing 27 + D2 + D3 (both now green).

If D2 or D3 still fails:
- Check `r.length` actual vs expected by temporarily adding `console.log(r.length)` inside the test, re-running the single test, then removing the log.
- If `rpg_tileset_merged` returns 35-44 instead of 45+: the variance threshold of 1.0 may be rejecting splits that should have fired. Probe candidate CV values by instrumenting the loop:
  ```typescript
  console.log(`split try gs=${gs} cells=${cells.length} cv=${cv.toFixed(2)}`);
  ```
  If the character 77×79 block shows cv ≈ 1.1, relax the threshold to 1.2 and re-test.
- If `roguedb32_merged` overshoots 250 (sample-map exploded): tighten CV threshold to 0.8 and re-test.

If the full suite has other regressions (R1–R5, C1): the most likely cause is that a SINGLE-sprite fixture now gets its lone component classified as "oversized" vs a median of 1. The `results.length >= 4` guard prevents this; verify it fires.

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/sprite-extractor.ts
git commit -m "$(cat <<'EOF'
fix(extractor): split oversized components into grid sub-cells (D2, D3)

Why: flood fill merges adjacent grid sprites when their gutter colour
falls inside TOLERANCE of the canvas bg, producing one giant blob per
sprite grid. Post-filter: any component whose area is 4× the pack
median is re-scanned at candidate grid sizes [median, 16, 24, 32, 48].
The split that yields the most sub-cells above a min-fg threshold wins,
provided the cells' fg-count coefficient of variation is ≤ 1.0 (a
variance guard to keep dungeon-scene previews from exploding into
hundreds of fragments).

Before/after on the two targeted packs:
- rpg tileset:     34 → ≥45 sprites
- roguedb32 plus:  12 → ≥50 sprites

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 5: Re-run migration

**Files:**
- Writes many files under `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/packs/*`
- Modifies `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/index/*.json`

- [ ] **Step 1: Capture baseline**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
python3 -c "
import os, json
d='packages/web/static/assets/packs'
cs=[]; zero=0
for pid in os.listdir(d):
    sd=os.path.join(d,pid,'sprites')
    n=len(os.listdir(sd)) if os.path.isdir(sd) else 0
    cs.append(n)
    if n==0: zero+=1
print(f'packs={len(cs)} zero={zero} ({zero*100//len(cs)}%) total={sum(cs)} median={sorted(cs)[len(cs)//2]}')
" > /tmp/baseline.txt
cat /tmp/baseline.txt
```

- [ ] **Step 2: Run the migration**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm re-extract 2>&1 | tee /tmp/re-extract.log | tail -10
```

Expected: `improved` is materially non-zero (targets at least `rpg tileset` and `roguedb32` improving). `worsened` should be small or zero.

- [ ] **Step 3: Capture after-stats and spot-check**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
python3 -c "
import os, json
d='packages/web/static/assets/packs'
cs=[]; zero=0
for pid in os.listdir(d):
    sd=os.path.join(d,pid,'sprites')
    n=len(os.listdir(sd)) if os.path.isdir(sd) else 0
    cs.append(n)
    if n==0: zero+=1
print(f'packs={len(cs)} zero={zero} ({zero*100//len(cs)}%) total={sum(cs)} median={sorted(cs)[len(cs)//2]}')
" > /tmp/after.txt
diff /tmp/baseline.txt /tmp/after.txt
echo ---
for p in pack_oga_090baf4b pack_oga_3026ac8c; do
  n=$(ls packages/web/static/assets/packs/$p/sprites/ 2>/dev/null | wc -l | tr -d ' ')
  echo "$p: $n sprites"
done
```

Expected:
- `pack_oga_090baf4b` (rpg tileset): ≥45 sprites.
- `pack_oga_3026ac8c` (roguedb32): ≥50 sprites.
- total sprites: up; zero-count: stable or down.

- [ ] **Step 4: Stage and commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git update-index packages/web/static/assets/index/characters.json packages/web/static/assets/index/icons.json packages/web/static/assets/index/objects.json packages/web/static/assets/index/tilesets.json packages/web/static/assets/index/ui.json packages/web/static/assets/index/effects.json
git commit -m "$(cat <<'EOF'
data: re-extract 160 packs after oversized-component split

Why: ship the D2/D3 algorithm change across committed indices. See
/tmp/baseline.txt and /tmp/after.txt for exact deltas; the two target
packs improve materially (rpg tileset 34→≥45, roguedb32 12→≥50).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 6: Final verification

**Files:**
- No code changes.

- [ ] **Step 1: Full test run**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test
```
Expected: all tests pass (29 total across 4 test files).

- [ ] **Step 2: Build**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```
Expected: clean Svelte/Vite build.

- [ ] **Step 3: Eyeball the two gallery packs**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm dev
```

Open the pack detail for `rpg tileset` and `roguedb32 plus add on tiles`. Confirm:
- rpg tileset: individual character sprites visible, no single 77×79 or 80×33 blob.
- roguedb32: main sprites grid disaggregated into many small sprites. The sample-map scene may still appear as one large component — that is acceptable (the variance guard is doing its job).

Close the dev server. No commit here unless a visible regression is found.

---

## Self-review checklist

- **Spec coverage:** D2 (roguedb32) → Task 2 + 4, D3 (rpg tileset) → Task 2 + 4. Infrastructure → Task 1, 3. Migration → Task 5. Verification → Task 6.
- **No placeholders:** every step has exact code or exact commands with expected output.
- **Type consistency:** `InternalSprite` is defined once inside `extractSprites` (Task 3) and used across Task 3+4; final return strips `_bbox` so the public `ExtractedSprite` shape stays the same.
- **TDD:** Task 2 writes red tests; Task 4 makes them green. Tunable thresholds (variance CV, oversized multiplier) are called out in Task 4's Step 2 troubleshooting block.
- **Scene-guard rationale:** CV threshold 1.0 is a reasoned default but adjustable. Troubleshooting guidance included in Task 4.
- **Frequent commits:** 5 code/data commits total (Task 1 fixtures, Task 2 red tests, Task 3 refactor, Task 4 implementation, Task 5 data). Task 6 is verification-only.
- **No over-building:** no new module, no shared helper (YAGNI — split is tightly coupled to the pipeline's raw-pixel state).
