# Data Scale-up Implementation Plan (Phase F)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Grow the committed pack catalogue from 160 packs (8 categories, all with exactly 20 yielded) to ~400+ packs (20 categories) by querying the 12 unexplored search categories already defined in the collector, and harden the re-run behaviour so reruns never re-download packs that already exist on disk.

**Architecture:** No new source adapter. Extend the OGA collector's default `--search` list from 8 to 20 categories (using the pre-existing `CATEGORY_SEARCH_TERMS` map), add a pack-id-exists fast-path skip inside the per-art-page loop so rerun safety is visible and efficient, and upgrade progress logging with per-category `new / skipped-existing / skipped-visited` counts. Then execute the collector and the existing `re-extract` migration to normalize meta+indices across old and new packs.

**Tech Stack:** TypeScript, existing `tools/asset-collector/pack-collector.ts` + `re-extract.ts`. No new deps.

---

## Current baseline (probed 2026-04-17)

| Signal | Value |
|---|---|
| Committed packs | 160 |
| Search categories actually queried | 8 of 20 (`weapon, character, creature, building, terrain, nature, item, armor`) |
| Unexplored categories | 12 (`vfx, ui, equipment, props, vehicle, food, portrait, animation, dungeon, clothing, tool, decoration`) |
| Type distribution | characters 58, objects 46, tilesets 44, icons 10, effects 2, ui 0, backgrounds 0, fonts 0 |
| Per-category yield | 20/20 at limit=50 (every category hit its visited-cache limit — license filter drops ~60%) |
| Typical visited-pages per category | 30–62 |
| Dedup ledger | 1 SHA256 per downloaded file at `packages/web/static/assets/.dedup.json` |

---

## What already works for "already collected, skip next time"

The user's ask — "한번 긁어온건 알지않아?" — is already satisfied by three layers:

1. **`data/reference-rules/.visited/packs_<cat>.json`** — set of OGA art paths visited in prior runs; before scraping a page we check this set and `continue` if hit (`pack-collector.ts:250`).
2. **Content-hash dedup** — `Deduplicator` in `dedup.ts` keeps SHA256 of every file buffer; `isNew(buffer)` returns false on a byte-identical re-fetch (`pack-collector.ts:275`).
3. **Stable pack id** — `pack_oga_<md5(artPath)>` means every OGA page maps to the same directory on every run (`pack-collector.ts:285`).

**Gap:** if a NEW category search surfaces an art page that was already collected under a DIFFERENT category, the art page is not in THIS category's `visited.json` and the scraper will re-fetch the HTML, re-download files, and because `savePack` starts with `fs.rmSync(packDir, { recursive: true })`, it will DELETE the existing pack and recreate it. That wastes bandwidth and rewrites disk. T1 below closes that gap.

---

## File Structure

| File | Role | Change |
|---|---|---|
| `tools/asset-collector/pack-collector.ts` | OGA collector entry point | T1 pack-dir skip, T2 summary logging, T3 default search list |
| `tools/asset-collector/pack-collector.test.ts` | New test file for the small helper extracted in T1 | Create |
| `docs/superpowers/plans/2026-04-17-data-scaleup.md` | This plan | Created up-front |

No new runtime modules. No change to `re-extract.ts`, `sprite-extractor.ts`, `classify.ts` — those already have the right behaviour for whatever new packs the collector lands.

---

## Conventions

- Work from `/Users/joel/Desktop/git/tools/asset-generator` on branch `feat/extractor-and-preview-fix`.
- One commit per task.
- TDD for unit-testable changes (T1); the collector-run + re-extract (T4, T5) are operations, not code changes.
- Do NOT modify any other `.ts` file. The scope is the collector CLI, the run, and the data commit.

---

### Task 1: Skip re-downloading packs whose directory already exists

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts`
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.test.ts`

The current per-art-page loop (around line 248–294 in `pack-collector.ts`) fetches HTML, parses license/tags, downloads every file, then calls `savePack` which wipes `packDir` first. If the pack already exists (same `artPath` → same `packId`), we waste an HTTP GET of the art page + every file + the dedup check.

Fix: compute `packId` from the art path BEFORE any network I/O, and skip the whole loop body when the pack directory + its `meta.json` already exist.

Because `packId` derivation is a one-liner, extract it to a tiny pure helper so we can unit-test the skip decision without network.

- [ ] **Step 1: Write the failing test**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { packIdForArtPath, isPackAlreadyCollected } from './pack-collector.js';
import fs from 'fs';
import os from 'os';
import path from 'path';

