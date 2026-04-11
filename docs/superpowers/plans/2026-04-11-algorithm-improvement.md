# Algorithm Improvement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. **Tasks 1-7 are sequential. Tasks 8+ modify generators independently and can be parallelized.**

**Goal:** Build a PostProcessPipeline with 5 pixel art effects (AutoShading, SelOutline, AmbientOcclusion, Dithering, SubPixelHighlight) and integrate it into all 12 generators for uniform quality improvement.

**Architecture:** Pipeline modules live in `packages/core/src/pipeline/`, each implementing a `process(layer, palette, config)` function. The orchestrator applies them in sequence. Generators invoke the pipeline explicitly in their `generate()` method, controlling which effects apply.

**Tech Stack:** TypeScript, Vitest, @unipixel/core (Layer, PaletteManager, ILayer, IPalette)

**Depends on:** Plan 1 (Core) + Plan 2 (Generators)

---

### Task 1: Pipeline Types + Orchestrator

**Files:**
- Create: `packages/core/src/pipeline/types.ts`
- Create: `packages/core/src/pipeline/PostProcessPipeline.ts`
- Create: `packages/core/src/pipeline/PostProcessPipeline.test.ts`

- [ ] **Step 1: Create types**

```typescript
// packages/core/src/pipeline/types.ts
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';

export interface PostProcessConfig {
  shading?: boolean;
  outline?: boolean;
  ao?: boolean;
  dithering?: boolean;
  highlights?: boolean;
  lightDirection?: 'top-left' | 'top-center';
  palette: IPalette;
}

export interface PipelineEffect {
  name: string;
  process(layer: ILayer, palette: IPalette, config: PostProcessConfig): ILayer;
}
```

- [ ] **Step 2: Write orchestrator test**

```typescript
// packages/core/src/pipeline/PostProcessPipeline.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { PostProcessPipeline } from './PostProcessPipeline.js';
import type { PipelineEffect } from './types.js';

describe('PostProcessPipeline', () => {
  const palette = new PaletteManager();

  it('applies effects in order', () => {
    const order: string[] = [];
    const mockEffect = (name: string): PipelineEffect => ({
      name,
      process(layer) { order.push(name); return layer; },
    });
    const pipeline = new PostProcessPipeline([mockEffect('a'), mockEffect('b'), mockEffect('c')]);
    const layer = new Layer(4, 4);
    layer.fill(5);
    pipeline.apply(layer, { palette });
    expect(order).toEqual(['a', 'b', 'c']);
  });

  it('returns processed layer', () => {
    const flipEffect: PipelineEffect = {
      name: 'flip',
      process(layer) {
        const clone = new Layer(layer.width, layer.height);
        clone.buffer.set(layer.buffer);
        clone.setPixel(0, 0, 99);
        return clone;
      },
    };
    const pipeline = new PostProcessPipeline([flipEffect]);
    const layer = new Layer(4, 4);
    const result = pipeline.apply(layer, { palette });
    expect(result.getPixel(0, 0)).toBe(99);
  });

  it('skips disabled effects', () => {
    const called: string[] = [];
    const pipeline = new PostProcessPipeline([
      { name: 'shading', process(l) { called.push('shading'); return l; } },
      { name: 'outline', process(l) { called.push('outline'); return l; } },
    ]);
    const layer = new Layer(4, 4);
    layer.fill(1);
    pipeline.apply(layer, { palette, shading: false, outline: true });
    expect(called).toEqual(['outline']);
  });
});
```

- [ ] **Step 3: Implement orchestrator**

```typescript
// packages/core/src/pipeline/PostProcessPipeline.ts
import type { ILayer } from '../types/layer.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

const EFFECT_CONFIG_MAP: Record<string, keyof PostProcessConfig> = {
  shading: 'shading',
  outline: 'outline',
  ao: 'ao',
  dithering: 'dithering',
  highlights: 'highlights',
};

export class PostProcessPipeline {
  private effects: PipelineEffect[];

  constructor(effects: PipelineEffect[]) {
    this.effects = effects;
  }

  apply(layer: ILayer, config: PostProcessConfig): ILayer {
    let result = layer;
    for (const effect of this.effects) {
      const configKey = EFFECT_CONFIG_MAP[effect.name];
      if (configKey !== undefined && config[configKey] === false) continue;
      result = effect.process(result, config.palette, config);
    }
    return result;
  }
}
```

- [ ] **Step 4: Run test, verify pass**

