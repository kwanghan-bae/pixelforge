# Code Review Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix all issues identified in the comprehensive code review — 2 critical, 6 important, and 7 suggestions — to bring the codebase to production-ready quality.

**Architecture:** Sequential fixes from critical → important → suggestions. Each task is independent. Critical fixes are small code changes. Important fixes range from small to medium. Suggestions are enhancements.

**Tech Stack:** TypeScript, Vitest, Rust (cargo test), Svelte 5, Playwright

---

### Task 1: [CRITICAL] Fix LayerEffects Determinism — Replace Math.random() with IRNG

**Files:**
- Modify: `packages/core/src/engine/LayerEffects.ts`
- Modify: `packages/core/src/engine/LayerEffects.test.ts`

All `Math.random()` calls in LayerEffects must be replaced with an `IRNG` parameter. This is the highest priority defect — it violates the determinism contract.

- [ ] **Step 1: Update LayerEffects — add `rng` parameter to all methods**

Every method that uses `Math.random()` gets an `rng: IRNG` parameter. Replace `Math.random()` with `rng.next()` and `Math.floor(Math.random() * N)` with `rng.range(0, N-1)`.

Methods to change:
- `applyBleed(layer, probability, bleedColor)` → `applyBleed(layer, rng, probability, bleedColor)`
- `drawSumiLine(layer, x0, y0, x1, y1, colorIndex, dryFactor)` → `drawSumiLine(layer, rng, x0, y0, x1, y1, colorIndex, dryFactor)`
- `applyPaperTexture(layer, intensity)` → `applyPaperTexture(layer, rng, intensity)`
- `applyJitter(layer, probability)` → `applyJitter(layer, rng, probability)`

`applyWeather` already takes `rng` — no change needed.
`drawCircle` doesn't use randomness — no change needed.

- [ ] **Step 2: Update tests to pass RNG**

Update all LayerEffects tests to pass `new RNG(42)` as the `rng` parameter.

- [ ] **Step 3: Run tests**

Run: `cd packages/core && pnpm vitest run src/engine/LayerEffects.test.ts`

- [ ] **Step 4: Commit**

```bash
git add packages/core/src/engine/LayerEffects*
git commit -m "fix(core): replace Math.random() with IRNG in LayerEffects for determinism"
```

---

### Task 2: [CRITICAL] Fix PaletteManager Memory Leak — Add Unsubscribe

**Files:**
- Modify: `packages/core/src/palette/PaletteManager.ts`
- Modify: `packages/core/src/palette/PaletteManager.test.ts`

- [ ] **Step 1: Add unsubscribe test**

Add to PaletteManager.test.ts:
```typescript
it('subscribe returns unsubscribe function', () => {
  const pm = new PaletteManager();
  let count = 0;
  const unsub = pm.subscribe(() => { count++; });
  const custom = new Array<string | null>(256).fill('#ff0000');
  custom[0] = null;
  pm.registerPreset('test', custom);
  pm.setPalette('test');
  expect(count).toBe(1);
  unsub();
  pm.setPalette('test');
  expect(count).toBe(1); // not called after unsubscribe
});
```

- [ ] **Step 2: Update subscribe() to return unsubscribe function**

Change `subscribe` in PaletteManager.ts from:
```typescript
subscribe(callback: PaletteChangeListener): void {
  this.listeners.push(callback);
}
```
to:
```typescript
subscribe(callback: PaletteChangeListener): () => void {
  this.listeners.push(callback);
  return () => {
    const idx = this.listeners.indexOf(callback);
    if (idx >= 0) this.listeners.splice(idx, 1);
  };
}
```

- [ ] **Step 3: Run tests, commit**

```bash
cd packages/core && pnpm vitest run src/palette/PaletteManager.test.ts
git add packages/core/src/palette/PaletteManager*
git commit -m "fix(core): add unsubscribe to PaletteManager.subscribe() to prevent memory leaks"
```

---

### Task 3: [IMPORTANT] Fix Generator Palette Injection

**Files:**
- Modify: `packages/core/src/types/generator.ts`
- Modify: `packages/generators/src/base/BaseGenerator.ts`
- Modify: all 12 generator files (minor — update postProcess call)

Generators currently create their own PaletteManager, ignoring the UI palette. Fix: add optional `palette` to `ParamValues` convention, and `BaseGenerator.postProcess` reads it.