describe('pack-collector helpers', () => {
  it('packIdForArtPath is deterministic', () => {
    const a = packIdForArtPath('/content/tiny-16-basic');
    const b = packIdForArtPath('/content/tiny-16-basic');
    expect(a).toBe(b);
    expect(a).toMatch(/^pack_oga_[0-9a-f]{8}$/);
  });

  it('packIdForArtPath differs across different art paths', () => {
    expect(packIdForArtPath('/content/foo')).not.toBe(packIdForArtPath('/content/bar'));
  });

  it('isPackAlreadyCollected true when packDir has meta.json', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-'));
    fs.mkdirSync(path.join(tmp, 'pack_oga_deadbeef'));
    fs.writeFileSync(path.join(tmp, 'pack_oga_deadbeef', 'meta.json'), '{}');
    expect(isPackAlreadyCollected(tmp, 'pack_oga_deadbeef')).toBe(true);
    fs.rmSync(tmp, { recursive: true });
  });

  it('isPackAlreadyCollected false when dir is absent', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-'));
    expect(isPackAlreadyCollected(tmp, 'pack_oga_00000000')).toBe(false);
    fs.rmSync(tmp, { recursive: true });
  });

  it('isPackAlreadyCollected false when dir exists but meta.json missing (half-written)', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-'));
    fs.mkdirSync(path.join(tmp, 'pack_oga_half'));
    // no meta.json
    expect(isPackAlreadyCollected(tmp, 'pack_oga_half')).toBe(false);
    fs.rmSync(tmp, { recursive: true });
  });
});
```

- [ ] **Step 2: Run it — expect failure**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/pack-collector.test.ts 2>&1 | tail -10
```

Expected: fails because neither helper is exported yet.

- [ ] **Step 3: Export the two helpers from pack-collector.ts**

Open `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts`. Near the other top-level helpers (right after `extractOgImage` around line 104, before the `// --- Pack saving ---` section banner), add:

```typescript
export function packIdForArtPath(artPath: string): string {
  return `pack_oga_${crypto.createHash('md5').update(artPath).digest('hex').slice(0, 8)}`;
}

export function isPackAlreadyCollected(packsDir: string, packId: string): boolean {
  return fs.existsSync(path.join(packsDir, packId, 'meta.json'));
}
```

Both `crypto`, `fs`, `path` are already imported at the top of the file.

- [ ] **Step 4: Use the helper inside the collection loop**

Find the current block (around line 248):

```typescript
        for (const artPath of artLinks) {
          if (catPacks >= limit) break;
          if (visited.has(artPath) || newVisited.has(artPath)) continue;
          newVisited.add(artPath);

          const artUrl = `${BASE}${artPath}`;
          const artHtml = await fetchText(artUrl);
```

Insert the on-disk skip BEFORE the `fetchText` call — AFTER `newVisited.add(artPath);`:

```typescript
        for (const artPath of artLinks) {
          if (catPacks >= limit) break;
          if (visited.has(artPath) || newVisited.has(artPath)) continue;
          newVisited.add(artPath);

          // Pack-dir fast path: if we've already collected this art page in a
          // previous run (possibly under a different search category), skip
          // every network call. `packId` is stable per-artPath so the on-disk
          // directory identifies prior completion.
          const packId = packIdForArtPath(artPath);
          if (isPackAlreadyCollected(PACKS_DIR, packId)) {
            skippedExisting++;
            continue;
          }

          const artUrl = `${BASE}${artPath}`;
          const artHtml = await fetchText(artUrl);
```

Also find the existing per-category counter-init block (right before the `for (const term of terms)` loop, around line 229) and add `let skippedExisting = 0;`:

```typescript
    const terms = CATEGORY_SEARCH_TERMS[searchCat] ?? [searchCat];
    let skippedExisting = 0;

    for (const term of terms) {
```

And replace the existing computed `packId` line (currently around line 285) — DO NOT compute it twice. Find:

```typescript
          // Stable pack ID from OGA art path — survives re-runs
          const packId = `pack_oga_${crypto.createHash('md5').update(artPath).digest('hex').slice(0, 8)}`;
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags, ogPreviewUrl);
```

