# UniPixel-8 Project Modernization Design

**Date:** 2026-04-11
**Status:** Approved
**Approach:** Core-First Parallel Track (Approach C)

## Goals

1. Agent-friendly codebase structure (clear module boundaries, small files, strong types)
2. Full TypeScript migration (14.6K JS lines)
3. All 12 generators fully implemented
4. Test coverage 80%+ (Unit + E2E + Visual Regression + Rust)
5. Rust dual-target (WASM for browser, NAPI for CLI)
6. Svelte 5 frontend (replacing experimental React + vanilla JS)
7. Binary data format (MessagePack) + lazy loading

## Decisions

| Item | Decision |
|------|----------|
| Approach | Core-First Parallel Track |
| TypeScript | Full migration |
| Data format | MessagePack binary + Lazy Loading with LRU cache |
| Generators | All 12 fully implemented |
| Rust | Expand aggressively, dual target WASM/NAPI |
| Frontend | Svelte 5 |
| Testing | Comprehensive: 80%+ coverage |
| Deployment | Static build first, hosting TBD |

---

## Section 1: Project Structure

Monorepo with pnpm workspace. 5 packages with clear dependency direction.

```
asset-generator/
├── packages/
│   ├── core/                      # Pure engine (browser/Node agnostic)
│   │   ├── src/
│   │   │   ├── types/             # Shared types & interfaces
│   │   │   │   ├── generator.ts   # IGenerator, GeneratorMeta, ParamSchema
│   │   │   │   ├── layer.ts       # ILayer, PixelBuffer
│   │   │   │   ├── palette.ts     # IPalette, ColorIndex
│   │   │   │   ├── mask.ts        # IMask, MaskData
│   │   │   │   └── renderer.ts    # IRenderContext
│   │   │   ├── engine/
│   │   │   │   ├── Layer.ts
│   │   │   │   ├── LayerEffects.ts
│   │   │   │   ├── HexCodec.ts
│   │   │   │   ├── NativeCore.ts  # Singleton loader (replaces 8 duplicates)
│   │   │   │   └── PostProcess.ts
│   │   │   ├── palette/
│   │   │   │   ├── PaletteManager.ts
│   │   │   │   └── EasternPalette.ts
│   │   │   ├── mask/
│   │   │   │   ├── MaskManager.ts
│   │   │   │   └── MaskLoader.ts  # Lazy loading + binary decoding
│   │   │   ├── data/
│   │   │   │   ├── BinaryCodec.ts # MessagePack encode/decode
│   │   │   │   └── AssetManifest.ts
│   │   │   ├── testing/
│   │   │   │   └── MockRenderContext.ts  # Shared test utility
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── generators/                # Generator modules (depends on core)
│   │   ├── src/
│   │   │   ├── base/
│   │   │   │   └── BaseGenerator.ts
│   │   │   ├── building/
│   │   │   │   ├── BuildingGenerator.ts
│   │   │   │   ├── BuildingGenerator.test.ts
│   │   │   │   ├── types.ts
│   │   │   │   ├── isometric.ts
│   │   │   │   ├── topdown.ts
│   │   │   │   └── side.ts
│   │   │   ├── terrain/
│   │   │   ├── nature/
│   │   │   ├── weapon/
│   │   │   ├── character/
│   │   │   ├── creature/
│   │   │   ├── armor/
│   │   │   ├── item/
│   │   │   ├── vfx/
│   │   │   ├── ui/
│   │   │   ├── equipment/
│   │   │   ├── props/
│   │   │   ├── registry.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── rust-core/                 # Rust engine (dual target)
│   │   ├── Cargo.toml             # workspace root
│   │   ├── crates/
│   │   │   ├── core/              # Pure Rust logic (no binding deps)
│   │   │   │   └── src/
│   │   │   │       ├── lib.rs
│   │   │   │       ├── drawing.rs
│   │   │   │       ├── render.rs
│   │   │   │       ├── noise.rs
│   │   │   │       ├── terrain.rs
│   │   │   │       ├── nature.rs
│   │   │   │       ├── architecture.rs
│   │   │   │       ├── character.rs    # new
│   │   │   │       ├── creature.rs     # new
│   │   │   │       ├── effects.rs
│   │   │   │       ├── dithering.rs
│   │   │   │       ├── upscale.rs
│   │   │   │       └── codec.rs        # MessagePack decoding
│   │   │   ├── napi/              # CLI NAPI bindings
│   │   │   │   └── src/lib.rs
│   │   │   └── wasm/              # Browser WASM bindings
│   │   │       └── src/lib.rs
│   │   └── tests/
│   │
│   ├── web/                       # Svelte frontend
│   │   ├── src/
│   │   │   ├── lib/
│   │   │   │   ├── components/
│   │   │   │   │   ├── Canvas/
│   │   │   │   │   ├── Generator/
│   │   │   │   │   ├── Gallery/
│   │   │   │   │   ├── Toolbar/
│   │   │   │   │   └── Layout/
│   │   │   │   ├── stores/
│   │   │   │   │   ├── generator.svelte.ts
│   │   │   │   │   ├── canvas.svelte.ts
│   │   │   │   │   ├── gallery.svelte.ts
│   │   │   │   │   └── wasm.svelte.ts
│   │   │   │   ├── wasm/
│   │   │   │   │   ├── loader.ts
│   │   │   │   │   └── pkg/
│   │   │   │   └── engine/
│   │   │   │       └── BrowserRenderContext.ts
│   │   │   ├── routes/
│   │   │   └── app.html
│   │   ├── svelte.config.js
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── cli/                       # CLI application
│       ├── src/
│       │   ├── cli.ts
│       │   ├── NodeRenderer.ts
│       │   └── commands/
│       ├── package.json
│       └── tsconfig.json
│
├── data/                          # Separated from packages
│   ├── masks/                     # .msgpack binary files
│   ├── db/
│   ├── palettes/
│   └── manifests/
│
├── tools/
│   └── convert-masks.ts           # JSON -> MessagePack converter
│
├── tests/
│   ├── e2e/
│   └── integration/
│
├── package.json                   # Workspace root
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

**Dependency direction:** `core` <- `generators` <- `web`, `cli`. `rust-core` <- `core` (WASM), `cli` (NAPI).

**Design principles:**
- Each generator is an independent folder — agents can work on one without affecting others
- Tests co-located with source (`.test.ts` next to source file)
- Data separated from code packages
- Single file target: under 200 lines

---

## Section 2: Type System & Core Interfaces

### Unified interfaces

```typescript
// IRenderContext — replaces direct Canvas 2D and Layer buffer mix
export interface IRenderContext {
  readonly width: number;
  readonly height: number;
  createLayer(): ILayer;
  commitLayer(layer: ILayer, offset?: { x: number; y: number }): void;
  toImageData(): ImageData;
  clear(): void;
}