- [ ] **Step 1: Update BaseGenerator to accept palette from params**

In BaseGenerator.ts, change `postProcess`:
```typescript
protected postProcess(layer: ILayer, params?: ParamValues, overrides?: Partial<PostProcessConfig>): ILayer {
  const pipeline = createDefaultPipeline();
  const pal = (params?.['__palette'] as IPalette | undefined) ?? this.palette;
  return pipeline.apply(layer, {
    palette: pal,
    shading: true, outline: true, ao: true, dithering: false, highlights: false,
    ...overrides,
  });
}
```

- [ ] **Step 2: Update each generator's postProcess call to pass params**

In each of the 12 generators, change:
```typescript
ctx.commitLayer(this.postProcess(layer));
```
to:
```typescript
ctx.commitLayer(this.postProcess(layer, params));
```

And for generators with overrides:
```typescript
ctx.commitLayer(this.postProcess(layer, params, { highlights: true }));
```

- [ ] **Step 3: Run all tests, commit**

```bash
cd packages/generators && pnpm vitest run
git add packages/generators/ packages/core/src/
git commit -m "fix(generators): allow palette injection via params for UI palette switching"
```

---

### Task 4: [IMPORTANT] Add WASM Build to CI + Fix API Mismatch

**Files:**
- Modify: `.github/workflows/ci.yml`
- Modify: `packages/rust-core/crates/wasm/src/lib.rs`

- [ ] **Step 1: Fix WASM API to return Vec<u8> (matching INativeCore)**

Read `packages/rust-core/crates/wasm/src/lib.rs` and ensure all functions return `Vec<u8>` instead of mutating in-place. The key functions that need to return data:
- `merge_layers` → return new merged buffer
- `draw_line` → return new buffer with line
- `draw_circle`, `draw_rect` → same pattern

- [ ] **Step 2: Add WASM build step to CI**

Add to `.github/workflows/ci.yml` under `unit-rust` job:
```yaml
      - name: Build WASM target
        run: |
          rustup target add wasm32-unknown-unknown
          cd packages/rust-core && cargo build -p unipixel-wasm --target wasm32-unknown-unknown
```

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/ci.yml packages/rust-core/crates/wasm/
git commit -m "fix(rust): align WASM API with INativeCore interface, add WASM build to CI"
```

---

### Task 5: [IMPORTANT] Add Coverage Threshold Enforcement

**Files:**
- Modify: `packages/core/vitest.config.ts`
- Modify: `.github/workflows/ci.yml`

- [ ] **Step 1: Verify core coverage config already has thresholds**

Read `packages/core/vitest.config.ts` — it should already have thresholds at 80/75/80/80. If not, add them.

- [ ] **Step 2: Add coverage enforcement to CI**

Change the `unit-ts` job in CI from:
```yaml
- run: pnpm --filter @unipixel/core test
```
to:
```yaml
- run: pnpm --filter @unipixel/core test:coverage
```

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/ci.yml packages/core/vitest.config.ts
git commit -m "ci: enforce 80% TS coverage threshold in CI pipeline"
```

---

### Task 6: [IMPORTANT] CLI Package Scaffold

**Files:**
- Create: `packages/cli/package.json`
- Create: `packages/cli/tsconfig.json`
- Create: `packages/cli/src/cli.ts`
- Create: `packages/cli/src/NodeRenderContext.ts`

The design spec includes a CLI package but it was never implemented. Create a minimal working CLI that can generate assets.

- [ ] **Step 1: Create package.json**

```json
{
  "name": "@unipixel/cli",
  "version": "3.0.0",
  "type": "module",
  "bin": { "unipixel": "./dist/cli.js" },
  "scripts": { "build": "tsc", "start": "node dist/cli.js" },
  "dependencies": {
    "@unipixel/core": "workspace:*",
    "@unipixel/generators": "workspace:*",
    "pngjs": "^7.0.0"
  },
  "devDependencies": { "typescript": "^5.7.0" }
}
```

- [ ] **Step 2: Create NodeRenderContext**