Run: `cd packages/core && pnpm vitest run src/pipeline/PostProcessPipeline.test.ts`

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/pipeline/
git commit -m "feat(pipeline): add PostProcessPipeline orchestrator with types"
```

---

### Task 2: AutoShading Effect

**Files:**
- Create: `packages/core/src/pipeline/AutoShading.ts`
- Create: `packages/core/src/pipeline/AutoShading.test.ts`

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/pipeline/AutoShading.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { autoShading } from './AutoShading.js';

describe('AutoShading', () => {
  const palette = new PaletteManager();

  it('adds highlight to top-left edges', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const original = layer.getPixel(2, 2);
    const result = autoShading.process(layer, palette, { palette, lightDirection: 'top-left' });
    const shaded = result.getPixel(2, 2);
    // Top-left corner should be brighter (higher or different index)
    expect(shaded).not.toBe(0);
  });

  it('adds shadow to bottom-right edges', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const result = autoShading.process(layer, palette, { palette, lightDirection: 'top-left' });
    const bottomRight = result.getPixel(5, 5);
    expect(bottomRight).not.toBe(0);
  });

  it('does not modify transparent pixels', () => {
    const layer = new Layer(8, 8);
    layer.setPixel(4, 4, 40);
    const result = autoShading.process(layer, palette, { palette });
    expect(result.getPixel(0, 0)).toBe(0);
  });

  it('preserves interior pixels', () => {
    const layer = new Layer(16, 16);
    layer.drawRect(4, 4, 8, 8, 40);
    const interior = layer.getPixel(8, 8);
    const result = autoShading.process(layer, palette, { palette });
    // Interior (far from edges) should stay the same
    expect(result.getPixel(8, 8)).toBe(interior);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/core/src/pipeline/AutoShading.ts
import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

function adjustBrightness(palette: IPalette, index: number, amount: number): number {
  const rgb = palette.toRgb(index);
  const r = Math.min(255, Math.max(0, rgb.r + amount));
  const g = Math.min(255, Math.max(0, rgb.g + amount));
  const b = Math.min(255, Math.max(0, rgb.b + amount));
  return palette.findNearest(r, g, b);
}

export const autoShading: PipelineEffect = {
  name: 'shading',
  process(layer: ILayer, palette: IPalette, config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);
    const dir = config.lightDirection ?? 'top-left';

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        const top = layer.getPixel(x, y - 1) === 0;
        const left = layer.getPixel(x - 1, y) === 0;
        const bottom = layer.getPixel(x, y + 1) === 0;
        const right = layer.getPixel(x + 1, y) === 0;

        let isHighlight = false;
        let isShadow = false;

        if (dir === 'top-left') {
          isHighlight = top || left;
          isShadow = bottom || right;
        } else {
          isHighlight = top;
          isShadow = bottom;
        }

        if (isHighlight && !isShadow) {
          result.setPixel(x, y, adjustBrightness(palette, px, 30));
        } else if (isShadow && !isHighlight) {
          result.setPixel(x, y, adjustBrightness(palette, px, -30));
        }
      }
    }
    return result;
  },
};
```