// ILayer — pixel buffer operations
export interface ILayer {
  readonly width: number;
  readonly height: number;
  readonly buffer: Uint8Array;
  setPixel(x: number, y: number, colorIndex: number): void;
  getPixel(x: number, y: number): number;
  merge(other: ILayer, offsetX?: number, offsetY?: number): this;
  clone(): ILayer;
  fill(colorIndex: number): this;
  drawRect(x: number, y: number, w: number, h: number, colorIndex: number): this;
  drawLine(x0: number, y0: number, x1: number, y1: number, colorIndex: number): this;
  drawCircle(cx: number, cy: number, radius: number, colorIndex: number, filled: boolean): this;
}

// IGenerator — unified generator contract
export interface IGenerator {
  readonly meta: GeneratorMeta;
  getSchema(): ParamSchema;
  generate(ctx: IRenderContext, rng: IRNG, params: Record<string, unknown>): Promise<void>;
}

export interface GeneratorMeta {
  readonly id: string;
  readonly name: string;
  readonly category: GeneratorCategory;
  readonly icon: string;
}

export interface ParamDef {
  type: 'number' | 'select' | 'boolean' | 'range';
  value: number | string | boolean;
  label: string;
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
}

export type ParamSchema = Record<string, ParamDef>;

// IRNG — deterministic random
export interface IRNG {
  next(): number;
  range(min: number, max: number): number;
  pick<T>(arr: T[]): T;
  seed: number;
}