```typescript
// packages/cli/src/NodeRenderContext.ts
import { Layer, type ILayer, type IRenderContext, type PixelImageData, type IPalette } from '@unipixel/core';

export class NodeRenderContext implements IRenderContext {
  readonly width: number;
  readonly height: number;
  private composited: Layer;
  private palette: IPalette;

  constructor(width: number, height: number, palette: IPalette) {
    this.width = width;
    this.height = height;
    this.composited = new Layer(width, height);
    this.palette = palette;
  }

  createLayer(): ILayer { return new Layer(this.width, this.height); }

  commitLayer(layer: ILayer, offset = { x: 0, y: 0 }): void {
    this.composited.merge(layer, offset.x, offset.y);
  }

  clear(): void { this.composited = new Layer(this.width, this.height); }

  toImageData(): PixelImageData {
    const data = new Uint8ClampedArray(this.width * this.height * 4);
    for (let i = 0; i < this.composited.buffer.length; i++) {
      const idx = this.composited.buffer[i] ?? 0;
      if (idx === 0) { data[i * 4 + 3] = 0; continue; }
      const rgb = this.palette.toRgb(idx);
      data[i * 4] = rgb.r;
      data[i * 4 + 1] = rgb.g;
      data[i * 4 + 2] = rgb.b;
      data[i * 4 + 3] = 255;
    }
    return { width: this.width, height: this.height, data };
  }

  getBuffer(): Layer { return this.composited; }
}
```

- [ ] **Step 3: Create minimal CLI**

```typescript
// packages/cli/src/cli.ts
import { RNG, PaletteManager, createEasternPalette } from '@unipixel/core';
import {
  GeneratorRegistry, WeaponGenerator, BuildingGenerator, TerrainGenerator,
  NatureGenerator, CharacterGenerator, CreatureGenerator, ArmorGenerator,
  ItemGenerator, VFXGenerator, UIGenerator, EquipmentGenerator, PropsGenerator,
} from '@unipixel/generators';
import { NodeRenderContext } from './NodeRenderContext.js';
import fs from 'fs';
import path from 'path';
import { PNG } from 'pngjs';

const registry = new GeneratorRegistry();
[WeaponGenerator, BuildingGenerator, TerrainGenerator, NatureGenerator,
 CharacterGenerator, CreatureGenerator, ArmorGenerator, ItemGenerator,
 VFXGenerator, UIGenerator, EquipmentGenerator, PropsGenerator,
].forEach(G => registry.register(new G()));

const palette = new PaletteManager();
palette.registerPreset('EASTERN', createEasternPalette());
palette.setPalette('EASTERN');

const args = process.argv.slice(2);
const type = args[0] ?? 'weapon';
const count = parseInt(args[1] ?? '1', 10);
const outDir = args[2] ?? './output';

const gen = registry.getAll().find(g => g.meta.category.toLowerCase() === type || g.meta.id.includes(type));
if (!gen) { console.error(`Unknown type: ${type}. Available: ${registry.getAll().map(g => g.meta.name).join(', ')}`); process.exit(1); }

fs.mkdirSync(outDir, { recursive: true });

(async () => {
  for (let i = 0; i < count; i++) {
    const ctx = new NodeRenderContext(64, 64, palette);
    const seed = Math.floor(Math.random() * 99999);
    await gen.generate(ctx, new RNG(seed), { seed });
    const imgData = ctx.toImageData();
    const png = new PNG({ width: 64, height: 64 });
    for (let j = 0; j < imgData.data.length; j++) png.data[j] = imgData.data[j]!;
    const buf = PNG.sync.write(png);
    fs.writeFileSync(path.join(outDir, `${type}_${seed}.png`), buf);
    process.stdout.write('.');
  }
  console.log(`\n${count} assets saved to ${outDir}/`);
})();
```

- [ ] **Step 4: Install, build, test**

```bash
cd packages/cli && pnpm install && pnpm build
node dist/cli.js weapon 3 ./output
ls ./output/
```

- [ ] **Step 5: Commit**

```bash
git add packages/cli/
git commit -m "feat(cli): add CLI package with NodeRenderContext and basic asset generation"
```

---

### Task 7: [IMPORTANT] Expand Rust Test Coverage

**Files:**
- Modify: `packages/rust-core/crates/core/src/render.rs`
- Modify: `packages/rust-core/crates/core/src/terrain.rs`
- Modify: `packages/rust-core/crates/core/src/utils.rs`
- Modify: `packages/rust-core/crates/core/src/rng.rs`

