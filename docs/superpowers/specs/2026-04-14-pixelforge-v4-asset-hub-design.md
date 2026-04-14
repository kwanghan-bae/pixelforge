# PixelForge v4 — Free 2D Game Asset Hub Design

**Date:** 2026-04-14
**Status:** Approved

## Vision

"이 세상 모든 무료 2D 게임 에셋을 한곳에서."

Generator 완전 폐기. 자동 수집 파이프라인 + 원본 PNG 직접 서빙 + 뛰어난 UX.

## Core Decisions

| Decision | Choice |
|----------|--------|
| Asset scope | 2D game assets (all styles, not just pixel art) |
| Generator | Removed entirely |
| Classification | Source metadata + rule-based (file pattern, size, folder structure) |
| Revenue | Google AdSense (banner in grid, sidebar) |
| Architecture | Fully static (CDN). Background loading via Web Worker |
| Sources | OGA, Kenney, game-icons, LPC, GitHub CC0 repos |

## Category System

### Primary Tabs (Asset Type)

| Tab | Description |
|-----|-------------|
| **Characters** | Heroes, NPCs, enemies, portraits, walk cycles, attack animations |
| **Tilesets** | Ground, walls, platforms, dungeon tiles, nature tiles |
| **Objects** | Props, furniture, weapons, armor, items, food, treasure |
| **UI** | Buttons, frames, health bars, inventory slots, cursors, menus |
| **Icons** | Item icons, skill icons, status icons, minimap icons |
| **Backgrounds** | Parallax layers, sky, dungeon, forest, city, cave |
| **Effects** | Fire, ice, lightning, smoke, explosion, heal, particle |
| **Fonts** | Pixel fonts, bitmap fonts, decorative game fonts |

### Filter Chips (Multi-Select)

| Filter | Values |
|--------|--------|
| **Content** | weapon, armor, nature, building, creature, vehicle, food, potion, door, chest... |
| **Style** | pixel-art, hd-2d, hand-drawn, 1-bit, voxel, vector |
| **Size** | 16px, 32px, 64px, 128px+ |
| **Perspective** | top-down, side-scroll, isometric, 3/4-view |
| **Genre** | rpg, platformer, roguelike, sci-fi, fantasy, modern, horror |
| **License** | CC0, CC-BY, CC-BY-SA |

### Auto-Classification Rules

```
1. Source metadata (OGA tags, Kenney pack name, filename keywords)
2. File pattern matching:
   - *_walk_*, *_idle_*, *_attack_* → Characters
   - *_tile_*, *_tileset_*, *_ground_* → Tilesets
   - *_icon_*, *_skill_*, *_item_icon_* → Icons
   - *_btn_*, *_button_*, *_frame_*, *_ui_* → UI
   - *_bg_*, *_background_*, *_sky_* → Backgrounds
   - *_fx_*, *_effect_*, *_particle_* → Effects
3. Image dimensions:
   - Exactly square (16x16, 32x32, 64x64) → likely icon/tile/sprite
   - Very wide (>4:1) → likely spritesheet → split into frames
   - Large (>256px) → likely tilemap → split into tiles
4. Folder structure (Kenney: Tiles/, Characters/, UI/)
```

## Data Architecture

### File Structure

```
packages/web/static/
├── assets/
│   ├── characters/
│   │   ├── index.json         ← [{id, file, license, author, source, tags, w, h}]
│   │   ├── hero_walk_01.png
│   │   ├── skeleton_idle.png
│   │   └── ...
│   ├── tilesets/
│   │   ├── index.json
│   │   └── *.png
│   ├── objects/
│   ├── ui/
│   ├── icons/
│   ├── backgrounds/
│   ├── effects/
│   └── fonts/
```

### Index JSON Format (per category)

```json
[
  {
    "id": "char_hero_walk_01",
    "file": "hero_walk_01.png",
    "license": "CC0",
    "author": "Kenney",
    "source": "kenney.nl",
    "sourceUrl": "https://kenney.nl/assets/tiny-dungeon",
    "tags": ["character", "hero", "walk-cycle", "pixel-art", "16px", "rpg", "fantasy"],
    "w": 16,
    "h": 16
  }
]
```

### Estimated Scale

| Source | Estimated Assets | License |
|--------|-----------------|---------|
| OpenGameArt | 5,000-10,000 (after spritesheet split) | CC0/CC-BY/CC-BY-SA |
| Kenney | 2,000-5,000 (individual tiles from packs) | CC0 |
| game-icons | 4,229 (SVG→PNG) | CC-BY-3.0 |
| LPC Spritesheet | 1,000-3,000 (character parts) | CC-BY-SA |
| GitHub repos | 500-1,000 | CC0/MIT |
| **Total** | **~15,000-25,000** | |

## Performance Architecture

### Progressive Loading Strategy

```
T=0s:    HTML + CSS + minimal JS bundle loads
T=0.5s:  First category index.json fetched (20 assets shown)
         → User sees content immediately
T=1-3s:  Web Worker starts loading remaining 7 category indices
         → Background thread, UI stays responsive
T=3-10s: All indices in memory. Search index built in Web Worker.
         → Full search/filter now available
Ongoing: Intersection Observer lazy-loads images as user scrolls
         → Only visible images use bandwidth
Cache:   Service Worker caches all indices + recently viewed images
         → Revisits are instant (0 network)
```