// INativeCore — Rust acceleration interface
export interface INativeCore {
  mergeLayers(base: Uint8Array, bw: number, bh: number,
              top: Uint8Array, tw: number, th: number, ox: number, oy: number): Uint8Array;
  drawLine(buf: Uint8Array, w: number, h: number,
           x0: number, y0: number, x1: number, y1: number, val: number): Uint8Array;
  drawCircle(buf: Uint8Array, w: number, h: number,
             cx: number, cy: number, r: number, val: number, filled: boolean): Uint8Array;
  drawRect(buf: Uint8Array, w: number, h: number,
           x: number, y: number, rw: number, rh: number, val: number): Uint8Array;
  applyBleedIndices(buf: Uint8Array, w: number, h: number,
                    prob: number, colorIdx: number, seed: number): Uint8Array;
  generateBuildingAsset(...args: unknown[]): Uint8Array;
  generateNatureAsset(...args: unknown[]): Uint8Array;
  generateTerrainTile(...args: unknown[]): Uint8Array;
}
```

### NativeCore singleton

Replaces 8+ duplicate loading patterns across generators:

```typescript
// packages/core/src/engine/NativeCore.ts
let instance: INativeCore | null = null;
let loaded = false;

export function getNativeCore(): INativeCore | null {
  if (loaded) return instance;
  loaded = true;
  try {
    if (typeof window !== 'undefined') {
      instance = (window as any).__wasmCore ?? null;
    } else {
      instance = require('@unipixel/rust-core');
    }
  } catch { /* fallback to JS */ }
  return instance;
}

export async function initWasmCore(): Promise<INativeCore | null> {
  if (typeof window === 'undefined') return getNativeCore();
  const wasm = await import('@unipixel/rust-core/wasm');
  instance = wasm;
  loaded = true;
  return instance;
}
```

### Key changes

| Current | After |
|---------|-------|
| `generate(renderer, width, height, rng, params)` | `generate(ctx: IRenderContext, rng: IRNG, params)` |
| Direct Canvas 2D API (BuildingGenerator) | Layer-based unified, Canvas only at final output |
| `BaseGenerator` + `Generator` coexisting | Single `IGenerator` interface |
| Native loading duplicated 8+ times | `getNativeCore()` singleton |
| `NodeRenderer` Canvas 2D simulation | `IRenderContext` implementation (no Canvas shim) |

---

## Section 3: Rust Dual-Target Architecture

### Cargo workspace structure

```
packages/rust-core/
├── Cargo.toml              # workspace root
├── crates/
│   ├── core/               # Pure Rust logic (no binding deps)
│   │   ├── Cargo.toml
│   │   └── src/
│   │       ├── lib.rs
│   │       ├── drawing.rs      # Line, circle, rect rasterization
│   │       ├── render.rs       # Layer compositing, blending
│   │       ├── noise.rs        # Perlin, Simplex noise
│   │       ├── terrain.rs
│   │       ├── nature.rs
│   │       ├── architecture.rs
│   │       ├── character.rs    # new
│   │       ├── creature.rs     # new
│   │       ├── effects.rs      # Post-processing (bleed, jitter, paper)
│   │       ├── dithering.rs    # Floyd-Steinberg
│   │       ├── upscale.rs      # HQ2x
│   │       └── codec.rs        # MessagePack decoding
│   │
│   ├── napi/               # Node.js NAPI bindings (thin wrapper)
│   │   ├── Cargo.toml
│   │   └── src/lib.rs
│   │
│   └── wasm/               # Browser WASM bindings (thin wrapper)
│       ├── Cargo.toml
│       └── src/lib.rs
│
└── tests/
```

### Core separation principle

```rust
// crates/core/src/drawing.rs — pure algorithm, no binding deps
pub fn draw_line(buf: &mut [u8], w: usize, h: usize,
                 x0: i32, y0: i32, x1: i32, y1: i32, val: u8) { ... }

// crates/napi/src/lib.rs — thin NAPI wrapper
#[napi]
pub fn draw_line(buf: Buffer, w: u32, ...) -> Buffer {
    let mut data = buf.to_vec();
    core::drawing::draw_line(&mut data, ...);
    data.into()
}