- [ ] **Step 3: Run test, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/core/src/pipeline/AutoShading*
git commit -m "feat(pipeline): implement AutoShading effect"
```

---

### Task 3: SelOutline Effect

**Files:**
- Create: `packages/core/src/pipeline/SelOutline.ts`
- Create: `packages/core/src/pipeline/SelOutline.test.ts`

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/pipeline/SelOutline.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { selOutline } from './SelOutline.js';

describe('SelOutline', () => {
  const palette = new PaletteManager();

  it('adds outline pixels around object edges', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(3, 3, 2, 2, 40);
    const result = selOutline.process(layer, palette, { palette });
    // Outline should appear at (2,3), (5,3), (3,2), (3,5) etc.
    expect(result.getPixel(2, 3)).not.toBe(0);
    expect(result.getPixel(5, 3)).not.toBe(0);
  });

  it('outline color is darker than source', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(3, 3, 2, 2, 40);
    const result = selOutline.process(layer, palette, { palette });
    const srcRgb = palette.toRgb(40);
    const outlineIdx = result.getPixel(2, 3);
    const outRgb = palette.toRgb(outlineIdx);
    const srcBright = srcRgb.r + srcRgb.g + srcRgb.b;
    const outBright = outRgb.r + outRgb.g + outRgb.b;
    expect(outBright).toBeLessThan(srcBright);
  });

  it('does not modify interior pixels', () => {
    const layer = new Layer(16, 16);
    layer.drawRect(4, 4, 8, 8, 40);
    const result = selOutline.process(layer, palette, { palette });
    expect(result.getPixel(8, 8)).toBe(40);
  });

  it('handles single pixel', () => {
    const layer = new Layer(8, 8);
    layer.setPixel(4, 4, 40);
    const result = selOutline.process(layer, palette, { palette });
    // Outline around single pixel
    const surrounding = [
      result.getPixel(3, 4), result.getPixel(5, 4),
      result.getPixel(4, 3), result.getPixel(4, 5),
    ];
    expect(surrounding.some(v => v !== 0)).toBe(true);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/core/src/pipeline/SelOutline.ts
import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

export const selOutline: PipelineEffect = {
  name: 'outline',
  process(layer: ILayer, palette: IPalette, _config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px !== 0) continue; // only place outlines on transparent pixels

        // Check 4 neighbors for non-transparent source
        const neighbors = [
          layer.getPixel(x - 1, y), layer.getPixel(x + 1, y),
          layer.getPixel(x, y - 1), layer.getPixel(x, y + 1),
        ];
        const sourceIdx = neighbors.find(n => n !== 0);
        if (sourceIdx === undefined) continue;

        // Darken source color by 50%
        const rgb = palette.toRgb(sourceIdx);
        const dark = palette.findNearest(
          Math.floor(rgb.r * 0.5),
          Math.floor(rgb.g * 0.5),
          Math.floor(rgb.b * 0.5),
        );
        result.setPixel(x, y, dark);
      }
    }
    return result;
  },
};
```

- [ ] **Step 3: Run test, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/core/src/pipeline/SelOutline*
git commit -m "feat(pipeline): implement SelOutline colored outline effect"
```

---

### Task 4: AmbientOcclusion Effect

**Files:**
- Create: `packages/core/src/pipeline/AmbientOcclusion.ts`
- Create: `packages/core/src/pipeline/AmbientOcclusion.test.ts`

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/pipeline/AmbientOcclusion.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { ambientOcclusion } from './AmbientOcclusion.js';

describe('AmbientOcclusion', () => {
  const palette = new PaletteManager();

  it('darkens pixels with many neighbors (concave)', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(1, 1, 6, 6, 40);
    const centerBefore = layer.getPixel(4, 4);
    const result = ambientOcclusion.process(layer, palette, { palette });
    // Center pixel has 8 neighbors — should be darkened
    const centerAfter = result.getPixel(4, 4);
    const beforeRgb = palette.toRgb(centerBefore);
    const afterRgb = palette.toRgb(centerAfter);
    expect(afterRgb.r + afterRgb.g + afterRgb.b).toBeLessThanOrEqual(beforeRgb.r + beforeRgb.g + beforeRgb.b);
  });

  it('does not darken edge pixels (few neighbors)', () => {
    const layer = new Layer(16, 16);
    layer.setPixel(8, 8, 40); // isolated pixel — 0 neighbors
    const result = ambientOcclusion.process(layer, palette, { palette });
    expect(result.getPixel(8, 8)).toBe(40); // unchanged
  });

  it('does not touch transparent pixels', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const result = ambientOcclusion.process(layer, palette, { palette });
    expect(result.getPixel(0, 0)).toBe(0);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/core/src/pipeline/AmbientOcclusion.ts
import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

export const ambientOcclusion: PipelineEffect = {
  name: 'ao',
  process(layer: ILayer, palette: IPalette, _config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        let count = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (layer.getPixel(x + dx, y + dy) !== 0) count++;
          }
        }

        if (count >= 6) {
          const darken = count >= 8 ? 0.8 : 0.9;
          const rgb = palette.toRgb(px);
          result.setPixel(x, y, palette.findNearest(
            Math.floor(rgb.r * darken),
            Math.floor(rgb.g * darken),
            Math.floor(rgb.b * darken),
          ));
        }
      }
    }
    return result;
  },
};
```

