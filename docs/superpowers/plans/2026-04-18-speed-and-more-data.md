# Speed + More Data Implementation Plan (Phase G + H)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** (a) Make dev startup and prod build fast again despite the 1.8 GB / 364 k-file pack catalogue by relocating non-shippable data out of Svelte's `static/` and serving via a Vite dev middleware + remote base URL in prod. (b) Add a Kenney.nl CC0 pack source adapter to grow the catalogue with a second independent source.

**Architecture:**
- **G-Quick** (Phase 1): tighten Vite's watcher so dev startup is not dominated by the pack tree scan — a 1-config-line relief that stays useful even after G-Deep.
- **G-Deep** (Phase 2): relocate `packages/web/static/assets/packs/` → `/data/packs/` at the repo root so adapter-static never copies it. A small Vite plugin serves `/assets/packs/*` from `/data/packs/` in dev. Prod relies on `VITE_ASSET_BASE_URL` (e.g. Cloudflare R2) for those paths. `static/assets/index/` stays in place (tiny JSONs, needed for SSR prerender). Existing `assetUrl()` helper + `r2-sync.ts` already support the R2 flow; we just move the data and teach the tools about the new path.
- **H** (Phase 3): write a dedicated Kenney pack collector (`tools/asset-collector/kenney-collector.ts`) producing the same `pack_kenney_<hash>/` layout that pack-collector uses. Download each pack's ZIP, extract PNGs, reuse `savePack`-style flow. The existing `sources/kenney.ts` is an older sprite-level sketch, not reusable as-is, so this is a new file.

**Tech Stack:** TypeScript, sharp, Vite, `adm-zip` for ZIP extraction. No new runtime deps in the web package.

---

## Baseline (2026-04-18)

| Signal | Value |
|---|---|
| `static/assets/packs/` size | 1.8 GB / 364,685 files |
| `vite dev` ready-time | 17.8 s (user-reported) |
| `pnpm build` time | 2 m 34 s (user-reported) |
| Existing URL helper | `packages/web/src/lib/config.ts` → `assetUrl(path)` prefixed by `VITE_ASSET_BASE_URL` (default `/assets`) |
| Existing R2 sync | `tools/r2-sync.ts` syncs `packages/web/static/assets/` to a `pixelforge-assets` bucket via wrangler |
| Existing Kenney stub | `tools/asset-collector/sources/kenney.ts` — 6-slug sprite-level generator; structurally incompatible with the pack-based collector |

**Success criteria:**
- Phase 1: `vite dev` ready-time ≤ 3 s on the current dataset.
- Phase 2: `pnpm build` ≤ 15 s; dev still serves all existing packs at the same URLs.
- Phase 3: `pnpm collect-kenney --limit 50` yields ≥ 30 new `pack_kenney_*` directories with valid meta.json, under the same licence/sprite pipeline.

---

## File Structure

| File | Role | Change |
|---|---|---|
| `packages/web/vite.config.ts` | Vite config | Phase 1: ignore packs in watcher. Phase 2: register asset-serve plugin. |
| `packages/web/src/lib/config.ts` | Asset URL helper | No change — already abstracts base URL via env. |
| `packages/web/vite-plugin-serve-packs.ts` | NEW: Vite dev middleware | Serves `/assets/packs/*` + `/assets/index/*` from repo-root paths in dev; no-op in prod build. |
| `tools/asset-collector/paths.ts` | NEW: shared path constants | `PACKS_DIR`, `INDEX_DIR`, `HASH_FILE`, `VISITED_DIR`. |
| `tools/asset-collector/pack-collector.ts` | OGA collector | Use `paths.ts`. |
| `tools/asset-collector/re-extract.ts` | Migration | Use `paths.ts`. |
| `tools/asset-collector/kenney-collector.ts` | NEW: Kenney pack collector | Download ZIPs, extract, save packs. |
| `tools/r2-sync.ts` | R2 upload | Upload from `/data/packs/` + `/packages/web/static/assets/index/`. |
| `tools/asset-collector/paths.test.ts` | NEW: test | Sanity test that path constants resolve to an existing repo-root layout. |
| `tools/asset-collector/kenney-collector.test.ts` | NEW: test | Unit tests for ZIP link parsing + slug → packId. |
| `package.json` | Scripts | Add `collect-kenney`. |
| `.gitignore` | Ignore rules | Add `/data/packs/` if not already covered. |
| `data/packs/` | NEW physical location | Receive the moved pack tree. |

---

## Conventions

- Absolute paths throughout.
- Branch: continue on `feat/extractor-and-preview-fix`.
- One commit per task.
- TDD where a unit test is cheap (path constants, slug parsing). Operations (data move, collector runs, build measurements) report measurements in the commit body.
- **Never force-add moved pack data to git** — `packages/web/static/assets/**` is already `.gitignore`d; after the move, `/data/packs/` stays gitignored too.

---

### Phase 1: Quick dev startup relief (Task 1)

#### Task 1: Ignore packs in Vite's file watcher

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/packages/web/vite.config.ts`

- [ ] **Step 1: Measure baseline dev startup**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm dev &
DEV_PID=$!
# Wait for "VITE v... ready in Xms" line and capture it
sleep 30
kill $DEV_PID 2>/dev/null
```