Add `#[cfg(test)]` modules to key Rust files. Target: render, terrain, utils, rng (4 highest-value modules).

- [ ] **Step 1: Add tests to each file**

For each file, read the source, then add a `#[cfg(test)] mod tests { ... }` at the bottom with 2-3 tests exercising the core public functions. Tests should verify:
- Functions don't panic on valid input
- Output buffers have expected size
- Deterministic output for same seed (rng)

- [ ] **Step 2: Run all Rust tests**

```bash
cd packages/rust-core && cargo test
```

- [ ] **Step 3: Commit**

```bash
git add packages/rust-core/crates/core/src/
git commit -m "test(rust): add tests for render, terrain, utils, rng modules"
```

---

### Task 8: [SUGGESTION] Fix Svelte Store Context Injection

**Files:**
- Modify: `packages/web/src/routes/+page.svelte`
- Modify: `packages/web/src/routes/+layout.svelte`
- Modify: `packages/web/src/lib/components/Canvas/PixelCanvas.svelte`
- Modify: `packages/web/src/lib/components/Generator/GeneratorPanel.svelte`
- Modify: `packages/web/src/lib/components/Gallery/AssetGrid.svelte`

Move store creation from `+page.svelte` to `+layout.svelte` using `setContext`/`getContext`. Components access stores via context instead of props.

- [ ] **Step 1: Create stores in layout with setContext**

In `+layout.svelte`:
```svelte
<script>
  import { setContext } from 'svelte';
  import '../app.css';
  import { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import { CanvasStore } from '$lib/stores/canvas.svelte.js';

  setContext('generatorStore', new GeneratorStore());
  setContext('canvasStore', new CanvasStore());

  let { children } = $props();
</script>

{@render children()}
```

- [ ] **Step 2: Update components to use getContext**

In each component that receives stores as props, replace:
```typescript
let { generatorStore }: { generatorStore: GeneratorStore } = $props();
```
with:
```typescript
import { getContext } from 'svelte';
const generatorStore = getContext<GeneratorStore>('generatorStore');
```

Update: PixelCanvas, GeneratorPanel, AssetGrid, and +page.svelte.

- [ ] **Step 3: Build and verify**

```bash
cd packages/web && pnpm build
```

- [ ] **Step 4: Commit**

```bash
git add packages/web/src/
git commit -m "refactor(web): use Svelte context for store injection instead of prop drilling"
```

---

### Task 9: [SUGGESTION] Fix Integration Test Build Dependency

**Files:**
- Modify: `.github/workflows/ci.yml`
- Modify: `vitest.config.ts`

- [ ] **Step 1: Add build step before integration tests in CI**

In ci.yml, change `integration` job:
```yaml
  integration:
    needs: [unit-ts]
    steps:
      - run: pnpm install --frozen-lockfile
      - run: pnpm build        # <-- add this
      - run: pnpm vitest run --config vitest.config.ts
```

- [ ] **Step 2: Update vitest.config.ts to resolve from source instead of dist**

Alternative (better): change aliases to point to source files so no build needed:
```typescript
resolve: {
  alias: {
    '@unipixel/core': path.resolve(__dirname, 'packages/core/src/index.ts'),
    '@unipixel/core/testing': path.resolve(__dirname, 'packages/core/src/testing/index.ts'),
    '@unipixel/generators': path.resolve(__dirname, 'packages/generators/src/index.ts'),
  },
},
```

- [ ] **Step 3: Run integration tests without pre-build**

```bash
npx vitest run --config vitest.config.ts
```

- [ ] **Step 4: Commit**

```bash
git add vitest.config.ts .github/workflows/ci.yml
git commit -m "fix(test): resolve integration tests from source, add build step to CI"
```

---

### Task 10: [SUGGESTION] Add robots.txt Checking to Collectors

**Files:**
- Create: `tools/asset-collector/sources/robots.ts`
- Modify: `tools/asset-collector/sources/opengameart.ts`

- [ ] **Step 1: Create robots.txt checker**

