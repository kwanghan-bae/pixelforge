# Generator Algorithm Improvement Design

**Date:** 2026-04-11
**Status:** Approved
**Approach:** Common rendering pipeline + uniform generator improvement

## Goals

1. Build a shared PostProcessPipeline with 5 pixel art effects
2. Apply pipeline to all 12 generators for uniform quality improvement
3. Keep generators simple (basic shapes), pipeline handles visual polish

## Decisions

| Item | Decision |
|------|----------|
| Scope | Common pipeline first, then all 12 generators |
| Technique set | Hybrid — classic base (outline + shading) + post-processing (AO, dithering) |
| Light direction | Top-Left (classic pixel art standard) |
| Outline style | SelOut (selective colored outline) |
| Effects | AutoShading, SelOutline, AmbientOcclusion, Dithering, SubPixelHighlight |

## Architecture

```
Generator.generate()  →  Raw Layer (basic shapes + colors)
        ↓
PostProcessPipeline.apply(layer, config)
  1. AutoShading         — light-based 2-level shading
  2. SelOutline           — colored outline on silhouette
  3. AmbientOcclusion     — darken concave areas
  4. Dithering            — checkerboard color transitions
  5. SubPixelHighlight    — metallic/gem reflection points
        ↓
ctx.commitLayer(processedLayer)
```

Each effect is an independent module. Effects can be toggled on/off and reordered. All effects operate directly on ILayer buffers.

## Pipeline Modules

### 1. AutoShading

- Light direction: Top-Left
- For each non-transparent pixel, analyze 4-directional neighbors
- Top/left edge pixels → palette index shifted +1 brightness (highlight)
- Bottom/right edge pixels → palette index shifted -1 brightness (shadow)
- Color mapping: `PaletteManager.toRgb()` → adjust brightness → `PaletteManager.findNearest()`

### 2. SelOutline (Selective Outline)

- Find non-transparent pixels adjacent to transparent pixels
- Generate outline color: 50% darker version of the adjacent non-transparent pixel
- Place 1px outline pixel on the transparent side
- Result: natural colored outline around object silhouette

### 3. AmbientOcclusion

- For each non-transparent pixel, count non-transparent neighbors in 8 directions
- More neighbors = more concave = darker
- Threshold: 6+ neighbors → 10% darker, 8 neighbors → 20% darker

### 4. Dithering

- Detect positions where adjacent pixels have large color difference
- Apply checkerboard pattern with both colors for smooth transition
- Threshold-based: only apply when RGB distance exceeds threshold

### 5. SubPixelHighlight

- Detect convex points closest to light source (Top-Left)
- Place 1-2 bright highlight pixels at those positions
- Optional: only when generator passes `highlights: true` parameter (for metals, gems)

## Pipeline Configuration

```typescript
interface PostProcessConfig {
  shading?: boolean;       // default: true
  outline?: boolean;       // default: true
  ao?: boolean;            // default: true
  dithering?: boolean;     // default: false (opt-in per generator)
  highlights?: boolean;    // default: false (opt-in per generator)
  lightDirection?: 'top-left' | 'top-center';  // default: 'top-left'
  palette: IPalette;       // required for color mapping
}
```

## Generator Improvements

Alongside the pipeline, each generator gets minor shape/structure improvements:
- More refined silhouettes (asymmetric shapes instead of basic circles/rectangles)
- Clearer part separation (distinct colors per body part)
- More RNG variation (wider range of procedural outputs)
- Generators do NOT do shading/outlines — pipeline handles that

## File Structure

```
packages/core/src/pipeline/
├── PostProcessPipeline.ts        # Orchestrator: applies effects in sequence
├── AutoShading.ts                # Light-based edge shading
├── SelOutline.ts                 # Selective colored outline
├── AmbientOcclusion.ts           # Concavity darkening
├── Dithering.ts                  # Checkerboard transition
├── SubPixelHighlight.ts          # Reflection points
├── types.ts                      # PostProcessConfig, shared types
├── index.ts                      # Barrel export
└── __tests__/
    ├── AutoShading.test.ts
    ├── SelOutline.test.ts
    ├── AmbientOcclusion.test.ts
    ├── Dithering.test.ts
    ├── SubPixelHighlight.test.ts
    └── PostProcessPipeline.test.ts
```

## Integration

The pipeline is applied in `BrowserRenderContext.commitLayer()` and `MockRenderContext.commitLayer()` (optional, configurable). Generators call `ctx.commitLayer(layer)` as before — pipeline is transparent to them.

Alternatively, generators can explicitly invoke the pipeline:
```typescript
const processed = PostProcessPipeline.apply(layer, { palette, shading: true, outline: true });
ctx.commitLayer(processed);
```

**Recommended approach:** Explicit invocation in each generator's `generate()` method, so generators control which effects apply. Some generators (VFX, UI) may want to skip certain effects.