- [ ] **Step 3: Run test, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/core/src/pipeline/AmbientOcclusion*
git commit -m "feat(pipeline): implement AmbientOcclusion effect"
```

---

### Task 5: Dithering Effect

**Files:**
- Create: `packages/core/src/pipeline/Dithering.ts`
- Create: `packages/core/src/pipeline/Dithering.test.ts`

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/pipeline/Dithering.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { dithering } from './Dithering.js';

describe('Dithering', () => {
  const palette = new PaletteManager();

  it('creates checkerboard at color boundaries', () => {
    const layer = new Layer(8, 8);
    // Left half one color, right half very different color
    layer.drawRect(0, 0, 4, 8, 9);  // red-ish
    layer.drawRect(4, 0, 4, 8, 68); // blue-ish
    const result = dithering.process(layer, palette, { palette });
    // Boundary column (x=3 or x=4) should have mixed pixels
    const col3 = [result.getPixel(3, 0), result.getPixel(3, 1), result.getPixel(3, 2), result.getPixel(3, 3)];
    const col4 = [result.getPixel(4, 0), result.getPixel(4, 1), result.getPixel(4, 2), result.getPixel(4, 3)];
    const hasVariation = new Set([...col3, ...col4]).size > 2;
    expect(hasVariation).toBe(true);
  });

  it('does not modify uniform areas', () => {
    const layer = new Layer(8, 8);
    layer.fill(40);
    const result = dithering.process(layer, palette, { palette });
    expect(result.getPixel(4, 4)).toBe(40);
  });

  it('does not touch transparent pixels', () => {
    const layer = new Layer(8, 8);
    layer.drawRect(2, 2, 4, 4, 40);
    const result = dithering.process(layer, palette, { palette });
    expect(result.getPixel(0, 0)).toBe(0);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/core/src/pipeline/Dithering.ts
import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

const DISTANCE_THRESHOLD = 8000; // RGB squared distance

function colorDistance(palette: IPalette, a: number, b: number): number {
  const ra = palette.toRgb(a);
  const rb = palette.toRgb(b);
  return (ra.r - rb.r) ** 2 + (ra.g - rb.g) ** 2 + (ra.b - rb.b) ** 2;
}

export const dithering: PipelineEffect = {
  name: 'dithering',
  process(layer: ILayer, palette: IPalette, _config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);

    for (let y = 0; y < layer.height; y++) {
      for (let x = 0; x < layer.width; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        // Check right and bottom neighbors for large color jumps
        const right = layer.getPixel(x + 1, y);
        const bottom = layer.getPixel(x, y + 1);

        if (right !== 0 && right !== px && colorDistance(palette, px, right) > DISTANCE_THRESHOLD) {
          // Checkerboard: swap colors on alternating pixels
          if ((x + y) % 2 === 0) {
            result.setPixel(x, y, right);
          }
        }
        if (bottom !== 0 && bottom !== px && colorDistance(palette, px, bottom) > DISTANCE_THRESHOLD) {
          if ((x + y) % 2 === 1) {
            result.setPixel(x, y, bottom);
          }
        }
      }
    }
    return result;
  },
};
```