// crates/wasm/src/lib.rs — thin WASM wrapper
#[wasm_bindgen]
pub fn draw_line(buf: &[u8], w: u32, ...) -> Vec<u8> {
    let mut data = buf.to_vec();
    core::drawing::draw_line(&mut data, ...);
    data
}
```

### JS to Rust migration targets

| Current JS module | Rust module | Reason |
|-------------------|-------------|--------|
| `Perlin.js` | `noise.rs` | CPU-intensive, per-pixel |
| `FloydSteinbergDithering.js` | `dithering.rs` | Full image traversal |
| `Upscaler.js` (HQ2x) | `upscale.rs` | Pixel pattern matching |
| `EdgeDetector.js` (Sobel) | `effects.rs` | Kernel convolution |
| `AntiAliasing.js` | `effects.rs` | Sub-pixel operations |
| `PostProcessPipeline.js` | `effects.rs` | Batched effect chain |
| MaskLoader (binary decode) | `codec.rs` | MessagePack parsing |

### Build scripts

```json
{
  "build:wasm": "wasm-pack build crates/wasm --target web --out-dir ../../web/src/lib/wasm/pkg",
  "build:napi": "cd crates/napi && napi build --release",
  "build:rust": "npm run build:wasm && npm run build:napi",
  "test:rust": "cargo test"
}
```

### Notes

- Rust core tests run via pure `cargo test` — fast, no bindings needed
- NAPI/WASM wrappers are thin conversion layers only — no logic
- JS fallback remains in `core` package, auto-switches when WASM loads
- `rayon` used in NAPI only (WASM threading still limited)

---

## Section 4: Data Layer

### Binary format: MessagePack

- 40-60% size reduction vs JSON
- Schema-free, 1:1 JSON compatible (easy migration)
- Mature libraries: Rust (`rmp-serde`) + JS (`@msgpack/msgpack`)
- WASM-accelerated decoding possible

### Mask file structure

```typescript
export interface MaskFile {
  meta: {
    category: string;
    variant: string;
    width: number;
    height: number;
  };
  pixels: Uint8Array;
}
```

### Lazy loading + LRU cache

```typescript
export class MaskLoader {
  private cache = new Map<string, MaskFile>();
  private index: MaskIndex;
  private maxCacheSize: number;  // default 50MB

  async init(): Promise<void>;                              // Load index only (few KB)
  async getMask(category: string, variant: string): Promise<MaskFile>;  // On-demand
  async preloadCategory(category: string): Promise<void>;   // On generator selection
}
```

### Index file

```typescript
// data/masks/index.msgpack — loaded at app start (few KB)
{
  "terrain": { "variants": ["grass_01", ...], "count": 100, "totalSize": 4200000 },
  "building": { ... },
  ...
}
```

### Loading strategy by environment

| Environment | Method |
|-------------|--------|
| Browser | `fetch('/data/masks/terrain/grass_01.msgpack')` |
| CLI (Node.js) | `fs.readFile('./data/masks/...')` |
| Tests | In-memory mock or small fixture files |

### Migration tool

`tools/convert-masks.ts` — batch converts 6,273 JSON files to MessagePack, generates index, outputs size comparison report.

### Improvements

| Aspect | Current | After |
|--------|---------|-------|
| Initial load | 307MB all parsed | Index only (few KB) |
| Mask size | ~307MB JSON | ~120-180MB msgpack |
| Parse speed | JSON.parse (JS) | msgpack + Rust WASM decode |
| Memory | All resident | LRU cache (50MB cap) |
| Generator switch | Instant (already loaded) | Category preload (~hundreds of ms) |

---

## Section 5: Generator Architecture

### Unified base class

```typescript
export abstract class BaseGenerator implements IGenerator {
  abstract readonly meta: GeneratorMeta;
  abstract getSchema(): ParamSchema;
  abstract generate(ctx: IRenderContext, rng: IRNG, params: Record<string, unknown>): Promise<void>;

  protected getNative(): INativeCore | null {
    return getNativeCore();
  }

