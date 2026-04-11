# Asset Reference Analysis Pipeline Design

**Date:** 2026-04-11
**Status:** Approved

## Goals

1. Collect free pixel art assets (CC0/CC-BY) from OpenGameArt, Kenney, itch.io
2. Extract statistical rules (silhouette, shading, color, structure) — discard original pixels
3. Use rules to improve procedural generator algorithms for production-quality output
4. Support multi-resolution (16x16, 32x32, 64x64)
5. Enable commercial use — generated assets are original, legally clean

## Business Context

- Web service for indie game developers (free assets + ad revenue)
- Procedural generation = infinite unique assets, no copyright issues
- Quality must compete with paid asset packs

## Decisions

| Item | Decision |
|------|----------|
| Collection approach | B+C hybrid: collect CC0/CC-BY, extract rules only, delete originals |
| Sources | OpenGameArt (API), Kenney (ZIP), itch.io (crawl) |
| Analysis scope | All 4: silhouette, shading, color, structure |
| Automation | CLI first, CI later |
| Resolution | Multi: 16/32/64 |

## Pipeline Flow

```
[Sources] OpenGameArt, Kenney, itch.io (CC0/CC-BY)
    ↓
[Collect] CLI script — download spritesheets to temp folder
    ↓
[Parse] Spritesheet → individual sprites (sharp library)
    ↓
[Analyze] 4 analyzers process each sprite:
  ├── SilhouetteAnalyzer → aspect ratio, center of mass, bounding box, fill ratio
  ├── ShadingAnalyzer    → brightness distribution, highlight/shadow positions, gradient steps
  ├── ColorAnalyzer      → dominant hues, palette clusters, contrast ratio
  └── StructureAnalyzer  → part separation, part-to-part ratios
    ↓
[Aggregate] Per-category statistics (mean, std, distributions)
    ↓
[Save] data/reference-rules/{category}.json — delete originals
    ↓
[Apply] Generators load rules to auto-calibrate procedural parameters
```

## Collection Sources

| Source | Method | License | Est. Sprites |
|--------|--------|---------|-------------|
| OpenGameArt.org | REST API `/api/1.0/art` + download | CC0/CC-BY filter | 5,000+ |
| Kenney.nl | Asset Pack ZIP download (all CC0) | CC0 | 3,000+ |
| itch.io | `free` + `pixel-art` tag page crawl | CC0 tag filter | 2,000+ |

Total estimated: ~10,000 reference sprites across all categories.

## Analyzers

### SilhouetteAnalyzer
- Input: RGBA pixel buffer
- Output: aspect ratio, center of mass (normalized 0-1), fill ratio (non-transparent / total), bounding box dimensions
- Process: scan for non-transparent pixels, compute stats

### ShadingAnalyzer
- Input: RGBA pixel buffer
- Output: brightness distribution (histogram), highlight position (brightest cluster centroid), shadow direction, brightness step count, edge-darken ratio
- Process: convert to HSL, cluster by lightness, analyze spatial distribution

### ColorAnalyzer
- Input: RGBA pixel buffer
- Output: dominant hues (top 3-5 HSL hue values), saturation range, contrast ratio (max brightness / min brightness), palette cluster count
- Process: k-means clustering on HSL values, extract dominant clusters

### StructureAnalyzer
- Input: RGBA pixel buffer + category hint
- Output: detected parts with relative positions and size ratios
- Process: connected component analysis, then heuristic part labeling based on position (top = head, middle = body, bottom = legs for characters; top = blade, bottom = hilt for weapons)

## Rules JSON Format

```json
{
  "category": "weapon",
  "sampleCount": 847,
  "silhouette": {
    "aspectRatio": { "mean": 0.25, "std": 0.08 },
    "centerOfMass": { "x": 0.5, "y": 0.4 },
    "fillRatio": { "mean": 0.15, "std": 0.05 }
  },
  "shading": {
    "highlightPosition": { "x": 0.45, "y": 0.2 },
    "shadowDirection": "bottom-right",
    "brightnessSteps": 3,
    "edgeDarkenRatio": 0.7
  },
  "color": {
    "dominantHues": [210, 35, 45],
    "saturationRange": [0.2, 0.6],
    "contrastRatio": 2.8
  },
  "structure": {
    "parts": {
      "blade": { "heightRatio": 0.6, "widthRatio": 0.15 },
      "guard": { "heightRatio": 0.05, "widthRatio": 0.4 },
      "hilt": { "heightRatio": 0.25, "widthRatio": 0.1 }
    }
  },
  "resolutions": {
    "16": { "minPartWidth": 1, "outlineWidth": 0 },
    "32": { "minPartWidth": 2, "outlineWidth": 1 },
    "64": { "minPartWidth": 3, "outlineWidth": 1 }
  }
}
```

## Generator Integration

Generators load rules at the start of `generate()`:

```typescript
const rules = await loadRules('weapon');
const bladeH = Math.floor(h * rules.structure.parts.blade.heightRatio);
const bladeW = Math.max(2, Math.floor(w * rules.structure.parts.blade.widthRatio));
```

Rules provide data-driven defaults. RNG still adds variation within rule-defined ranges (mean +/- std).

## Multi-Resolution Support

Each sprite is analyzed at 3 scales (16, 32, 64). Resolution-specific parameters stored in `resolutions` field. Generator reads the appropriate resolution config based on `ctx.width`.

## File Structure

```
tools/
├── asset-collector/
│   ├── pipeline.ts           # Orchestrator: collect → parse → analyze → aggregate → save
│   ├── collector.ts          # Source-agnostic download interface
│   ├── sprite-parser.ts      # Spritesheet → individual sprites (using sharp)
│   ├── analyzers/
│   │   ├── types.ts          # Shared analyzer types
│   │   ├── SilhouetteAnalyzer.ts
│   │   ├── ShadingAnalyzer.ts
│   │   ├── ColorAnalyzer.ts
│   │   └── StructureAnalyzer.ts
│   ├── aggregator.ts         # Per-category statistical aggregation
│   └── sources/
│       ├── opengameart.ts    # OGA REST API client
│       ├── kenney.ts         # Kenney ZIP downloader
│       └── itchio.ts         # itch.io page crawler
data/
├── reference-rules/          # Analysis output (rules JSON only, no originals)
│   ├── weapon.json
│   ├── character.json
│   ├── creature.json
│   ├── building.json
│   ├── terrain.json
│   ├── nature.json
│   ├── armor.json
│   ├── item.json
│   ├── vfx.json
│   ├── ui.json
│   ├── equipment.json
│   └── props.json
packages/core/src/rules/
├── RulesLoader.ts            # Load and cache reference rules
└── RulesLoader.test.ts
```

## CLI Command

```bash
pnpm collect-and-analyze --categories weapon,character,building --sources opengameart,kenney
```

Options:
- `--categories`: comma-separated list (default: all)
- `--sources`: comma-separated list (default: all)
- `--keep-originals`: don't delete downloaded sprites (for debugging)
- `--output`: rules output directory (default: `data/reference-rules/`)

## Phases

1. **Phase 1**: Build analyzers + aggregator with test sprites (hand-picked small set)
2. **Phase 2**: Build source collectors (OpenGameArt API, Kenney ZIP, itch.io)
3. **Phase 3**: Run full pipeline, generate rules for all 12 categories
4. **Phase 4**: Integrate rules into generators, measure quality improvement