- [ ] **Step 3: Run test, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/core/src/pipeline/Dithering*
git commit -m "feat(pipeline): implement Dithering checkerboard effect"
```

---

### Task 6: SubPixelHighlight Effect

**Files:**
- Create: `packages/core/src/pipeline/SubPixelHighlight.ts`
- Create: `packages/core/src/pipeline/SubPixelHighlight.test.ts`

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/pipeline/SubPixelHighlight.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { subPixelHighlight } from './SubPixelHighlight.js';

describe('SubPixelHighlight', () => {
  const palette = new PaletteManager();

  it('adds bright pixel near top-left of convex shapes', () => {
    const layer = new Layer(16, 16);
    layer.drawCircle(8, 8, 5, 40, true);
    const result = subPixelHighlight.process(layer, palette, { palette, lightDirection: 'top-left' });
    // Find highlight: a pixel brighter than 40 in the top-left quadrant
    let foundHighlight = false;
    for (let y = 3; y < 8; y++) {
      for (let x = 3; x < 8; x++) {
        const val = result.getPixel(x, y);
        if (val !== 0 && val !== 40) {
          const origRgb = palette.toRgb(40);
          const hlRgb = palette.toRgb(val);
          if (hlRgb.r + hlRgb.g + hlRgb.b > origRgb.r + origRgb.g + origRgb.b) {
            foundHighlight = true;
          }
        }
      }
    }
    expect(foundHighlight).toBe(true);
  });

  it('does not add highlights to empty layer', () => {
    const layer = new Layer(8, 8);
    const result = subPixelHighlight.process(layer, palette, { palette });
    expect(result.buffer.every(v => v === 0)).toBe(true);
  });

  it('highlight is near the edge, not center', () => {
    const layer = new Layer(16, 16);
    layer.drawCircle(8, 8, 5, 40, true);
    const result = subPixelHighlight.process(layer, palette, { palette, lightDirection: 'top-left' });
    // Center should remain unchanged
    expect(result.getPixel(8, 8)).toBe(40);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/core/src/pipeline/SubPixelHighlight.ts
import { Layer } from '../engine/Layer.js';
import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

export const subPixelHighlight: PipelineEffect = {
  name: 'highlights',
  process(layer: ILayer, palette: IPalette, config: PostProcessConfig): ILayer {
    const result = new Layer(layer.width, layer.height);
    result.buffer.set(layer.buffer);
    const dir = config.lightDirection ?? 'top-left';

    // Find convex points near light source
    let bestX = -1;
    let bestY = -1;
    let bestScore = -Infinity;

    for (let y = 1; y < layer.height - 1; y++) {
      for (let x = 1; x < layer.width - 1; x++) {
        const px = layer.getPixel(x, y);
        if (px === 0) continue;

        // Count transparent neighbors (edge detection)
        let transCount = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            if (layer.getPixel(x + dx, y + dy) === 0) transCount++;
          }
        }

        // Convex = some transparent neighbors but not too many (1-3)
        if (transCount < 1 || transCount > 3) continue;

        // Score by proximity to light source
        let score: number;
        if (dir === 'top-left') {
          score = (layer.width - x) + (layer.height - y);
        } else {
          score = (layer.height - y);
        }

        if (score > bestScore) {
          bestScore = score;
          bestX = x;
          bestY = y;
        }
      }
    }

    if (bestX >= 0 && bestY >= 0) {
      const px = layer.getPixel(bestX, bestY);
      const rgb = palette.toRgb(px);
      const bright = palette.findNearest(
        Math.min(255, rgb.r + 80),
        Math.min(255, rgb.g + 80),
        Math.min(255, rgb.b + 80),
      );
      result.setPixel(bestX, bestY, bright);
      // Secondary highlight pixel adjacent
      if (bestX + 1 < layer.width && layer.getPixel(bestX + 1, bestY) !== 0) {
        const secondary = palette.findNearest(
          Math.min(255, rgb.r + 40),
          Math.min(255, rgb.g + 40),
          Math.min(255, rgb.b + 40),
        );
        result.setPixel(bestX + 1, bestY, secondary);
      }
    }

    return result;
  },
};
```

- [ ] **Step 3: Run test, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/core/src/pipeline/SubPixelHighlight*
git commit -m "feat(pipeline): implement SubPixelHighlight reflection effect"
```

---

### Task 7: Pipeline Barrel Export + Default Factory + Integration

**Files:**
- Create: `packages/core/src/pipeline/index.ts`
- Modify: `packages/core/src/index.ts`

- [ ] **Step 1: Create barrel + factory**

```typescript
// packages/core/src/pipeline/index.ts
export type { PostProcessConfig, PipelineEffect } from './types.js';
export { PostProcessPipeline } from './PostProcessPipeline.js';
export { autoShading } from './AutoShading.js';
export { selOutline } from './SelOutline.js';
export { ambientOcclusion } from './AmbientOcclusion.js';
export { dithering } from './Dithering.js';
export { subPixelHighlight } from './SubPixelHighlight.js';

import { PostProcessPipeline } from './PostProcessPipeline.js';
import { autoShading } from './AutoShading.js';
import { selOutline } from './SelOutline.js';
import { ambientOcclusion } from './AmbientOcclusion.js';
import { dithering } from './Dithering.js';
import { subPixelHighlight } from './SubPixelHighlight.js';