Note the `ready in X ms` value from the output. Expected ≥ 10,000 ms given the baseline.

- [ ] **Step 2: Add watcher + fs ignores**

Edit `/Users/joel/Desktop/git/tools/asset-generator/packages/web/vite.config.ts`. Replace the whole file with:

```typescript
// packages/web/vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  server: {
    watch: {
      // 1.8 GB / 364 k-file pack tree must not enter Vite's watcher or chokidar
      // spends 15+ seconds just traversing it on dev startup.
      ignored: [
        '**/static/assets/packs/**',
        '**/data/packs/**',
      ],
    },
  },
  build: {
    rollupOptions: {
      // @pixelforge/rust-core is an optional WASM/NAPI peer dep — not installed in browser builds
      external: ['@pixelforge/rust-core', '@pixelforge/rust-core/wasm'],
    },
  },
});
```

- [ ] **Step 3: Measure again**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm dev &
DEV_PID=$!
sleep 30
kill $DEV_PID 2>/dev/null
```

Record the new `ready in X ms`. Success: materially lower than Step 1 (target ≤ 3,000 ms). If still > 5,000 ms after this, that's OK — Phase 2 will finish the job by removing the packs from `static/` entirely.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add packages/web/vite.config.ts
git commit -m "$(cat <<'EOF'
perf(dev): exclude pack tree from Vite watcher

Why: 1.8 GB / 364 k-file packs/ directory under static/ was causing
Vite dev startup to spend 15+ s in chokidar traversal. Adding the
packs globs to server.watch.ignored drops the cold-start cost with no
behavioural change — dev HMR on the rest of the codebase is unaffected
because pack sprites are never imported as modules.

Phase 2 (G-Deep) will move the data out of static/ entirely so adapter-
static's build copy also stops scanning it; this ignore stays useful
for the dev-only middleware path that Phase 2 introduces.

Baseline: <fill from Step 1> ms → <fill from Step 3> ms.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Phase 2: Relocate packs out of static (Tasks 2–6)

#### Task 2: Introduce shared path module for the collector tools

**Files:**
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/paths.ts`
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/paths.test.ts`

Before moving physical data, give the collector + r2-sync a single source of truth for where packs live so the move is a one-line change across all callers.

- [ ] **Step 1: Write the failing test**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/paths.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import path from 'path';
import { PACKS_DIR, INDEX_DIR, HASH_FILE, VISITED_DIR } from './paths.js';

describe('paths constants', () => {
  it('PACKS_DIR resolves to /data/packs at repo root', () => {
    expect(PACKS_DIR).toBe(path.resolve('data/packs'));
  });

  it('INDEX_DIR stays inside the web package static tree', () => {
    expect(INDEX_DIR).toBe(path.resolve('packages/web/static/assets/index'));
  });

  it('HASH_FILE and VISITED_DIR live next to data/', () => {
    expect(HASH_FILE).toBe(path.resolve('data/.dedup.json'));
    expect(VISITED_DIR).toBe(path.resolve('data/reference-rules/.visited'));
  });
});
```

Run:
```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/paths.test.ts 2>&1 | tail -8
```
Expected: fail — module does not exist.

- [ ] **Step 2: Create the module**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/paths.ts`:

```typescript
// Single source of truth for collector-tool filesystem paths.
//
// Packs live outside Svelte's static/ so adapter-static does not copy
// 364 k files into the build. The web app serves them via a Vite dev
// middleware in development and via VITE_ASSET_BASE_URL (e.g. R2) in
// production.
//
// Indices (type lists) stay in static/ because they are small JSONs that
// SSR / prerender needs at build time.
import path from 'path';

export const PACKS_DIR = path.resolve('data/packs');
export const INDEX_DIR = path.resolve('packages/web/static/assets/index');
export const HASH_FILE = path.resolve('data/.dedup.json');
export const VISITED_DIR = path.resolve('data/reference-rules/.visited');
```

- [ ] **Step 3: Tests pass**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/paths.test.ts 2>&1 | tail -8
```
Expected: 3/3 pass.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/paths.ts tools/asset-collector/paths.test.ts
git commit -m "$(cat <<'EOF'
refactor(collector): introduce paths.ts single source of truth

Why: upcoming relocation moves packs/ from static/ to /data/packs/.
Centralizing the path constants in paths.ts (+ PACKS_DIR / INDEX_DIR /
HASH_FILE / VISITED_DIR exports) lets every caller migrate by swapping
imports rather than string-editing hardcoded resolutions in each file.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

