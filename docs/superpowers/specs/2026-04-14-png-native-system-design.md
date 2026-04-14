# PNG-Native Asset System Design

**Date:** 2026-04-14
**Status:** Approved

## Problem

Current template system has 3 critical quality issues:
1. Color loss: original PNG → 6×6×6 palette quantization (216 colors) → significant visual degradation
2. Manifest bloat: 19MB JSON with raw pixel arrays → slow initial load
3. Broken features: Packs 404, Load More adds too few (24 per click)

## Solution

Serve original PNG files directly. No palette quantization. CSS-based variations at runtime.

## Architecture

### File Structure
```
packages/web/static/assets/{category}/
  ├── index.json    ← file list + metadata (~5KB per category)
  └── *.png         ← original sprites (1-5KB each)
```

### Collection Pipeline (Revised)
```
Source (OGA/Kenney/game-icons)
  → Download PNG
  → If >128px: split into 32x32 tiles
  → If ≤128px: use directly
  → Save original PNG to static/assets/{category}/
  → Append to index.json with metadata (license, author, size)
```

### Gallery Rendering
```html
<!-- Before: Canvas pixel buffer rendering from palette indices -->
<!-- After: Direct img tag with CSS variations -->
<img src="/assets/weapon/sword_01.png"
  style="image-rendering: pixelated;
         filter: hue-rotate(30deg) brightness(1.1);
         transform: scaleX(-1);" />
```

### CSS Variation Types
| Variation | CSS Property | Range |
|-----------|-------------|-------|
| Color shift | `filter: hue-rotate(Xdeg)` | 0-360° |
| Brightness | `filter: brightness(X)` | 0.7-1.3 |
| Mirror | `transform: scaleX(-1)` | flip/no-flip |
| Saturation | `filter: saturate(X)` | 0.5-1.5 |

All variations are GPU-accelerated, lossless, and composable.

### Index JSON Format
```json
[
  {
    "id": "weapon_sword_01",
    "file": "sword_01.png",
    "license": "CC0",
    "author": "Kenney",
    "source": "Kenney.nl",
    "w": 16,
    "h": 16
  }
]
```

## Changes

### 1. New PNG Collector
Replace `template-collector.ts` and `catalog-collector.ts` with a single `png-collector.ts`:
- Downloads CC0/CC-BY sprites
- Splits spritesheets into tiles
- Saves original PNGs to `packages/web/static/assets/{category}/`
- Generates `index.json` per category

### 2. Gallery Rewrite
- Remove: template manifest loading (19MB), TemplateBasedGenerator in gallery, Canvas-based rendering
- Add: fetch `index.json` per category, render `<img>` tags, CSS variations
- Initial load: 20 per category visible
- Load More: 20 per category additional
- Category filter: show/hide by category

### 3. Studio Overlay Update
- Show original PNG large
- CSS-based variation controls (hue slider, brightness slider, mirror toggle)
- Download applies variation via Canvas (render img + filter → export PNG)

### 4. Packs Page
- Route: `/packs`
- Pre-composed packs (RPG Starter, Dungeon Kit, Nature Pack)
- Each pack: curated list of asset IDs
- Download as ZIP (client-side using JSZip or similar)

### 5. Load More Fix
- Current: 24 per click (2 per category)
- New: 240 per click (20 per category) or infinite scroll

## Data Flow
```
Build time:
  pnpm collect-assets → static/assets/{category}/*.png + index.json

Runtime:
  Page load → fetch /assets/{category}/index.json (lazy, per visible category)
  → render <img src="/assets/{category}/{file}"> with CSS variations
  → Load More: show next batch from already-loaded index
  → Studio: CSS filter controls → Canvas export for download
```

## Migration
- Delete: `data/templates/` (palette-quantized msgpack files)
- Delete: `packages/web/static/template-manifest.json` (19MB)
- Delete: `data/catalog/` (base64 JSON, replaced by direct PNGs)
- Keep: `data/reference-rules/` (statistical analysis, still useful)
- Keep: `tools/asset-collector/analyzers/` (still useful)