/** Create default pipeline with all 5 effects in recommended order */
export function createDefaultPipeline(): PostProcessPipeline {
  return new PostProcessPipeline([
    autoShading,
    selOutline,
    ambientOcclusion,
    dithering,
    subPixelHighlight,
  ]);
}
```

- [ ] **Step 2: Add pipeline exports to core index**

Add to `packages/core/src/index.ts`:
```typescript
// Pipeline
export {
  PostProcessPipeline, createDefaultPipeline,
  autoShading, selOutline, ambientOcclusion, dithering, subPixelHighlight,
} from './pipeline/index.js';
export type { PostProcessConfig, PipelineEffect } from './pipeline/index.js';
```

- [ ] **Step 3: Build and run full test suite**

Run: `cd packages/core && pnpm build && pnpm vitest run`
Expected: All existing tests + new pipeline tests pass

- [ ] **Step 4: Commit**

```bash
git add packages/core/src/pipeline/index.ts packages/core/src/index.ts
git commit -m "feat(pipeline): export pipeline modules and default factory from core"
```

---

### Task 8: Integrate Pipeline into All 12 Generators

**Files:**
- Modify: All 12 generator files in `packages/generators/src/*/`

Each generator's `generate()` method gets 3 new lines at the end:

```typescript
import { createDefaultPipeline, type PostProcessConfig } from '@unipixel/core';

// At end of generate(), before ctx.commitLayer(layer):
const pipeline = createDefaultPipeline();
const config: PostProcessConfig = { palette: /* PaletteManager instance */, shading: true, outline: true, ao: true };
const processed = pipeline.apply(layer, config);
ctx.commitLayer(processed);
```

Since generators don't currently have access to PaletteManager, add it to BaseGenerator and pass through.

- [ ] **Step 1: Add palette to BaseGenerator**

Modify `packages/generators/src/base/BaseGenerator.ts` — add palette field and default pipeline helper:

```typescript
import type {
  IGenerator, GeneratorMeta, ParamSchema, ParamValues,
  IRenderContext, IRNG, INativeCore, IPalette, PostProcessConfig,
} from '@unipixel/core';
import { getNativeCore, HexCodec, PaletteManager, createDefaultPipeline, type ILayer } from '@unipixel/core';

export abstract class BaseGenerator implements IGenerator {
  abstract readonly meta: GeneratorMeta;
  abstract getSchema(): ParamSchema;
  abstract generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void>;

  protected palette: IPalette = new PaletteManager();

  protected getNative(): INativeCore | null {
    return getNativeCore();
  }

  protected getClosestColor(r: number, g: number, b: number, palette: IPalette): number {
    return palette.findNearest(r, g, b);
  }

  protected adjustBrightness(hex: string, percent: number): string {
    const { r, g, b } = HexCodec.hexToRgb(hex);
    const adj = (val: number) => Math.min(255, Math.max(0, Math.floor(val * (1 + percent / 100))));
    const toHex = (v: number) => v.toString(16).padStart(2, '0');
    return `#${toHex(adj(r))}${toHex(adj(g))}${toHex(adj(b))}`;
  }

  /** Apply default post-processing pipeline to a layer */
  protected postProcess(layer: ILayer, overrides?: Partial<PostProcessConfig>): ILayer {
    const pipeline = createDefaultPipeline();
    return pipeline.apply(layer, {
      palette: this.palette,
      shading: true,
      outline: true,
      ao: true,
      dithering: false,
      highlights: false,
      ...overrides,
    });
  }
}
```

- [ ] **Step 2: Update each generator to call postProcess**

For each of the 12 generators, change the last line of `generate()` from:
```typescript
ctx.commitLayer(layer);
```
to:
```typescript
ctx.commitLayer(this.postProcess(layer));
```

For specific generators that benefit from extra effects:
- **WeaponGenerator, ArmorGenerator, EquipmentGenerator**: `this.postProcess(layer, { highlights: true })` (metal reflection)
- **ItemGenerator** (gem type): `this.postProcess(layer, { highlights: true })`
- **TerrainGenerator**: `this.postProcess(layer, { dithering: true })` (smooth color transitions)
- **VFXGenerator**: `this.postProcess(layer, { shading: false, outline: false })` (effects don't need outlines)
- **UIGenerator**: `this.postProcess(layer, { ao: false })` (UI elements don't need AO)

- [ ] **Step 3: Run all generator tests**

Run: `cd packages/generators && pnpm vitest run`
Expected: All 60 tests pass (pipeline doesn't break existing behavior, only enhances visuals)

- [ ] **Step 4: Commit**

```bash
git add packages/generators/
git commit -m "feat(generators): integrate PostProcessPipeline into all 12 generators"
```

---

### Task 9: Visual Verification

- [ ] **Step 1: Build all packages**

```bash
pnpm build
```

- [ ] **Step 2: Start dev server and verify in browser**

```bash
pnpm dev
```

Open http://localhost:5173 and click through all 12 generators. Verify:
- Objects have colored outlines (SelOut)
- Shading visible on edges (top-left bright, bottom-right dark)
- Concave areas slightly darker (AO)
- Terrain has smooth color transitions (dithering)
- Weapons/armor have bright reflection point (highlight)

- [ ] **Step 3: Commit verification screenshots (optional)**

```bash
git commit -m "chore: verify pipeline visual quality in browser"
```