#### Task 3: Migrate callers to use paths.ts

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts`
- Modify: `/Users/joel/Desktop/git/tools/asset-collector/re-extract.ts`

- [ ] **Step 1: Migrate pack-collector.ts**

Open `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/pack-collector.ts`. Find the top-level path constants (around lines 10-14):

```typescript
const PACKS_DIR = path.resolve('packages/web/static/assets/packs');
const INDEX_DIR = path.resolve('packages/web/static/assets/index');
const HASH_FILE = path.resolve('packages/web/static/assets/.dedup.json');
const VISITED_DIR = path.resolve('data/reference-rules/.visited');
```

Delete those four lines and add an import right after the existing `./classify.js` import:

```typescript
import { PACKS_DIR, INDEX_DIR, HASH_FILE, VISITED_DIR } from './paths.js';
```

- [ ] **Step 2: Migrate re-extract.ts**

Open `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/re-extract.ts`. Find the same pair of path constants:

```typescript
const PACKS_DIR = path.resolve('packages/web/static/assets/packs');
const INDEX_DIR = path.resolve('packages/web/static/assets/index');
```

Delete those two lines and add an import after `./classify.js`:

```typescript
import { PACKS_DIR, INDEX_DIR } from './paths.js';
```

- [ ] **Step 3: Run full test suite — no regressions expected**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test 2>&1 | tail -8
```
Expected: 37/37 pass (previous 34 + 3 from paths.ts).

**Note:** tests do not yet fail on the data not being at `/data/packs/` because no test touches that directory. The actual relocation happens in Task 4.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/pack-collector.ts tools/asset-collector/re-extract.ts
git commit -m "$(cat <<'EOF'
refactor(collector): consume paths.ts for PACKS_DIR / INDEX_DIR / etc.

Why: drop the hardcoded resolutions in pack-collector.ts and
re-extract.ts and import from the shared paths.ts module.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

#### Task 4: Move the physical pack data

**Files:**
- Moves: `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/packs` → `/Users/joel/Desktop/git/tools/asset-generator/data/packs`
- Moves: `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/.dedup.json` → `/Users/joel/Desktop/git/tools/asset-generator/data/.dedup.json`

No code changes in this task — pure data migration. The old paths must cease to exist so any forgotten caller fails loudly instead of reading stale data.

- [ ] **Step 1: Confirm nothing is actively writing to the old path**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
lsof packages/web/static/assets/packs 2>/dev/null | head
# Also ensure no dev server is running:
pkill -f 'vite dev' || true
pkill -f 'collect-assets' || true
pkill -f 're-extract' || true
```

- [ ] **Step 2: Move the data**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
mkdir -p data
mv packages/web/static/assets/packs data/packs
mv packages/web/static/assets/.dedup.json data/.dedup.json
ls -la data/
ls -la packages/web/static/assets/
```

Expected:
- `data/` now contains `packs/`, `.dedup.json`, `reference-rules/`.
- `packages/web/static/assets/` contains only `index/`.

- [ ] **Step 3: Extend .gitignore**

Open `/Users/joel/Desktop/git/tools/asset-generator/.gitignore`. Find the "Project specific" / "Generated artifacts" section at the bottom. After the existing `assets/` line add:

```
# Generated artifacts
assets/
/data/packs/
/data/.dedup.json
```

(The `/data/reference-rules/.visited/` contents ARE already git-tracked from prior runs — leave them.)

Verify:
```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git status --short data/
```
Expected: no mention of `data/packs/` or `data/.dedup.json`.

- [ ] **Step 4: Smoke test — re-extract runs end-to-end against the new location**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm re-extract 2>&1 | tail -6
```

Expected: `=== Re-extract complete ===` with `unchanged=1865` (the data is the same, just moved). If `improved` is nonzero that's also fine. If the run can't find packs, the paths.ts migration in Task 3 was incomplete — revert and debug.

- [ ] **Step 5: Commit the gitignore change (data is already-gitignored, no content to commit)**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add .gitignore
git commit -m "$(cat <<'EOF'
chore: relocate pack data to /data/packs outside static/

Why: 1.8 GB / 364 k files in Svelte's static/ make adapter-static
copy every file into build/ (2 m 34 s build) and leak them into every
dev Vite scan. Packs now live at /data/packs (gitignored). Prod must
sync them to R2 via `pnpm r2-sync` before deploy.

Performed: mv static/assets/packs data/packs; mv .dedup.json under
data/. Existing data/reference-rules/.visited/ unchanged.

Data move itself is not in git (gitignored), but gitignore tightens
to include the new paths explicitly.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

#### Task 5: Vite dev middleware to serve /assets/packs/*

**Files:**
- Create: `/Users/joel/Desktop/git/tools/asset-generator/packages/web/vite-plugin-serve-packs.ts`
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/packages/web/vite.config.ts`

Without this middleware, `http://localhost:5173/assets/packs/pack_oga_.../preview.png` 404s because Svelte no longer has the files.

- [ ] **Step 1: Create the plugin**

Create `/Users/joel/Desktop/git/tools/asset-generator/packages/web/vite-plugin-serve-packs.ts`:

```typescript
// packages/web/vite-plugin-serve-packs.ts
//
// Dev-only Vite plugin: serve /assets/packs/* from the repo-root
// /data/packs/ directory so the web app can load pack sprites without
// them living inside static/ (which would explode dev and build cost).
//
// In production build, this plugin is a no-op — adapter-static does not
// process packs at all. Prod deployments use VITE_ASSET_BASE_URL to
// point at a remote (e.g. Cloudflare R2) sync.

import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';

const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.json': 'application/json; charset=utf-8',
};

export function servePacks(packsDirAbs: string): Plugin {
  return {
    name: 'serve-packs-from-data-dir',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        // Match /assets/packs/...
        const prefix = '/assets/packs/';
        const idx = req.url.indexOf(prefix);
        if (idx === -1) return next();

        // Strip any query string and decode.
        const rel = decodeURIComponent(req.url.slice(idx + prefix.length).split('?')[0]!);
        // Basic path-traversal guard: no .. segments, no absolute paths.
        if (rel.includes('..') || rel.startsWith('/')) {
          res.statusCode = 400;
          return res.end('bad path');
        }

        const abs = path.join(packsDirAbs, rel);
        fs.stat(abs, (err, stat) => {
          if (err || !stat.isFile()) { res.statusCode = 404; return res.end('not found'); }
          const ext = path.extname(abs).toLowerCase();
          res.setHeader('Content-Type', MIME[ext] ?? 'application/octet-stream');
          res.setHeader('Content-Length', String(stat.size));
          // Dev-only: weak cache so file updates are visible without manual reload.
          res.setHeader('Cache-Control', 'no-cache');
          fs.createReadStream(abs).pipe(res);
        });
      });
    },
  };
}
```

- [ ] **Step 2: Wire it into vite.config.ts**

Open `/Users/joel/Desktop/git/tools/asset-generator/packages/web/vite.config.ts`. Replace with:

```typescript
// packages/web/vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import path from 'path';
import { servePacks } from './vite-plugin-serve-packs.js';

// Repo root is two levels up from this file (packages/web/ → repo).
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const DATA_PACKS = path.join(REPO_ROOT, 'data', 'packs');

export default defineConfig({
  plugins: [sveltekit(), servePacks(DATA_PACKS)],
  server: {
    watch: {
      ignored: [
        '**/static/assets/packs/**', // legacy path — kept for safety even though empty now
        '**/data/packs/**',
      ],
    },
  },
  build: {
    rollupOptions: {
      external: ['@pixelforge/rust-core', '@pixelforge/rust-core/wasm'],
    },
  },
});
```

(Note: `__dirname` in an ESM vite.config.ts needs the classic CJS interop — if `__dirname` is not defined at runtime, replace with:
```typescript
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```
Place this right after `import path from 'path';`.)

- [ ] **Step 3: Smoke test dev server**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm dev &
DEV_PID=$!
# Wait a few seconds for bind
sleep 8
# Pick any pack and request its preview.png
FIRST_PACK=$(ls data/packs | head -1)
curl -sI "http://localhost:5173/assets/packs/$FIRST_PACK/preview.png" | head -3
kill $DEV_PID 2>/dev/null
```

Expected: `HTTP/1.1 200 OK` with a `Content-Type: image/png` header. If 404, the plugin isn't matching the URL — check `apply: 'serve'` and the middleware prefix.

- [ ] **Step 4: Smoke test build — packs must NOT appear in build/**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
time pnpm build 2>&1 | tail -10
find packages/web/build/assets/packs 2>/dev/null | head || echo "OK: no packs in build"
```

Expected: build completes in ≤ 20 s. The `find` should report `OK: no packs in build`. If packs are there, something (likely adapter-static copying from static/) is still seeing them — confirm `packages/web/static/assets/packs/` is gone.