  protected adjustBrightness(colorIdx: number, percent: number, palette: IPalette): number { ... }
  protected getClosestColor(r: number, g: number, b: number, palette: IPalette): number { ... }
}
```

### Per-generator folder structure (consistent pattern)

```
packages/generators/src/building/
├── BuildingGenerator.ts       # Main generator (< 200 lines)
├── BuildingGenerator.test.ts  # Unit tests
├── types.ts                   # Building-specific types
├── isometric.ts               # Isometric rendering
├── topdown.ts                 # Top-down rendering
└── side.ts                    # Side-view rendering
```

### 12 Generator implementation plan

| Generator | Current state | Strategy | Rust accel |
|-----------|--------------|----------|------------|
| Building | Fully implemented (351 lines) | TS migration + split by view mode | `architecture.rs` |
| Terrain | Fully implemented (256 lines) | TS migration, cellular automata + autotiling | `terrain.rs` |
| Nature | Fully implemented (207 lines) | TS migration, fractal tree growth | `nature.rs` |
| Weapon | Fully implemented | TS migration | existing |
| Character | Strategy wrapper | Absorb strategy, mask-based part composition | `character.rs` new |
| Creature | Strategy wrapper | Body segments + procedural form generation | `creature.rs` new |
| Armor | Strategy wrapper | Equipment slot system + mask overlay | shared `render.rs` |
| Item | Strategy wrapper | Category-based procedural (potions, scrolls, gems) | shared `render.rs` |
| VFX | Strategy wrapper | Particle system + lightning + fire | `effects.rs` extend |
| UI | Strategy wrapper | Buttons, frames, icon frames | not needed (simple shapes) |
| Equipment | Placeholder | Non-weapon equipment (shields, rings, accessories). Distinct from Armor (body armor sets). | shared `render.rs` |
| Props | Placeholder | Environment props (barrels, crates, torches) | shared `render.rs` |

### Strategy pattern removal

Current Modular*Strategy classes are absorbed into generators directly:

```
Current: CharacterGenerator -> ModularCharacterStrategy.generate()
After:   CharacterGenerator.generate() (direct implementation)
```

Rationale: Strategy classes have 1:1 correspondence with generators — unnecessary indirection. Complex generators use sub-module file splitting instead.

### File size rule

- Target: under 200 lines per file
- When exceeded: split rendering logic into sub-modules (e.g., `isometric.ts`, `topdown.ts`)
- Goal: agent can see entire file within context window

---

## Section 6: Svelte Frontend

### App structure

```
packages/web/src/
├── lib/
│   ├── components/
│   │   ├── Canvas/
│   │   │   ├── PixelCanvas.svelte
│   │   │   └── CanvasControls.svelte
│   │   ├── Generator/
│   │   │   ├── GeneratorPanel.svelte
│   │   │   ├── ParamControl.svelte
│   │   │   └── GeneratorIcon.svelte
│   │   ├── Gallery/
│   │   │   ├── AssetGrid.svelte
│   │   │   └── AssetCard.svelte
│   │   ├── Toolbar/
│   │   │   ├── TopBar.svelte
│   │   │   └── ExportMenu.svelte
│   │   └── Layout/
│   │       └── AppShell.svelte
│   ├── stores/
│   │   ├── generator.svelte.ts
│   │   ├── canvas.svelte.ts
│   │   ├── gallery.svelte.ts
│   │   └── wasm.svelte.ts
│   ├── wasm/
│   │   ├── loader.ts
│   │   └── pkg/
│   └── engine/
│       └── BrowserRenderContext.ts
├── routes/
│   ├── +page.svelte
│   └── +layout.svelte
├── app.html
└── app.css
```

### Svelte 5 Runes state management

```typescript
// generator.svelte.ts
class GeneratorStore {
  registry = $state<IGenerator[]>([]);
  current = $state<IGenerator | null>(null);
  params = $state<Record<string, unknown>>({});
  isGenerating = $state(false);

  select(generator: IGenerator) { ... }
  updateParam(key: string, value: unknown) { ... }
}
```

Context-based injection (not global singleton):

```typescript
export function createGeneratorStore() {
  return setContext('generator', new GeneratorStore());
}
export function getGeneratorStore() {
  return getContext<GeneratorStore>('generator');
}
```

### BrowserRenderContext

Implements `IRenderContext`, bridges Layer buffer to Canvas:

```typescript
export class BrowserRenderContext implements IRenderContext {
  createLayer(): ILayer { return new Layer(this.width, this.height); }
  commitLayer(layer: ILayer, offset?): void {
    // Layer buffer -> ImageData -> Canvas putImageData
  }
  clear(): void { this.ctx.clearRect(0, 0, this.width, this.height); }
  toImageData(): ImageData { ... }
}
```

### Key changes from current App.js

| Current | After |
|---------|-------|
| `document.getElementById(...)` | Svelte reactive bindings |
| `UIManager` class with DOM manipulation | Svelte components |
| `renderCache = new Map()` manual | Store `$state` reactive cache |
| `ModeManager` mode switching | SvelteKit routes or state branching |

---

## Section 7: Test Strategy

### Test pyramid (80%+ coverage target)

```
         / Visual Regression \           <- Snapshot comparison (few)
        /  E2E (Playwright)   \          <- Full pipeline (medium)
       / Integration (cross-pkg) \       <- Module interaction (medium)
      /  Unit (Vitest + cargo)    \      <- Individual functions (many)