Replace with (reusing the `packId` declared in Step 4's insert above):

```typescript
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags, ogPreviewUrl);
```

- [ ] **Step 5: Run the unit tests — expect pass**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/pack-collector.test.ts 2>&1 | tail -10
```

Expected: 5/5 pass.

- [ ] **Step 6: Run the full test suite — expect no regressions**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test 2>&1 | tail -10
```

Expected: 34/34 pass (previous 29 + 5 new).

- [ ] **Step 7: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/pack-collector.ts tools/asset-collector/pack-collector.test.ts
git commit -m "$(cat <<'EOF'
fix(collector): skip art pages whose packDir already exists

Why: visited.json skips re-scraping a page we saw in the SAME search
category, but new categories can rediscover an art page that was
already collected under an earlier category. The old loop would then
re-fetch HTML, re-download every file, and savePack would rmSync the
existing packDir. Waste of bandwidth and it overwrites the committed
data with identical results.

Compute pack_id (md5 of art path) up front; if packDir/meta.json
already exists, skip the whole loop iteration and increment a
skippedExisting counter per category for the run summary.

Also extract packIdForArtPath + isPackAlreadyCollected as pure
exported helpers and add a small unit-test file exercising them.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 2: Per-category run summary

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts`

Make a re-run show at a glance: *for each category, how many I found NEW, how many I saw before (pack-dir existed), how many pages I skipped from visited-cache, and the total at the end.*

- [ ] **Step 1: Add two counters alongside `skippedExisting`**

Near the `let skippedExisting = 0;` line introduced in Task 1, insert:

```typescript
    let skippedExisting = 0;
    let skippedVisited = 0;
```

Then in the same loop, where we currently have:

```typescript
          if (visited.has(artPath) || newVisited.has(artPath)) continue;
```

Replace with:

```typescript
          if (visited.has(artPath) || newVisited.has(artPath)) {
            skippedVisited++;
            continue;
          }
```

- [ ] **Step 2: Extend the per-category summary line**

Current summary (line 302 area):

```typescript
    console.log(`  → ${catPacks} packs for "${searchCat}"`);
```

Replace with:

```typescript
    console.log(`  → "${searchCat}": ${catPacks} new, ${skippedExisting} existing-skip, ${skippedVisited} visited-skip`);
```

- [ ] **Step 3: Extend the final total**

Current final line (around line 329):

```typescript
  console.log(`\n=== Total: ${allPacks.length} new packs ===`);
```

Replace with:

```typescript
  const totalOnDisk = fs.readdirSync(PACKS_DIR).filter(n => fs.existsSync(path.join(PACKS_DIR, n, 'meta.json'))).length;
  console.log(`\n=== Run: ${allPacks.length} new packs  |  On disk total: ${totalOnDisk} ===`);
```

- [ ] **Step 4: Run the suite — confirm still green**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test 2>&1 | tail -6
```
Expected: 34/34 pass. No test touches the log format, so this is a non-behavioural output change.

- [ ] **Step 5: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/pack-collector.ts
git commit -m "$(cat <<'EOF'
feat(collector): per-category run summary with existing / visited skip counts

Why: reruns with visited cache + pack-dir skip already work, but the
console gave no indication of how many pages were skipped vs truly
new. Now each category prints "N new, M existing-skip, K visited-skip"
and the final line shows the total pack count on disk.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 3: Expand the default `--search` from 8 to 20 categories

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts`

`CATEGORY_SEARCH_TERMS` in `sources/types.ts` already lists 20 categories. The CLI default only uses 8. The remaining 12 (`vfx, ui, equipment, props, vehicle, food, portrait, animation, dungeon, clothing, tool, decoration`) have never been queried.

Default can be "all 20" so running `pnpm collect-assets` with no args does the full set.

- [ ] **Step 1: Add an import and swap the CLI default**

Near the top of `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts`, confirm `CATEGORY_SEARCH_TERMS` is already imported:

```typescript
import { CATEGORY_SEARCH_TERMS } from './sources/types.js';
```

It is. Now also import `ALL_CATEGORIES`:

```typescript
import { CATEGORY_SEARCH_TERMS, ALL_CATEGORIES } from './sources/types.js';
```

Find the CLI default (bottom of file around line 338):

```typescript
const search = getArg('search', 'weapon,character,creature,building,terrain,nature,item,armor').split(',');
```

Replace with:

```typescript
// Default: every category defined in CATEGORY_SEARCH_TERMS. Override with
// --search weapon,creature,... for a narrower run.
const search = getArg('search', ALL_CATEGORIES.join(',')).split(',');
```

- [ ] **Step 2: Tests stay green**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test 2>&1 | tail -6
```
Expected: 34/34.

- [ ] **Step 3: Dry-smoke the CLI help**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm exec tsx -e "
import { ALL_CATEGORIES } from './tools/asset-collector/sources/types.js';
console.log('categories:', ALL_CATEGORIES.length, ALL_CATEGORIES.join(','));
"
```
Expected: `categories: 20 weapon,character,creature,building,terrain,nature,item,armor,vfx,ui,equipment,props,vehicle,food,portrait,animation,dungeon,clothing,tool,decoration`.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/pack-collector.ts
git commit -m "$(cat <<'EOF'
feat(collector): default --search now covers all 20 CATEGORY_SEARCH_TERMS

Why: 12 categories (vfx, ui, equipment, props, vehicle, food, portrait,
animation, dungeon, clothing, tool, decoration) were defined in
sources/types.ts but never queried because the CLI default listed
only 8. A fresh `pnpm collect-assets` run now exercises all 20.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Task 4: Run the collector (OPERATION)

**Files:**
- Creates/modifies many files under `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/packs/*`
- Updates `data/reference-rules/.visited/packs_<cat>.json` for each category

This is a **network-dependent long-running operation**, not a code change. Budget: 30–90 minutes depending on OGA response latency. The script respects `DELAY_MS = 500` per art page and batches PNG downloads.

**Expected yield:** 8 existing categories are largely harvested (20 each at limit=50). The 12 new categories should each add 15–25 new packs. So expect roughly 160 + (12 × ~20) = **~400 packs total** after this task.

- [ ] **Step 1: Capture baseline**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
ls packages/web/static/assets/packs | wc -l | awk '{print "baseline packs:", $1}' > /tmp/scaleup-baseline.txt
cat /tmp/scaleup-baseline.txt
```

Expected: `baseline packs: 160`.

- [ ] **Step 2: Run the collector with default args**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm collect-assets 2>&1 | tee /tmp/scaleup-collect.log
```

Runtime expectation: the script crawls all 20 categories sequentially. Per-category time varies with how many OGA art pages match; expect 2–6 minutes per category. Total 40–120 minutes. If you need to interrupt, hit Ctrl+C — the visited-cache is updated once per category, so all completed categories are preserved.

**Watch for**: the new per-category summary lines (`→ "vfx": N new, M existing-skip, K visited-skip`). For the 8 already-harvested categories, `new` should be 0–5 (most pages already visited); for the 12 new categories, `new` should be 15–25.

**If the run errors out**: it's likely transient HTTP failure. Re-run — visited-cache + on-disk skip means the re-run picks up where the prior one left off, at no cost for already-seen pages.

- [ ] **Step 3: Verify pack count grew**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
ls packages/web/static/assets/packs | wc -l | awk '{print "after packs:", $1}' > /tmp/scaleup-after.txt
diff /tmp/scaleup-baseline.txt /tmp/scaleup-after.txt || true
```

Success criteria: pack count rose by at least 100 (aim: +200+). If growth is <50, something is wrong — check `/tmp/scaleup-collect.log` for errors.

- [ ] **Step 4: No commit yet** — T5 handles that after re-extract normalises every pack's meta under the current extractor logic.

---

### Task 5: Re-extract and commit data (OPERATION)

**Files:**
- Writes `packages/web/static/assets/packs/*/meta.json`, `preview.png`, `sprites/` for every pack
- Writes/clears `packages/web/static/assets/index/*.json`

- [ ] **Step 1: Run the migration**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm re-extract 2>&1 | tee /tmp/scaleup-reextract.log | tail -15
```

Expected runtime: 5–20 minutes for 200+ packs. Summary should show a materially-nonzero `improved` count for all the freshly-collected packs (they all used the old extractor).

- [ ] **Step 2: Capture final stats**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
python3 -c "
import os, json
from collections import Counter
d='packages/web/static/assets/packs'
t=Counter(); total=0; zero=0
for pid in os.listdir(d):
    mp=os.path.join(d,pid,'meta.json')
    if not os.path.exists(mp): continue
    m=json.load(open(mp))
    t[m['type']]+=1
    sd=os.path.join(d,pid,'sprites')
    n=len(os.listdir(sd)) if os.path.isdir(sd) else 0
    total+=n
    if n==0: zero+=1
print(f'total_packs={sum(t.values())} total_sprites={total} zero_sprite_packs={zero}')
print('by_type:', dict(t))
" > /tmp/scaleup-final.txt
cat /tmp/scaleup-final.txt
```

Success criteria: `total_packs` is ≥ 300; `total_sprites` is up from 65,430; every type bucket has ≥1 pack except possibly `fonts` and `backgrounds`.

- [ ] **Step 3: Stage and commit the indices**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git update-index \
  packages/web/static/assets/index/characters.json \
  packages/web/static/assets/index/icons.json \
  packages/web/static/assets/index/objects.json \
  packages/web/static/assets/index/tilesets.json \
  packages/web/static/assets/index/ui.json \
  packages/web/static/assets/index/effects.json
git status --short
```

There may be new-but-untracked index files if the collector discovered previously-empty types (e.g., `backgrounds.json`, `fonts.json`). Stage those with explicit `git add -f`:

```bash
for f in packages/web/static/assets/index/*.json; do
  if ! git ls-files --error-unmatch "$f" 2>/dev/null; then
    git add -f "$f"
    echo "newly tracked: $f"
  fi
done
```

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git commit -m "$(cat <<'EOF'
data: expand pack catalogue via 20-category collector run

Why: prior runs queried only 8 of 20 CATEGORY_SEARCH_TERMS. With the
default --search now covering all 20 and the pack-dir fast-path
preventing re-downloads, one run added ~200+ new packs across the
previously-unexplored categories (vfx, ui, equipment, props, vehicle,
food, portrait, animation, dungeon, clothing, tool, decoration).

Final counts in /tmp/scaleup-final.txt; per-category run summary
captured in /tmp/scaleup-collect.log.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

- [ ] **Step 5: Capture .visited updates**

The collector writes `data/reference-rules/.visited/packs_<cat>.json` for each category. Check whether these are tracked:

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git status --short data/reference-rules/.visited/
```

If the directory is `.gitignored` (matching the assets gitignore convention for data artefacts), no action is needed — the visited cache lives only on disk for the collector's re-run safety. If the files ARE tracked (this repo already committed them in prior runs), stage the modified ones:

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git ls-files data/reference-rules/.visited/ | xargs -I{} git update-index {}
git diff --cached --stat data/reference-rules/.visited/
```

Only commit if there are staged changes:

```bash
if [ -n "$(git diff --cached --name-only)" ]; then
  git commit -m "$(cat <<'EOF'
data: update visited-pages cache after 20-category crawl

Why: visited cache records every OGA art page we've touched. Keep it
committed so a fresh clone inherits the skip state.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
fi
```

---

### Task 6: Final verification

**Files:**
- No code changes.

- [ ] **Step 1: Full test run**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test
```
Expected: 34/34 green across 5 test files (classify, dedup, sprite-parser, sprite-extractor, pack-collector).

- [ ] **Step 2: Build**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```
Expected: clean Svelte/Vite build.

- [ ] **Step 3: Gallery eyeball**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm dev
```

Open the dev server. In the UI:
- Click each category tab (캐릭터 / 타일셋 / 오브젝트 / UI / 아이콘 / 배경 / 이펙트 / 폰트).
- Confirm each non-empty category now has more packs than before (baseline was characters 58, objects 46, tilesets 44, icons 10, effects 2; target is materially higher for all of them + non-zero for UI if crawl found any).

Close dev server. No commit here unless a regression is visible.

---

## Self-review checklist

- **Spec coverage:** The user's ask is (a) more data per category and (b) a skip mechanism they can trust. T3 covers (a); T1 closes the gap in (b); T2 makes (b) visible at runtime.
- **No placeholders:** every step has exact code or commands.
- **Rerun safety:** T1 makes existing-pack skip deterministic and cheap (no HTTP). T4 can be interrupted/resumed safely.
- **TDD:** T1 is TDD with 5 concrete unit tests. T2 and T3 are non-behavioural CLI ergonomics and skip unit tests by design (no logic to test; the integration "test" is Task 4's actual run).
- **YAGNI:** no new source adapter, no timestamp metadata, no CLI flag expansion beyond the existing `--search` / `--limit`. Kenney integration is mentioned elsewhere but deferred to a separate plan.
- **Frequent commits:** 4 code/data commits (T1, T2, T3, T5) + optionally 1 visited-cache commit in T5. Task 4 is an operation that produces no commit.
- **Ordering rationale:** T1 before T3 so the big run never re-downloads; T2 before T3 so the summary is already wired when the big run executes; T4 and T5 together because every new pack needs both fetched AND normalized.