- [ ] **Step 5: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add packages/web/vite-plugin-serve-packs.ts packages/web/vite.config.ts
git commit -m "$(cat <<'EOF'
feat(dev): Vite plugin serves /assets/packs/* from /data/packs

Why: with pack data moved out of static/ (Task 4), the dev server
needs a local fallback for the URLs the web UI already uses
(assetUrl('packs/...')). A small middleware plugin maps /assets/packs/*
onto data/packs/* via streaming reads; it only activates in `serve`
mode so prod build remains static-only.

Dev: <fill from measurement>; Build: <fill from measurement>.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

#### Task 6: Teach r2-sync about the new layout

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/r2-sync.ts`

Prod deploys use `pnpm r2-sync` to push assets to Cloudflare R2. The old script syncs `packages/web/static/assets/` — now split across two directories.

- [ ] **Step 1: Update the script**

Open `/Users/joel/Desktop/git/tools/asset-generator/tools/r2-sync.ts`. Replace the `ASSETS_DIR` constant + the single `getAllFiles` call with a two-source sync. Find:

```typescript
const ASSETS_DIR = path.resolve('packages/web/static/assets');
```

Replace with:

```typescript
// After the /data/packs relocation (2026-04-18), assets live in two
// places: the small index JSONs still inside the web package, and the
// bulk pack tree under /data/packs at the repo root. Upload both.
const INDEX_DIR = path.resolve('packages/web/static/assets/index');
const PACKS_DIR = path.resolve('data/packs');
```

Then find the `main()` function's file-walking block. The old form:

```typescript
  if (!fs.existsSync(ASSETS_DIR)) {
    console.error(`Assets directory not found: ${ASSETS_DIR}`);
    process.exit(1);
  }

  const files = getAllFiles(ASSETS_DIR);
  const syncable = files.filter(f =>
    f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.json')
  );
```

Replace with:

```typescript
  if (!fs.existsSync(INDEX_DIR) || !fs.existsSync(PACKS_DIR)) {
    console.error(`Missing one of:\n  ${INDEX_DIR}\n  ${PACKS_DIR}`);
    process.exit(1);
  }

  // Collect index/*.json under remote key "index/..."
  const indexFiles = getAllFiles(INDEX_DIR).map(rel => ({ rel, abs: path.join(INDEX_DIR, rel), remoteKey: `index/${rel}` }));
  // Collect pack tree under remote key "packs/..."
  const packFiles = getAllFiles(PACKS_DIR).map(rel => ({ rel, abs: path.join(PACKS_DIR, rel), remoteKey: `packs/${rel}` }));
  const all = [...indexFiles, ...packFiles].filter(f =>
    f.rel.endsWith('.png') || f.rel.endsWith('.jpg') || f.rel.endsWith('.json')
  );
```

And update the per-file loop that currently uses `file` (a relative string) to use `f.remoteKey` for the upload key and `f.abs` for the source path. Find the existing upload loop (uses `execSync` with wrangler) — adjust the source path and remote key per entry. **Read the full file to see the exact loop structure and adapt**. Print a summary `syncing <N> files from index, <M> files from packs → r2://...` at the start.

- [ ] **Step 2: Dry-run**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm r2-sync --dry-run 2>&1 | head -20
```

Expected: summary line + sample keys like `packs/pack_oga_xxx/preview.png`. No actual network calls in dry-run.

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/r2-sync.ts
git commit -m "$(cat <<'EOF'
fix(r2-sync): upload from split index/ + data/packs/ layout

Why: data relocated to /data/packs/ (outside static/) to speed dev
and build. r2-sync had a single ASSETS_DIR constant assuming the old
combined layout. Walk both trees separately and map to distinct remote
key prefixes (index/..., packs/...) so the web app's assetUrl() calls
land at the right R2 paths.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Phase 3: Kenney pack source (Tasks 7–10)

#### Task 7: Install adm-zip and add CLI script

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/package.json`
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/pnpm-lock.yaml` (via pnpm install)

- [ ] **Step 1: Install adm-zip**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm add -Dw adm-zip @types/adm-zip
```

Expected: both added as devDependencies in root `package.json`.

- [ ] **Step 2: Add `collect-kenney` script**

Open `/Users/joel/Desktop/git/tools/asset-generator/package.json`. In the `scripts` block, add:

```json
    "collect-kenney": "tsx tools/asset-collector/kenney-collector.ts",
```

Put it right after the existing `"collect-assets": "tsx tools/asset-collector/pack-collector.ts",` line.

- [ ] **Step 3: Verify install clean**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm test 2>&1 | tail -4
```
Expected: all existing tests still pass.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add package.json pnpm-lock.yaml
git commit -m "$(cat <<'EOF'
chore(deps): add adm-zip for Kenney pack ZIP extraction

Why: Kenney distributes packs as ZIPs containing PNG sprites. adm-zip
is a small, pure-JS ZIP reader with no native bindings — appropriate
for a Node-only collector tool. Registered `collect-kenney` script so
the new collector can be invoked via `pnpm collect-kenney`.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

#### Task 8: Kenney collector — slug list + pack ID

**Files:**
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/kenney-collector.test.ts`
- Create: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/kenney-collector.ts`

Kenney publishes ~100 assets at `https://kenney.nl/assets`. Each pack page has a ZIP download link. For determinism + testability, the collector keeps the curated slug list explicit (extensible by hand) rather than scraping the full listing on every run.

- [ ] **Step 1: Write failing unit tests**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/kenney-collector.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { kenneyPackId, extractZipUrl, KENNEY_PACKS } from './kenney-collector.js';

describe('kenney-collector helpers', () => {
  it('kenneyPackId is deterministic and prefixed', () => {
    expect(kenneyPackId('tiny-dungeon')).toBe(kenneyPackId('tiny-dungeon'));
    expect(kenneyPackId('tiny-dungeon')).toMatch(/^pack_kenney_[0-9a-f]{8}$/);
    expect(kenneyPackId('tiny-dungeon')).not.toBe(kenneyPackId('tiny-town'));
  });

  it('extractZipUrl finds a .zip URL in typical Kenney HTML', () => {
    const html = `<html><head></head><body>
      <a href="https://kenney.nl/media/pages/assets/tiny-dungeon/123/tiny-dungeon.zip">Download</a>
    </body></html>`;
    expect(extractZipUrl(html)).toBe(
      'https://kenney.nl/media/pages/assets/tiny-dungeon/123/tiny-dungeon.zip',
    );
  });

  it('extractZipUrl returns null when no zip is present', () => {
    expect(extractZipUrl('<html></html>')).toBe(null);
  });

  it('KENNEY_PACKS has at least 6 entries (known-good slugs)', () => {
    expect(KENNEY_PACKS.length).toBeGreaterThanOrEqual(6);
    for (const slug of KENNEY_PACKS) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });
});
```

Run:
```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/kenney-collector.test.ts 2>&1 | tail -6
```
Expected: fail — module does not exist.

- [ ] **Step 2: Stub out kenney-collector.ts with exports tested by Step 1**

Create `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/kenney-collector.ts`:

```typescript
// tools/asset-collector/kenney-collector.ts
// Kenney.nl CC0 pack collector.
//
// Each pack is downloaded as a ZIP, extracted into memory, and its PNGs
// are saved under /data/packs/pack_kenney_<hash>/ using the same layout
// as the OGA collector.  classifyType + sprite-extractor handle the rest.
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import AdmZip from 'adm-zip';
import sharp from 'sharp';
import { Deduplicator } from './dedup.js';
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';
import { classifyType } from './classify.js';
import { PACKS_DIR, INDEX_DIR, HASH_FILE } from './paths.js';

const BASE = 'https://kenney.nl';
const HEADERS = { 'User-Agent': 'PixelForge-Collector/5.0 (asset-hub; open-source)' };
const DELAY_MS = 500;

// Curated list of verified pixel-art Kenney pack slugs. Extend as needed.
// Each entry must be tested (pack page resolves, ZIP link extractable).
export const KENNEY_PACKS: string[] = [
  'tiny-dungeon',
  'tiny-town',
  'pixel-platformer',
  'pixel-shmup',
  '1-bit-platformer-pack',
  'monochrome-rpg',
  'pixel-ui-pack',
  'pixel-line-platformer',
  'pixel-platformer-industrial-expansion',
  'pixel-platformer-food-expansion',
];

export function kenneyPackId(slug: string): string {
  return `pack_kenney_${crypto.createHash('md5').update(slug).digest('hex').slice(0, 8)}`;
}

export function extractZipUrl(html: string): string | null {
  const m = html.match(/https:\/\/kenney\.nl\/media\/pages\/assets\/[^"'\s]+\.zip/);
  return m ? m[0] : null;
}
```

- [ ] **Step 3: Tests pass**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm test tools/asset-collector/kenney-collector.test.ts 2>&1 | tail -6
```
Expected: 4/4 pass.

- [ ] **Step 4: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/kenney-collector.ts tools/asset-collector/kenney-collector.test.ts
git commit -m "$(cat <<'EOF'
feat(collector): kenney-collector skeleton — slugs + ZIP URL parse

Why: before wiring a live download pipeline, lock in the two pure
helpers (kenneyPackId + extractZipUrl) with unit tests. KENNEY_PACKS
is intentionally a curated list — extending it is a one-line PR.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

#### Task 9: Kenney collector — full download + extract flow

**Files:**
- Modify: `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/kenney-collector.ts`

- [ ] **Step 1: Append the download / extract / save flow**

At the bottom of `/Users/joel/Desktop/git/tools/asset-generator/tools/asset-collector/kenney-collector.ts` (after the existing helpers), append:

```typescript
async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return await res.text();
  } catch { return null; }
}

async function fetchBytes(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return Buffer.from(await res.arrayBuffer());
  } catch { return null; }
}

interface KenneyFile { name: string; w: number; h: number }

async function savePack(
  slug: string,
  pngBuffers: Array<{ buffer: Buffer; filename: string }>,
): Promise<{ id: string; type: string; fileCount: number; spriteCount: number } | null> {
  if (pngBuffers.length === 0) return null;
  const packId = kenneyPackId(slug);
  const packDir = path.join(PACKS_DIR, packId);
  if (fs.existsSync(packDir)) fs.rmSync(packDir, { recursive: true });
  fs.mkdirSync(packDir, { recursive: true });

  const files: KenneyFile[] = [];
  for (const { buffer, filename } of pngBuffers) {
    const safe = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    try {
      fs.writeFileSync(path.join(packDir, safe), buffer);
      const meta = await sharp(buffer).metadata();
      files.push({ name: safe, w: meta.width ?? 0, h: meta.height ?? 0 });
    } catch { /* skip bad */ }
  }
  if (files.length === 0) return null;

  // Preview: biggest non-font file.
  try {
    const previewFile = [...files]
      .filter(f => !(f.name.toLowerCase().includes('font') && f.w / Math.max(f.h, 1) > 4))
      .sort((a, b) => (b.w * b.h) - (a.w * a.h))[0];
    if (previewFile) {
      const buf = fs.readFileSync(path.join(packDir, previewFile.name));
      await sharp(buf)
        .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(path.join(packDir, 'preview.png'));
    }
  } catch { /* keep pack without preview */ }

  // Extract sprites on every file using the shared extractor.
  const sprites: ExtractedSprite[] = [];
  const spritesDir = path.join(packDir, 'sprites');
  for (const file of files) {
    const filePath = path.join(packDir, file.name);
    try {
      const prefix = `${path.parse(file.name).name.replace(/[^a-zA-Z0-9_-]/g, '_')}_`;
      sprites.push(...await extractSprites(filePath, spritesDir, 2000, prefix));
    } catch { /* skip */ }
  }

  const title = slug.replace(/-/g, ' ');
  const type = classifyType(title, '', 'kenney');
  const meta = {
    id: packId,
    title,
    author: 'Kenney',
    license: 'CC0',
    sourceUrl: `${BASE}/assets/${slug}`,
    sourceName: 'Kenney.nl',
    collectedAt: new Date().toISOString(),
    preview: `/assets/packs/${packId}/preview.png`,
    files,
    fileCount: files.length,
    tags: ['kenney', 'cc0'],
    type,
    sprites,
  };
  fs.writeFileSync(path.join(packDir, 'meta.json'), JSON.stringify(meta, null, 2));
  return { id: packId, type, fileCount: files.length, spriteCount: sprites.length };
}