```

### Level 1: Unit tests

| Package | Framework | Target | Coverage |
|---------|-----------|--------|----------|
| core | Vitest | Layer, HexCodec, BinaryCodec, MaskLoader, PaletteManager | 90% |
| generators | Vitest | All 12 generators | 80% |
| cli | Vitest | NodeRenderer, parseArgs, commands | 80% |
| rust-core | cargo test | drawing, noise, terrain, nature, architecture, effects, codec | 85% |

### Common test patterns (all generators)

1. **Non-empty output** — minimum N non-transparent pixels
2. **Deterministic seed** — same seed -> same output
3. **Bounds respected** — no out-of-canvas writes
4. **Parameter validity** — all schema option combinations work without error
5. **Native/JS equivalence** — WASM result matches JS fallback result

### MockRenderContext (shared test utility)

```typescript
// packages/core/src/testing/MockRenderContext.ts
export class MockRenderContext implements IRenderContext {
  createLayer(): ILayer { ... }
  commitLayer(layer: ILayer, offset?): void { ... }

  // Test helpers
  getNonTransparentPixelCount(): number { ... }
  hasOutOfBoundsWrite(): boolean { ... }
  toBuffer(): Uint8Array { ... }
}
```

### Level 2: Integration tests

- Full pipeline: Generator -> RenderContext -> image output
- All 12 asset types generate without errors
- WASM and JS produce equivalent output

### Level 3: E2E (Playwright)

```
tests/e2e/
├── generator-smoke.spec.ts
├── batch-workflow.spec.ts
├── parameter-controls.spec.ts
├── wasm-loading.spec.ts
├── export-pipeline.spec.ts
└── responsive-layout.spec.ts
```

### Level 4: Visual regression

Playwright `toHaveScreenshot()` with `maxDiffPixelRatio: 0.01` (1% tolerance).

### Rust tests

Standard `#[cfg(test)]` modules within each Rust source file. Test boundary conditions, clipping, determinism.

### CI pipeline

```yaml
jobs:
  unit-ts:
    - pnpm test --filter @unipixel/core --filter @unipixel/generators --filter @unipixel/cli
    - pnpm coverage  # fail below 80%

  unit-rust:
    - cargo test
    - cargo tarpaulin --out Xml

  e2e:
    needs: [unit-ts, unit-rust]
    - pnpm build:wasm
    - pnpm --filter @unipixel/web dev &
    - pnpm playwright test

  visual:
    needs: [e2e]
    - pnpm playwright test --project=visual-regression
```

---

## Section 8: Agent Team & Parallelization

### Execution tracks

```
Track 0: Foundation (sequential, main agent)
  TS config, ESLint/Prettier, monorepo, CI scaffolding
  |
  v
Track 1: Core build (sequential, main agent)
  types/ interfaces -> Layer.ts -> HexCodec.ts -> PaletteManager.ts ->
  BinaryCodec.ts -> MaskLoader.ts -> NativeCore singleton -> MockRenderContext
  |
  v
Track 2 + 3: Parallel zone
  Track 2: Generators (worktrees, up to 12 parallel agents)
  Track 3: Svelte UI (worktree, 1-2 agents)
  |
  v
Track 4: Integration (sequential, main agent)
  Rust dual build -> WASM integration -> E2E tests ->
  Visual Regression -> CLI migration -> final verification
```

### Agent boundaries (conflict prevention)

| Agent | Allowed scope | Never modify |
|-------|--------------|--------------|
| Generator agent A-L | `packages/generators/src/{own folder}/` only | core, web, other generators |
| UI agent | `packages/web/` only | core, generators, rust-core |
| Rust agent | `packages/rust-core/` only | all JS/TS |
| Integration agent | `tests/e2e/`, `tests/integration/`, CI config | package internals |

### Agent context template

Each generator agent receives:
- Working scope: `packages/generators/src/{name}/` only
- Interface contracts: full `core/types/` interfaces
- Required test patterns: 5 common patterns
- File size rule: under 200 lines per file
- Reference: BuildingGenerator (for migration targets)
- Mask data: `data/masks/{category}/` structure

### Review checkpoints

- Track 0 complete -> Review (foundation verified)
- Track 1 complete -> Review (interface contracts frozen)
- Track 2/3 each agent complete -> Individual review
- Post-merge -> Integration review
- Track 4 complete -> Final review

### Parallelism

| Track | Concurrent agents | Parallel? |
|-------|-------------------|-----------|
| Track 0 | 1 (main) | Sequential (blocking) |
| Track 1 | 1 (main) | Sequential (blocking) |
| Track 2 | Up to 12 (per generator) | Fully parallel |
| Track 3 | 1-2 (UI) | Parallel with Track 2 |
| Track 4 | 1 (main) | Sequential (blocking) |

Realistic: run 3-4 agents at a time, assign next generator as each completes.
