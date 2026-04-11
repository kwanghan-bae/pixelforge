# UniPixel-8

Free procedural pixel art asset generator for indie game developers.

Browse, customize, and download game-ready pixel art — weapons, characters, buildings, creatures, and more. All assets are procedurally generated, unique, and free to use.

**[Live Demo →](http://localhost:5173)** · `pnpm dev`

---

## Quick Start

```bash
pnpm install
pnpm build
pnpm dev          # → http://localhost:5173
```

## Features

- **20 asset categories** — Weapon, Character, Creature, Building, Terrain, Nature, Armor, Item, VFX, UI, Equipment, Props + 8 more
- **Immersive gallery** — Browse 48+ pre-generated assets, filter by category and size
- **Studio overlay** — Click any asset to customize parameters, generate variations, export PNG
- **Command palette** — ⌘K to search and filter instantly
- **3 resolutions** — 16×16, 32×32, 64×64
- **PostProcess pipeline** — Auto-shading, colored outlines, ambient occlusion, dithering, specular highlights
- **Deterministic seeds** — Same seed always produces the same asset
- **CLI batch generation** — Generate hundreds of assets from the command line
- **Rust acceleration** — WASM (browser) + NAPI (CLI) dual-target native performance

## Architecture

```
packages/
├── core/          # TypeScript engine (Layer, RNG, HexCodec, PaletteManager, Pipeline)
├── generators/    # 12 procedural generators (Weapon, Building, Terrain, ...)
├── web/           # SvelteKit 5 frontend (Explore gallery + Studio overlay)
├── cli/           # CLI batch asset generation (node-based)
└── rust-core/     # Cargo workspace (pure core + NAPI bindings + WASM bindings)

tools/
└── asset-collector/  # Reference data pipeline (OGA, Kenney, game-icons → statistical rules)

data/
└── reference-rules/  # Extracted patterns from 12,000+ reference sprites
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | SvelteKit 5, Svelte 5 runes, glassmorphism CSS |
| Engine | TypeScript (strict), Layer pixel buffers, 256-color palette |
| Generators | 12 procedural algorithms, PostProcessPipeline (5 effects) |
| Native | Rust, napi-rs (CLI), wasm-bindgen (browser) |
| Testing | Vitest (207 tests), cargo test (28 tests) |
| CI | GitHub Actions (TS + Rust + integration + build) |

## Usage

### Web UI (Explore + Studio)

```bash
pnpm dev
```

- **Explore**: Browse the immersive asset grid. Filter by category pills and size chips.
- **Studio**: Click any asset → overlay opens with live preview, parameter controls, and variation generation.
- **⌘K**: Open command palette to search categories instantly.
- **Download**: Hover any card → "↓ PNG" button. Or export from Studio.

### CLI Batch Generation

```bash
# Generate 10 weapon assets
node packages/cli/dist/cli.js weapon 10 ./output

# Generate 50 buildings
node packages/cli/dist/cli.js building 50 ./output
```

### Asset Reference Collection

Collects free CC0/CC-BY pixel art from OpenGameArt, Kenney, and game-icons.net. Extracts statistical rules (silhouette, shading, color, structure) — original pixels are deleted, only patterns kept.

```bash
pnpm collect-and-analyze --categories weapon,character --sources opengameart,kenney,gameicons --limit 500
```

## PostProcess Pipeline

Every generated asset passes through 5 pixel art effects:

| Effect | What it does |
|--------|-------------|
| **AutoShading** | Top-left light source, highlight/shadow on edges |
| **SelOutline** | Colored outline (50% darker) around silhouette |
| **AmbientOcclusion** | Darken concave areas (6+ neighbors) |
| **Dithering** | Checkerboard blend at color boundaries |
| **SubPixelHighlight** | Bright specular point on convex surfaces |

Generators control which effects apply:
- Weapons/Armor: all + highlights
- Terrain: all + dithering
- VFX: no shading/outline
- UI: no ambient occlusion

## Testing

```bash
pnpm test              # All TypeScript tests (207)
pnpm test:integration  # Cross-package integration tests
cd packages/rust-core && cargo test  # Rust tests (28)
```

## Project Structure

```
207 TypeScript tests + 28 Rust tests = 235 total
12 generators × 5 test patterns each = 60 generator tests
5 pipeline effects with unit tests
4 sprite analyzers with unit tests
```

## License

Generated assets are procedurally created and free to use in any project, including commercial games. The engine source code license is separate from the generated output.