```typescript
// tools/asset-collector/sources/robots.ts
const cache = new Map<string, boolean>();

export async function isAllowedByRobots(url: string, userAgent: string): Promise<boolean> {
  try {
    const parsed = new URL(url);
    const robotsUrl = `${parsed.origin}/robots.txt`;
    if (cache.has(robotsUrl)) return cache.get(robotsUrl)!;

    const res = await fetch(robotsUrl, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) { cache.set(robotsUrl, true); return true; }
    const text = await res.text();

    // Simple check: look for Disallow on our path
    const lines = text.split('\n');
    let applies = false;
    for (const line of lines) {
      const trimmed = line.trim().toLowerCase();
      if (trimmed.startsWith('user-agent:')) {
        const agent = trimmed.slice(11).trim();
        applies = agent === '*' || userAgent.toLowerCase().includes(agent);
      }
      if (applies && trimmed.startsWith('disallow:')) {
        const path = trimmed.slice(9).trim();
        if (path && parsed.pathname.startsWith(path)) {
          cache.set(robotsUrl, false);
          return false;
        }
      }
    }
    cache.set(robotsUrl, true);
    return true;
  } catch {
    return true; // allow on error
  }
}
```

- [ ] **Step 2: Add check to OGA collector (before fetching art pages)**

In opengameart.ts, add before the art page fetch:
```typescript
import { isAllowedByRobots } from './robots.js';
// ... in the collect loop, before fetchText:
if (!(await isAllowedByRobots(`${BASE}${artPath}`, 'UniPixel8-Collector'))) continue;
```

- [ ] **Step 3: Commit**

```bash
git add tools/asset-collector/sources/robots.ts tools/asset-collector/sources/opengameart.ts
git commit -m "feat(collector): add robots.txt compliance checking"
```

---

### Task 11: [SUGGESTION] Fix EasternPalette INK_BLEED Color

**Files:**
- Modify: `packages/core/src/types/constants.ts`

- [ ] **Step 1: Fix INK_BLEED to use a dark ink color instead of bright red**

Change in constants.ts:
```typescript
INK_BLEED: 0x01,  // black (index 1) — proper ink color
```
from the current `0x09` (which maps to bright red `#ff1a1a`).

Also fix `PAPER_NOISE_1` to be different from `INK_BLEED`:
```typescript
PAPER_NOISE_1: 0x08,  // gray
PAPER_NOISE_2: 0x07,  // lighter gray
```

- [ ] **Step 2: Run core tests to verify no breakage**

```bash
cd packages/core && pnpm vitest run
```

- [ ] **Step 3: Commit**

```bash
git add packages/core/src/types/constants.ts
git commit -m "fix(core): correct INK_BLEED palette index to black ink instead of bright red"
```

---

### Task 12: [SUGGESTION] Remove No-Op NAPI Function

**Files:**
- Modify: `packages/rust-core/crates/napi/src/lib.rs`

- [ ] **Step 1: Remove `merge_entity_parts` function**

Read the file, find and remove the `merge_entity_parts` function that returns the base buffer unchanged (dead code).

- [ ] **Step 2: Build to verify**

```bash
cd packages/rust-core && cargo build -p unipixel-napi
```

- [ ] **Step 3: Commit**

```bash
git add packages/rust-core/crates/napi/src/lib.rs
git commit -m "chore(rust): remove no-op merge_entity_parts NAPI function"
```

---

### Task 13: [SUGGESTION] Split NAPI lib.rs (454 lines)

**Files:**
- Modify: `packages/rust-core/crates/napi/src/lib.rs`
- Create: `packages/rust-core/crates/napi/src/drawing_bindings.rs`
- Create: `packages/rust-core/crates/napi/src/render_bindings.rs`
- Create: `packages/rust-core/crates/napi/src/asset_bindings.rs`

- [ ] **Step 1: Split into 3 domain modules**

- `drawing_bindings.rs`: merge_layers, draw_line, draw_circle, draw_rect, encode_hex, decode_hex
- `render_bindings.rs`: apply_bleed_indices, apply_jitter_indices, apply_weather_indices, apply_paper_texture, apply_post_processing, apply_lighting_pass
- `asset_bindings.rs`: generate_terrain_indices, generate_nature_asset, generate_building_asset, render_item_part, extract_pixels

`lib.rs` becomes a thin re-export module.

- [ ] **Step 2: Build to verify**

```bash
cd packages/rust-core && cargo build -p unipixel-napi
```

- [ ] **Step 3: Commit**

```bash
git add packages/rust-core/crates/napi/src/
git commit -m "refactor(rust): split NAPI bindings into domain-specific modules"
```