async function collectOne(slug: string, dedup: Deduplicator): Promise<ReturnType<typeof savePack>> {
  // 1. Pack page → ZIP URL.
  const html = await fetchText(`${BASE}/assets/${slug}`);
  if (!html) return null;
  const zipUrl = extractZipUrl(html);
  if (!zipUrl) return null;

  // 2. Download ZIP.
  const zipBuf = await fetchBytes(zipUrl);
  if (!zipBuf) return null;

  // 3. Extract PNGs in-memory.
  const zip = new AdmZip(zipBuf);
  const pngBuffers: Array<{ buffer: Buffer; filename: string }> = [];
  for (const entry of zip.getEntries()) {
    if (entry.isDirectory) continue;
    const name = entry.entryName.toLowerCase();
    if (!name.endsWith('.png')) continue;
    // Skip obvious mockups + Tilemap pre-baked sheets (we extract from sheets ourselves).
    if (/(preview|sample|tilemap|tiled)/.test(name)) continue;
    const buf = entry.getData();
    if (buf.length < 50 || buf.length > 5 * 1024 * 1024) continue;
    if (!dedup.isNew(buf)) continue;
    pngBuffers.push({ buffer: buf, filename: path.basename(entry.entryName) });
  }

  return savePack(slug, pngBuffers);
}