### Size Budget

| Component | Target Size |
|-----------|------------|
| HTML + CSS + JS bundle | < 200KB gzipped |
| Per-category index.json | < 100KB each (1,000 entries × ~100 bytes) |
| Total indices (8 categories) | < 800KB |
| Individual PNG asset | 1-10KB each |
| Template manifest | DELETED (was 19MB) |

## Pages

### / (Main Gallery)

```
[PIXELFORGE header] [Explore] [Packs] [About] [⌘K]

[Characters] [Tilesets] [Objects] [UI] [Icons] [Backgrounds] [Effects] [Fonts]

Style: pixel-art ×  |  Size: 32px ×  |  License: CC0 ×  |  Clear All

┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐
│     │ │     │ │     │ │     │ │ AD  │ │     │ │     │
│ PNG │ │ PNG │ │ PNG │ │ PNG │ │SENSE│ │ PNG │ │ PNG │
│     │ │     │ │     │ │     │ │     │ │     │ │     │
│CC0  │ │CC-BY│ │CC0  │ │CC0  │ │     │ │CC-BY│ │CC0  │
└─────┘ └─────┘ └─────┘ └─────┘ └─────┘ └─────┘ └─────┘

(repeat rows... infinite scroll / Load More 100 at a time)
```

AdSense: every 3rd row, one card slot replaced with ad unit.

### /asset/{id} (Detail Page)

```
┌────────────────────────────────────────────┐
│                                            │
│    [Large Preview 256px, pixelated]        │
│                                            │
│    Fantasy Sword                           │
│    by Kenney · CC0 · kenney.nl             │
│    Tags: weapon, sword, pixel-art, rpg     │
│    Size: 32×32 · PNG                       │
│                                            │
│    [↓ Download PNG]  [Copy Attribution]    │
│                                            │
│    ── More from this source ──             │
│    [asset] [asset] [asset] [asset]         │
│                                            │
│    ── Similar assets ──                    │
│    [asset] [asset] [asset] [asset]         │
│                                            │
│    [AdSense Banner]                        │
└────────────────────────────────────────────┘
```

### /packs (Curated Packs)

Pre-composed packs of related assets for common game types:
- RPG Starter Pack (characters + weapons + items + tiles)
- Dungeon Crawler Kit (tiles + monsters + props + effects)
- Platformer Pack (characters + platforms + backgrounds + coins)
- UI Complete Kit (buttons + frames + icons + fonts)

Each pack: curated list of asset IDs, thumbnail grid, one-click ZIP download.

### /about

- What is PixelForge
- License guide (CC0 vs CC-BY attribution requirements)
- How to credit (copy-paste attribution text)
- Source list with links
- Contact / feedback

## Collection Pipeline (Revised)

```
tools/
└── asset-collector/
    ├── png-collector.ts      ← NEW: unified collector
    │   - Downloads from all sources
    │   - Splits spritesheets (>128px → 32x32 or 16x16 tiles)
    │   - Saves original PNG to static/assets/{type}/
    │   - Auto-classifies via rules
    │   - Generates index.json per category
    │   - SHA-256 dedup
    │
    ├── classifier.ts         ← NEW: rule-based auto-classification
    │   - Source metadata parsing
    │   - Filename pattern matching
    │   - Image dimension analysis
    │   - Returns: {type, tags[]}
    │
    ├── sources/              ← KEEP: existing collectors
    │   ├── opengameart.ts
    │   ├── kenney.ts
    │   ├── gameicons.ts
    │   └── types.ts
    │
    └── dedup.ts              ← KEEP
```

CLI:
```bash
pnpm collect-assets --sources opengameart,kenney,gameicons --limit 500
```

## Code to Remove

| Remove | Reason |
|--------|--------|
| `packages/core/` | Engine no longer needed (no generation) |
| `packages/generators/` | Generators removed entirely |
| `packages/cli/` | CLI generation removed |
| `packages/rust-core/` | Rust acceleration not needed |
| `data/templates/` | Template system removed |
| `data/reference-rules/` | Statistical rules not needed |
| `packages/web/static/template-manifest.json` | 19MB manifest removed |

## Code to Keep/Modify

| Keep | Modify |
|------|--------|
| `packages/web/` (SvelteKit) | Rewrite components for browse-only mode |
| `packages/web/src/app.css` | Keep glassmorphism design system |
| `tools/asset-collector/sources/` | Keep OGA/Kenney/game-icons collectors |
| `tools/asset-collector/dedup.ts` | Keep deduplication |
| `.github/workflows/ci.yml` | Simplify (no TS engine tests, just build) |
| Pill filters, Header, ⌘K | Keep UI components, adapt for new categories |

## Deployment

- Static build: `pnpm build` → `packages/web/build/`
- CDN: Cloudflare Pages (free tier: 500 builds/month, unlimited bandwidth)
- Domain: pixelforge.dev or similar
- AdSense: add `<script>` to app.html after Google approval