async function main() {
  fs.mkdirSync(PACKS_DIR, { recursive: true });
  fs.mkdirSync(INDEX_DIR, { recursive: true });

  const dedup = new Deduplicator(HASH_FILE);
  const args = process.argv.slice(2);
  const getArg = (name: string, def: string) => {
    const idx = args.indexOf(`--${name}`);
    return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
  };
  const limit = parseInt(getArg('limit', String(KENNEY_PACKS.length)), 10);

  console.log(`\nPixelForge Kenney Collector`);
  console.log(`  Slugs: ${KENNEY_PACKS.length} · Limit: ${limit}\n`);

  let done = 0, skipped = 0, failed = 0;
  for (const slug of KENNEY_PACKS.slice(0, limit)) {
    const packId = kenneyPackId(slug);
    const packDir = path.join(PACKS_DIR, packId);
    if (fs.existsSync(path.join(packDir, 'meta.json'))) {
      skipped++;
      process.stdout.write(`  [skip] ${slug}\n`);
      continue;
    }
    const r = await collectOne(slug, dedup);
    if (r) {
      done++;
      process.stdout.write(`  [${done}] ${slug}: ${r.fileCount} files, ${r.spriteCount} sprites, type=${r.type}\n`);
    } else {
      failed++;
      process.stdout.write(`  [fail] ${slug}\n`);
    }
    await new Promise(res => setTimeout(res, DELAY_MS));
  }

  dedup.save();
  console.log(`\n=== Kenney run: ${done} new, ${skipped} existing-skip, ${failed} failed ===`);
}

// CLI — only when invoked directly.
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(e => { console.error(e); process.exit(1); });
}
```

- [ ] **Step 2: Lint/type-check**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm exec tsc --noEmit --project packages/web/tsconfig.json 2>&1 | grep -E 'kenney-collector|error' | head
pnpm test tools/asset-collector/kenney-collector.test.ts 2>&1 | tail -6
```
Expected: no TS errors referencing kenney-collector; unit tests 4/4 green (they cover only the pure helpers, which didn't change).

- [ ] **Step 3: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add tools/asset-collector/kenney-collector.ts
git commit -m "$(cat <<'EOF'
feat(collector): kenney-collector full pipeline — download, extract, savePack

Why: complete the stub from the previous commit with the full flow:
fetch pack page → parse ZIP link → download → extract PNGs in memory
via adm-zip → reuse Deduplicator, extractSprites, classifyType → save
pack_kenney_<hash> directory matching the OGA layout.

CLI: `pnpm collect-kenney --limit N` (default: all curated slugs).
Honours the pack-dir-exists skip like pack-collector.ts does.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

#### Task 10: Run Kenney collection + normalize data

**Files:**
- Creates/modifies `/Users/joel/Desktop/git/tools/asset-generator/data/packs/pack_kenney_*/`
- Updates `/Users/joel/Desktop/git/tools/asset-generator/packages/web/static/assets/index/*.json`

- [ ] **Step 1: Capture baseline**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
ls data/packs | wc -l | awk '{print "before:", $1}' > /tmp/kenney-before.txt
cat /tmp/kenney-before.txt
```
Expected: `before: 1865`.

- [ ] **Step 2: Run the Kenney collector**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm collect-kenney 2>&1 | tee /tmp/kenney-run.log | tail -30
```
Runtime: ~2-10 minutes depending on Kenney's CDN. Expected: `=== Kenney run: N new, M existing-skip, K failed ===`. If `N == 0` AND `failed > 0`, the ZIP URL pattern may have changed. Inspect `/tmp/kenney-run.log` — look at a pack page manually in a browser.

- [ ] **Step 3: Normalize via re-extract**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm re-extract 2>&1 | tail -10
```
Runtime: ~15-30 minutes on ~1,900 packs. Expected: new packs show up as `unchanged` (they were already extracted by the Kenney collector using the same extractSprites).

- [ ] **Step 4: Capture after-stats and spot-check**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
ls data/packs | wc -l | awk '{print "after:", $1}' > /tmp/kenney-after.txt
diff /tmp/kenney-before.txt /tmp/kenney-after.txt
python3 -c "
import os, json
from collections import Counter
d='data/packs'
src=Counter(); t=Counter()
for pid in os.listdir(d):
    mp=os.path.join(d,pid,'meta.json')
    if not os.path.exists(mp): continue
    m=json.load(open(mp))
    src[m.get('sourceName','?')]+=1
    t[m['type']]+=1
print('by_source:', dict(src))
print('by_type:', dict(t))
"
```

- [ ] **Step 5: Commit**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
git add packages/web/static/assets/index/*.json data/reference-rules/.visited/ 2>/dev/null || true
git update-index packages/web/static/assets/index/characters.json \
  packages/web/static/assets/index/icons.json packages/web/static/assets/index/objects.json \
  packages/web/static/assets/index/tilesets.json packages/web/static/assets/index/ui.json \
  packages/web/static/assets/index/effects.json packages/web/static/assets/index/backgrounds.json \
  packages/web/static/assets/index/fonts.json
git diff --cached --stat | tail -15
git commit -m "$(cat <<'EOF'
data: add Kenney CC0 packs to the catalogue

Why: Kenney.nl is a second independent CC0 source. Collected the
curated slug list (see KENNEY_PACKS in kenney-collector.ts) and
re-extracted to normalize meta.json + indices under the current
extractor logic.

See /tmp/kenney-run.log for per-slug yield details.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

### Phase 4: Final verification (Task 11)

#### Task 11: Full regression + UI eyeball

**Files:**
- None.

- [ ] **Step 1: Tests + build**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm test 2>&1 | tail -6
time pnpm build 2>&1 | tail -10
```
Expected:
- Tests: 41/41 pass (prior 34 + 3 paths + 4 kenney).
- Build: ≤ 15 s.

- [ ] **Step 2: Dev server startup measurement**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
pnpm dev &
DEV_PID=$!
sleep 30
kill $DEV_PID 2>/dev/null
```

Read the `VITE v... ready in X ms` line. Expected: ≤ 3,000 ms.

- [ ] **Step 3: Gallery eyeball**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm dev
```

Open `http://localhost:5173`. Confirm:
- Category tabs load their JSONs from `/assets/index/<type>.json` (bundled, local).
- Pack thumbnails and detail views load sprites via `/assets/packs/<id>/...` — served by the new Vite plugin.
- Search for a Kenney pack (e.g. "tiny dungeon") and confirm it appears with a CC0 badge and Kenney.nl as source.

No commit unless a visible regression is found.

---

## Self-review checklist

- **Spec coverage:**
  - G-Quick: Task 1.
  - G-Deep: Tasks 2 (path module), 3 (migrate callers), 4 (physical move), 5 (dev middleware), 6 (r2-sync).
  - H (Kenney): Tasks 7 (deps), 8 (helpers + tests), 9 (flow), 10 (run + commit).
  - Verification: Task 11.
- **No placeholders:** every step has exact code or exact commands. Two commit bodies have `<fill from measurement>` slots for runtime numbers — those must be filled by the implementer with the actual measured value.
- **Type consistency:** `PACKS_DIR`/`INDEX_DIR`/`HASH_FILE`/`VISITED_DIR` in `paths.ts` match the prior pack-collector/re-extract imports. `kenneyPackId` returns the same `pack_<source>_<hash>` shape as `packIdForArtPath`. `extractSprites` signature (4 positional args) matches current.
- **Scope discipline:**
  - Does NOT include Kenney ZIP structure edge-cases (e.g. nested pack archives) — if `collectOne` finds zero PNGs, the slug is reported "failed" and skipped; no heroic recovery.
  - Does NOT include a new URL-split between index and packs (`VITE_ASSET_BASE_URL` applies to both). If in prod we want index bundled but packs remote, that is a follow-up.
  - Does NOT actually set up an R2 bucket — r2-sync script is fixed to the new layout but provisioning R2 is an ops step.
- **TDD:** red-first for paths.ts (Task 2) + kenney helpers (Task 8). Other tasks are plumbing or pure data moves.
- **Frequent commits:** 10 commits (Tasks 1–10). Task 11 is verification-only.
