# Generators Implementation Plan (Plan 2 of 5)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. **Tasks 1-12 are independent and can be parallelized.**

**Goal:** Implement all 12 asset generators with full test coverage, using the unified IGenerator interface and Layer-based rendering.

**Architecture:** Each generator extends BaseGenerator, uses IRenderContext for rendering, IRNG for determinism. Generators are independent modules that can be developed and tested in parallel. Each generator folder is self-contained with co-located tests.

**Tech Stack:** TypeScript, Vitest, @unipixel/core (Layer, RNG, MockRenderContext)

**Depends on:** Plan 1 (Foundation + Core) — completed
**Blocks:** Plan 5 (Integration)

---

## Common Test Pattern

Every generator test uses these 5 checks. Each task provides the specific `defaultParams()` and parameter variations.

```typescript
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';

// 1. Non-empty output
// 2. Deterministic (same seed = same output)
// 3. Bounds respected (32x32 canvas, no crash)
// 4. All parameter options work
// 5. Different seeds produce different output
```

Run tests: `cd packages/generators && pnpm vitest run src/{name}/{Name}Generator.test.ts`
Run all: `cd packages/generators && pnpm vitest run`

---

### Task 1: WeaponGenerator (Migration)

**Files:**
- Create: `packages/generators/src/weapon/WeaponGenerator.ts`
- Create: `packages/generators/src/weapon/WeaponGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/weapon/WeaponGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { WeaponGenerator } from './WeaponGenerator.js';

const defaults = { type: 'short', seed: 42 };

describe('WeaponGenerator', () => {
  const gen = new WeaponGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic for same seed', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds on small canvas', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all weapon types work', async () => {
    for (const type of ['short', 'long', 'great']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, type });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
    }
  });

  it('different seeds produce different output', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Run test, verify fail**

Run: `cd packages/generators && pnpm vitest run src/weapon/WeaponGenerator.test.ts`

- [ ] **Step 3: Implement**

```typescript
// packages/generators/src/weapon/WeaponGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

export class WeaponGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_weapon', name: 'generators.weapon', category: 'WEAPON', icon: '⚔️',
  };

  getSchema(): ParamSchema {
    return {
      type: {
        type: 'select', value: 'short', label: 'Weapon Type',
        options: [
          { value: 'short', label: 'Short Sword' },
          { value: 'long', label: 'Long Sword' },
          { value: 'great', label: 'Greatsword' },
        ],
      },
      seed: { type: 'number', value: 12345, label: 'Seed', min: 1, max: 99999 },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const cx = Math.floor(w / 2);
    const type = (params['type'] as string) ?? 'short';

    // Blade dimensions by type
    const bladeLen = type === 'great' ? Math.floor(h * 0.6) : type === 'long' ? Math.floor(h * 0.45) : Math.floor(h * 0.3);
    const bladeWidth = type === 'great' ? 3 : 2;
    const hiltLen = Math.floor(h * 0.15);
    const guardWidth = type === 'great' ? 7 : 5;

    const bladeStart = Math.floor(h * 0.1);
    const bladeEnd = bladeStart + bladeLen;
    const guardY = bladeEnd;
    const hiltEnd = guardY + hiltLen;

    // Blade color (silver-ish, palette index ~7 = light gray)
    const bladeColor = 7;
    const bladeHighlight = 8;
    const hiltColor = rng.range(52, 58); // brown range
    const guardColor = rng.range(40, 46); // darker metal
    const pommelColor = guardColor;

    // Draw blade
    for (let y = bladeStart; y < bladeEnd; y++) {
      const halfW = Math.floor(bladeWidth / 2);
      for (let dx = -halfW; dx <= halfW; dx++) {
        layer.setPixel(cx + dx, y, dx === 0 ? bladeHighlight : bladeColor);
      }
    }

    // Blade tip
    layer.setPixel(cx, bladeStart - 1, bladeHighlight);

    // Guard
    const halfGuard = Math.floor(guardWidth / 2);
    for (let dx = -halfGuard; dx <= halfGuard; dx++) {
      layer.setPixel(cx + dx, guardY, guardColor);
    }

    // Hilt
    for (let y = guardY + 1; y < hiltEnd; y++) {
      layer.setPixel(cx, y, hiltColor);
    }

    // Pommel
    layer.setPixel(cx - 1, hiltEnd, pommelColor);
    layer.setPixel(cx, hiltEnd, pommelColor);
    layer.setPixel(cx + 1, hiltEnd, pommelColor);

    // Random edge nicks for variety
    const nicks = rng.range(0, 3);
    for (let i = 0; i < nicks; i++) {
      const ny = rng.range(bladeStart + 2, bladeEnd - 2);
      const side = rng.pick([-1, 1]);
      layer.setPixel(cx + side * Math.ceil(bladeWidth / 2), ny, 0);
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 4: Run test, verify pass**
- [ ] **Step 5: Commit**

```bash
git add packages/generators/src/weapon/
git commit -m "feat(generators): implement WeaponGenerator with tests"
```

---

### Task 2: BuildingGenerator (Migration)

**Files:**
- Create: `packages/generators/src/building/BuildingGenerator.ts`
- Create: `packages/generators/src/building/BuildingGenerator.test.ts`
- Create: `packages/generators/src/building/isometric.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/building/BuildingGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { BuildingGenerator } from './BuildingGenerator.js';

const defaults = { buildingType: 'House', material: 'Brick', viewMode: 'SIDE', seed: 42 };

describe('BuildingGenerator', () => {
  const gen = new BuildingGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(20);
  });

  it('deterministic for same seed', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all building types and materials work', async () => {
    for (const buildingType of ['House', 'Tower', 'Wall']) {
      for (const material of ['Brick', 'Wood', 'Stone']) {
        const ctx = new MockRenderContext(64, 64);
        await gen.generate(ctx, new RNG(1), { ...defaults, buildingType, material });
        expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
      }
    }
  });

  it('different seeds produce different output', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Run test, verify fail**

- [ ] **Step 3: Create isometric sub-module**

```typescript
// packages/generators/src/building/isometric.ts
import type { ILayer, IRNG } from '@unipixel/core';

/** Draw an isometric prism (box) for building structures */
export function drawIsoPrism(
  layer: ILayer, cx: number, bottomY: number,
  w: number, d: number, h: number,
  topColor: number, leftColor: number, rightColor: number,
  rng: IRNG,
): void {
  // Top face
  const topY = bottomY - h;
  for (let dy = 0; dy < d; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const px = cx - w + dx + dy;
      const py = topY - Math.floor(d / 2) + Math.floor(dy / 2) - Math.floor(dx / 2);
      layer.setPixel(px, py, topColor);
    }
  }

  // Left face
  for (let y = 0; y < h; y++) {
    for (let dx = 0; dx < w; dx++) {
      const px = cx - w + dx;
      const py = topY + y - Math.floor(dx / 2);
      const color = rng.range(0, 10) > 8 ? topColor : leftColor;
      layer.setPixel(px, py, color);
    }
  }

  // Right face
  for (let y = 0; y < h; y++) {
    for (let dx = 0; dx < d; dx++) {
      const px = cx + dx;
      const py = topY + y + Math.floor(dx / 2);
      const color = rng.range(0, 10) > 8 ? topColor : rightColor;
      layer.setPixel(px, py, color);
    }
  }
}
```

- [ ] **Step 4: Implement BuildingGenerator**

```typescript
// packages/generators/src/building/BuildingGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const MATERIALS: Record<string, { base: number; light: number; dark: number }> = {
  Brick: { base: 52, light: 53, dark: 51 },
  Wood: { base: 58, light: 59, dark: 57 },
  Stone: { base: 7, light: 8, dark: 6 },
};

export class BuildingGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_building', name: 'generators.building', category: 'BUILDING', icon: '🏰',
  };

  getSchema(): ParamSchema {
    return {
      buildingType: {
        type: 'select', value: 'House', label: 'Type',
        options: [
          { value: 'House', label: 'House' },
          { value: 'Tower', label: 'Tower' },
          { value: 'Wall', label: 'Wall' },
        ],
      },
      material: {
        type: 'select', value: 'Brick', label: 'Material',
        options: [
          { value: 'Brick', label: 'Brick' },
          { value: 'Wood', label: 'Wood' },
          { value: 'Stone', label: 'Stone' },
        ],
      },
      viewMode: {
        type: 'select', value: 'SIDE', label: 'View',
        options: [
          { value: 'SIDE', label: 'Side' },
          { value: 'TOP', label: 'Top-Down' },
          { value: 'ISOMETRIC', label: 'Isometric' },
        ],
      },
      seed: { type: 'number', value: 1234, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const type = (params['buildingType'] as string) ?? 'House';
    const mat = MATERIALS[(params['material'] as string)] ?? MATERIALS['Brick']!;
    const view = (params['viewMode'] as string) ?? 'SIDE';

    if (view === 'TOP') {
      this.drawTopDown(layer, w, h, type, mat, rng);
    } else if (view === 'ISOMETRIC') {
      this.drawIsometric(layer, w, h, type, mat, rng);
    } else {
      this.drawSide(layer, w, h, type, mat, rng);
    }

    ctx.commitLayer(layer);
  }

  private drawSide(
    layer: import('@unipixel/core').ILayer, w: number, h: number,
    type: string, mat: { base: number; light: number; dark: number }, rng: IRNG,
  ): void {
    const bw = type === 'Wall' ? Math.floor(w * 0.15) : type === 'Tower' ? Math.floor(w * 0.35) : Math.floor(w * 0.55);
    const bh = type === 'Tower' ? Math.floor(h * 0.7) : Math.floor(h * 0.45);
    const x0 = Math.floor((w - bw) / 2);
    const y0 = h - bh - 2;

    // Wall
    for (let y = y0; y < y0 + bh; y++) {
      for (let x = x0; x < x0 + bw; x++) {
        layer.setPixel(x, y, rng.range(0, 5) === 0 ? mat.dark : mat.base);
      }
    }

    // Roof
    const roofH = Math.floor(bh * 0.3);
    for (let ry = 0; ry < roofH; ry++) {
      const indent = Math.floor(ry * bw / (roofH * 2));
      for (let x = x0 - 1 + indent; x < x0 + bw + 1 - indent; x++) {
        layer.setPixel(x, y0 - ry - 1, mat.dark);
      }
    }

    // Door
    if (type !== 'Wall') {
      const dw = Math.max(2, Math.floor(bw * 0.2));
      const dh = Math.floor(bh * 0.35);
      const dx = Math.floor(x0 + (bw - dw) / 2);
      layer.drawRect(dx, y0 + bh - dh, dw, dh, 1);
    }

    // Windows
    if (type === 'House' || type === 'Tower') {
      const wy = y0 + Math.floor(bh * 0.2);
      layer.drawRect(x0 + 2, wy, 2, 2, mat.light);
      if (bw > 10) layer.drawRect(x0 + bw - 4, wy, 2, 2, mat.light);
    }
  }

  private drawTopDown(
    layer: import('@unipixel/core').ILayer, w: number, h: number,
    type: string, mat: { base: number; light: number; dark: number }, rng: IRNG,
  ): void {
    const bw = type === 'Wall' ? Math.floor(w * 0.15) : Math.floor(w * 0.5);
    const bh = type === 'Wall' ? Math.floor(h * 0.7) : Math.floor(h * 0.5);
    const x0 = Math.floor((w - bw) / 2);
    const y0 = Math.floor((h - bh) / 2);
    layer.drawRect(x0, y0, bw, bh, mat.base);
    // Roof outline
    layer.drawRect(x0, y0, bw, 1, mat.dark);
    layer.drawRect(x0, y0 + bh - 1, bw, 1, mat.dark);
    layer.drawRect(x0, y0, 1, bh, mat.dark);
    layer.drawRect(x0 + bw - 1, y0, 1, bh, mat.dark);
  }

  private drawIsometric(
    layer: import('@unipixel/core').ILayer, w: number, h: number,
    type: string, mat: { base: number; light: number; dark: number }, rng: IRNG,
  ): void {
    const bw = type === 'Tower' ? 8 : type === 'Wall' ? 4 : 12;
    const bd = type === 'Wall' ? 20 : 12;
    const bh = type === 'Tower' ? 24 : type === 'Wall' ? 10 : 16;
    const cx = Math.floor(w / 2);
    const by = Math.floor(h * 0.75);

    // Simple iso box: top, left, right faces
    const topY = by - bh;
    // Left face
    for (let y = 0; y < bh; y++) {
      for (let x = 0; x < bw; x++) {
        layer.setPixel(cx - bw + x, topY + y, rng.range(0, 4) === 0 ? mat.light : mat.base);
      }
    }
    // Right face
    for (let y = 0; y < bh; y++) {
      for (let x = 0; x < bd; x++) {
        layer.setPixel(cx + x, topY + y, rng.range(0, 4) === 0 ? mat.light : mat.dark);
      }
    }
    // Top face
    layer.drawRect(cx - bw, topY - 3, bw + bd, 3, mat.light);
  }
}
```

- [ ] **Step 5: Run tests, verify pass**
- [ ] **Step 6: Commit**

```bash
git add packages/generators/src/building/
git commit -m "feat(generators): implement BuildingGenerator with tests"
```

---

### Task 3: TerrainGenerator (Migration)

**Files:**
- Create: `packages/generators/src/terrain/TerrainGenerator.ts`
- Create: `packages/generators/src/terrain/TerrainGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/terrain/TerrainGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { TerrainGenerator } from './TerrainGenerator.js';

const defaults = { theme: 'plains', seed: 42 };

describe('TerrainGenerator', () => {
  const gen = new TerrainGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(100);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all themes work', async () => {
    for (const theme of ['plains', 'desert', 'snow', 'water', 'forest']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, theme });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(50);
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/terrain/TerrainGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const THEMES: Record<string, { ground: number; accent: number; water: number; detail: number }> = {
  plains:  { ground: 42, accent: 43, water: 68, detail: 44 },
  desert:  { ground: 55, accent: 56, water: 68, detail: 54 },
  snow:    { ground: 7, accent: 8, water: 68, detail: 15 },
  water:   { ground: 68, accent: 69, water: 70, detail: 67 },
  forest:  { ground: 40, accent: 41, water: 68, detail: 42 },
};

export class TerrainGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_terrain', name: 'generators.terrain', category: 'TERRAIN', icon: '🏞️',
  };

  getSchema(): ParamSchema {
    return {
      theme: {
        type: 'select', value: 'plains', label: 'Theme',
        options: [
          { value: 'plains', label: 'Plains' },
          { value: 'desert', label: 'Desert' },
          { value: 'snow', label: 'Snow' },
          { value: 'water', label: 'Water' },
          { value: 'forest', label: 'Forest' },
        ],
      },
      seed: { type: 'number', value: 1, label: 'Seed', min: 1, max: 99999 },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const theme = THEMES[(params['theme'] as string)] ?? THEMES['plains']!;

    // Fill base ground
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        layer.setPixel(x, y, rng.range(0, 3) === 0 ? theme.accent : theme.ground);
      }
    }

    // Cellular automata: generate island/water patches
    const grid = new Uint8Array(w * h);
    for (let i = 0; i < grid.length; i++) {
      grid[i] = rng.next() < 0.4 ? 1 : 0;
    }

    // 3 iterations of smoothing
    for (let iter = 0; iter < 3; iter++) {
      const next = new Uint8Array(grid.length);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          let neighbors = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              neighbors += grid[(y + dy) * w + (x + dx)] ?? 0;
            }
          }
          next[y * w + x] = neighbors >= 5 ? 1 : 0;
        }
      }
      grid.set(next);
    }

    // Apply water patches
    for (let i = 0; i < grid.length; i++) {
      if (grid[i] === 1) {
        layer.buffer[i] = rng.range(0, 2) === 0 ? theme.water : theme.detail;
      }
    }

    // Scatter detail elements (flowers, rocks)
    const detailCount = rng.range(5, 15);
    for (let i = 0; i < detailCount; i++) {
      const x = rng.range(2, w - 3);
      const y = rng.range(2, h - 3);
      layer.setPixel(x, y, theme.detail);
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/terrain/
git commit -m "feat(generators): implement TerrainGenerator with tests"
```

---

### Task 4: NatureGenerator (Migration)

**Files:**
- Create: `packages/generators/src/nature/NatureGenerator.ts`
- Create: `packages/generators/src/nature/NatureGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/nature/NatureGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { NatureGenerator } from './NatureGenerator.js';

const defaults = { treeType: 'oak', season: 'summer', seed: 42 };

describe('NatureGenerator', () => {
  const gen = new NatureGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(20);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all tree types and seasons work', async () => {
    for (const treeType of ['oak', 'pine', 'willow', 'bamboo', 'palm']) {
      for (const season of ['spring', 'summer', 'autumn', 'winter']) {
        const ctx = new MockRenderContext(64, 64);
        await gen.generate(ctx, new RNG(1), { ...defaults, treeType, season });
        expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
      }
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/nature/NatureGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG, ILayer } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const SEASONS: Record<string, { trunk: number; leaf: number; ground: number }> = {
  spring: { trunk: 58, leaf: 42, ground: 40 },
  summer: { trunk: 58, leaf: 40, ground: 42 },
  autumn: { trunk: 57, leaf: 55, ground: 54 },
  winter: { trunk: 56, leaf: 7, ground: 8 },
};

export class NatureGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_nature', name: 'generators.nature', category: 'NATURE', icon: '🌲',
  };

  getSchema(): ParamSchema {
    return {
      treeType: {
        type: 'select', value: 'oak', label: 'Tree',
        options: [
          { value: 'oak', label: 'Oak' }, { value: 'pine', label: 'Pine' },
          { value: 'willow', label: 'Willow' }, { value: 'bamboo', label: 'Bamboo' },
          { value: 'palm', label: 'Palm' },
        ],
      },
      season: {
        type: 'select', value: 'summer', label: 'Season',
        options: [
          { value: 'spring', label: 'Spring' }, { value: 'summer', label: 'Summer' },
          { value: 'autumn', label: 'Autumn' }, { value: 'winter', label: 'Winter' },
        ],
      },
      seed: { type: 'number', value: 12345, label: 'Seed', min: 1, max: 99999 },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const type = (params['treeType'] as string) ?? 'oak';
    const colors = SEASONS[(params['season'] as string)] ?? SEASONS['summer']!;
    const cx = Math.floor(w / 2);

    // Ground line
    for (let x = 0; x < w; x++) layer.setPixel(x, h - 1, colors.ground);
    for (let x = 0; x < w; x++) layer.setPixel(x, h - 2, colors.ground);

    if (type === 'pine') {
      this.drawPine(layer, cx, h, colors, rng);
    } else if (type === 'willow') {
      this.drawWillow(layer, cx, h, colors, rng);
    } else if (type === 'bamboo') {
      this.drawBamboo(layer, cx, h, colors, rng);
    } else if (type === 'palm') {
      this.drawPalm(layer, cx, h, colors, rng);
    } else {
      this.drawOak(layer, cx, h, colors, rng);
    }

    ctx.commitLayer(layer);
  }

  private drawOak(l: ILayer, cx: number, h: number, c: { trunk: number; leaf: number }, rng: IRNG): void {
    const trunkH = rng.range(Math.floor(h * 0.25), Math.floor(h * 0.35));
    const trunkBottom = h - 3;
    // Trunk
    for (let y = trunkBottom; y > trunkBottom - trunkH; y--) {
      l.setPixel(cx, y, c.trunk);
      l.setPixel(cx - 1, y, c.trunk);
    }
    // Canopy (circle)
    const canopyR = rng.range(Math.floor(h * 0.15), Math.floor(h * 0.25));
    const canopyY = trunkBottom - trunkH;
    for (let dy = -canopyR; dy <= canopyR; dy++) {
      for (let dx = -canopyR; dx <= canopyR; dx++) {
        if (dx * dx + dy * dy <= canopyR * canopyR + rng.range(-3, 3)) {
          l.setPixel(cx + dx, canopyY + dy, rng.range(0, 3) === 0 ? c.trunk : c.leaf);
        }
      }
    }
  }

  private drawPine(l: ILayer, cx: number, h: number, c: { trunk: number; leaf: number }, rng: IRNG): void {
    const trunkH = rng.range(Math.floor(h * 0.2), Math.floor(h * 0.3));
    const trunkBottom = h - 3;
    for (let y = trunkBottom; y > trunkBottom - trunkH; y--) l.setPixel(cx, y, c.trunk);
    // Triangle canopy layers
    const layers = rng.range(3, 5);
    for (let i = 0; i < layers; i++) {
      const layerY = trunkBottom - trunkH + i * 3 - layers * 3;
      const width = (layers - i) * 2 + 1;
      for (let dy = 0; dy < 4; dy++) {
        const rowW = Math.max(1, width - dy);
        for (let dx = -Math.floor(rowW / 2); dx <= Math.floor(rowW / 2); dx++) {
          l.setPixel(cx + dx, layerY + dy, c.leaf);
        }
      }
    }
  }

  private drawWillow(l: ILayer, cx: number, h: number, c: { trunk: number; leaf: number }, rng: IRNG): void {
    const trunkH = rng.range(Math.floor(h * 0.3), Math.floor(h * 0.4));
    const trunkBottom = h - 3;
    for (let y = trunkBottom; y > trunkBottom - trunkH; y--) l.setPixel(cx, y, c.trunk);
    // Drooping branches
    const branches = rng.range(4, 8);
    const topY = trunkBottom - trunkH;
    for (let b = 0; b < branches; b++) {
      const angle = (b / branches) * Math.PI * 2;
      const len = rng.range(6, 12);
      for (let t = 0; t < len; t++) {
        const x = cx + Math.round(Math.cos(angle) * t * 0.7);
        const y = topY + t;
        l.setPixel(x, y, t < 2 ? c.trunk : c.leaf);
      }
    }
  }

  private drawBamboo(l: ILayer, cx: number, h: number, c: { trunk: number; leaf: number }, rng: IRNG): void {
    const stems = rng.range(2, 4);
    for (let s = 0; s < stems; s++) {
      const sx = cx - stems + s * 3;
      const stemH = rng.range(Math.floor(h * 0.5), Math.floor(h * 0.7));
      for (let y = h - 3; y > h - 3 - stemH; y--) {
        l.setPixel(sx, y, c.trunk);
        if ((h - 3 - y) % 5 === 0) { l.setPixel(sx - 1, y, c.leaf); l.setPixel(sx + 1, y, c.leaf); }
      }
      // Top leaves
      l.setPixel(sx - 1, h - 3 - stemH, c.leaf);
      l.setPixel(sx + 1, h - 3 - stemH, c.leaf);
      l.setPixel(sx, h - 4 - stemH, c.leaf);
    }
  }

  private drawPalm(l: ILayer, cx: number, h: number, c: { trunk: number; leaf: number }, rng: IRNG): void {
    const trunkH = rng.range(Math.floor(h * 0.4), Math.floor(h * 0.55));
    const trunkBottom = h - 3;
    // Curved trunk
    for (let y = trunkBottom; y > trunkBottom - trunkH; y--) {
      const curve = Math.floor(Math.sin((trunkBottom - y) / trunkH * 1.5) * 2);
      l.setPixel(cx + curve, y, c.trunk);
    }
    // Fronds
    const topY = trunkBottom - trunkH;
    const fronds = 6;
    for (let f = 0; f < fronds; f++) {
      const angle = (f / fronds) * Math.PI * 2;
      for (let t = 0; t < 8; t++) {
        const x = cx + Math.round(Math.cos(angle) * t);
        const y = topY + Math.round(Math.sin(angle) * t * 0.5) - 2;
        l.setPixel(x, y, c.leaf);
      }
    }
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/nature/
git commit -m "feat(generators): implement NatureGenerator with tests"
```

---

### Task 5: CharacterGenerator (New)

**Files:**
- Create: `packages/generators/src/character/CharacterGenerator.ts`
- Create: `packages/generators/src/character/CharacterGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/character/CharacterGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { CharacterGenerator } from './CharacterGenerator.js';

const defaults = { bodyType: 'medium', hairStyle: 'short', seed: 42 };

describe('CharacterGenerator', () => {
  const gen = new CharacterGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(30);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all body types and hair styles work', async () => {
    for (const bodyType of ['small', 'medium', 'large']) {
      for (const hairStyle of ['short', 'long', 'bald']) {
        const ctx = new MockRenderContext(64, 64);
        await gen.generate(ctx, new RNG(1), { ...defaults, bodyType, hairStyle });
        expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
      }
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/character/CharacterGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG, ILayer } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const SKIN_TONES = [52, 53, 54, 55, 56];
const HAIR_COLORS = [1, 57, 58, 55, 9];
const SHIRT_COLORS = [68, 69, 40, 52, 9, 4];

export class CharacterGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_character', name: 'generators.character', category: 'CHARACTER', icon: '🧑',
  };

  getSchema(): ParamSchema {
    return {
      bodyType: {
        type: 'select', value: 'medium', label: 'Body',
        options: [
          { value: 'small', label: 'Small' },
          { value: 'medium', label: 'Medium' },
          { value: 'large', label: 'Large' },
        ],
      },
      hairStyle: {
        type: 'select', value: 'short', label: 'Hair',
        options: [
          { value: 'short', label: 'Short' },
          { value: 'long', label: 'Long' },
          { value: 'bald', label: 'Bald' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const cx = Math.floor(w / 2);
    const bodyType = (params['bodyType'] as string) ?? 'medium';
    const hairStyle = (params['hairStyle'] as string) ?? 'short';

    const skin = rng.pick(SKIN_TONES);
    const hair = rng.pick(HAIR_COLORS);
    const shirt = rng.pick(SHIRT_COLORS);
    const pants = rng.range(1, 6);
    const shoes = 1;

    const scale = bodyType === 'large' ? 1.3 : bodyType === 'small' ? 0.7 : 1.0;
    const s = (v: number) => Math.round(v * scale);

    // Head (4x4)
    const headY = Math.floor(h * 0.25);
    layer.drawRect(cx - s(2), headY, s(4), s(4), skin);
    // Eyes
    layer.setPixel(cx - 1, headY + s(1), 1);
    layer.setPixel(cx + 1, headY + s(1), 1);

    // Hair
    if (hairStyle !== 'bald') {
      layer.drawRect(cx - s(2), headY - 1, s(4), 1, hair);
      if (hairStyle === 'long') {
        layer.drawRect(cx - s(2) - 1, headY, 1, s(4), hair);
        layer.drawRect(cx + s(2), headY, 1, s(4), hair);
      }
    }

    // Body/Torso
    const bodyY = headY + s(4);
    const bodyH = s(6);
    layer.drawRect(cx - s(3), bodyY, s(6), bodyH, shirt);

    // Arms
    layer.drawRect(cx - s(3) - 1, bodyY, 1, s(5), skin);
    layer.drawRect(cx + s(3), bodyY, 1, s(5), skin);

    // Legs
    const legY = bodyY + bodyH;
    const legH = s(5);
    layer.drawRect(cx - s(2), legY, s(2), legH, pants);
    layer.drawRect(cx, legY, s(2), legH, pants);

    // Shoes
    layer.drawRect(cx - s(2), legY + legH, s(2), 1, shoes);
    layer.drawRect(cx, legY + legH, s(2), 1, shoes);

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/character/
git commit -m "feat(generators): implement CharacterGenerator with tests"
```

---

### Task 6: CreatureGenerator (New)

**Files:**
- Create: `packages/generators/src/creature/CreatureGenerator.ts`
- Create: `packages/generators/src/creature/CreatureGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/creature/CreatureGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { CreatureGenerator } from './CreatureGenerator.js';

const defaults = { archetype: 'beast', seed: 42 };

describe('CreatureGenerator', () => {
  const gen = new CreatureGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(20);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all archetypes work', async () => {
    for (const archetype of ['beast', 'humanoid', 'spirit', 'demon']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, archetype });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/creature/CreatureGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const ARCH_COLORS: Record<string, { body: number; accent: number; eye: number }> = {
  beast:    { body: 55, accent: 56, eye: 9 },
  humanoid: { body: 40, accent: 42, eye: 1 },
  spirit:   { body: 69, accent: 70, eye: 15 },
  demon:    { body: 9, accent: 1, eye: 55 },
};

export class CreatureGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_creature', name: 'generators.creature', category: 'CREATURE', icon: '🐉',
  };

  getSchema(): ParamSchema {
    return {
      archetype: {
        type: 'select', value: 'beast', label: 'Archetype',
        options: [
          { value: 'beast', label: 'Beast' }, { value: 'humanoid', label: 'Humanoid' },
          { value: 'spirit', label: 'Spirit' }, { value: 'demon', label: 'Demon' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const arch = (params['archetype'] as string) ?? 'beast';
    const c = ARCH_COLORS[arch] ?? ARCH_COLORS['beast']!;
    const cx = Math.floor(w / 2);
    const cy = Math.floor(h / 2);

    // Body (ellipse)
    const bodyW = rng.range(6, 10);
    const bodyH = rng.range(4, 7);
    for (let dy = -bodyH; dy <= bodyH; dy++) {
      for (let dx = -bodyW; dx <= bodyW; dx++) {
        if ((dx * dx) / (bodyW * bodyW) + (dy * dy) / (bodyH * bodyH) <= 1) {
          layer.setPixel(cx + dx, cy + dy, rng.range(0, 4) === 0 ? c.accent : c.body);
        }
      }
    }

    // Head
    const headR = rng.range(3, 5);
    const headX = cx - bodyW - headR + 2;
    const headY = cy - rng.range(1, 3);
    layer.drawCircle(headX, headY, headR, c.body, true);
    // Eyes
    layer.setPixel(headX - 1, headY - 1, c.eye);
    layer.setPixel(headX + 1, headY - 1, c.eye);
    // Mouth
    layer.setPixel(headX - 1, headY + 1, 1);

    // Legs (2-4 depending on archetype)
    const legCount = arch === 'beast' ? 4 : arch === 'spirit' ? 0 : 2;
    const legSpacing = Math.floor(bodyW * 2 / Math.max(legCount, 1));
    for (let i = 0; i < legCount; i++) {
      const lx = cx - bodyW + 2 + i * legSpacing;
      for (let dy = 0; dy < rng.range(3, 6); dy++) {
        layer.setPixel(lx, cy + bodyH + dy, c.accent);
      }
    }

    // Tail
    if (arch === 'beast' || arch === 'demon') {
      const tailLen = rng.range(4, 8);
      for (let t = 0; t < tailLen; t++) {
        layer.setPixel(cx + bodyW + t, cy + rng.range(-1, 1), c.accent);
      }
    }

    // Wings for spirit/demon
    if (arch === 'spirit' || arch === 'demon') {
      for (let wy = 0; wy < 5; wy++) {
        const wingW = 5 - wy;
        for (let wx = 0; wx < wingW; wx++) {
          layer.setPixel(cx + wx, cy - bodyH - wy, c.accent);
          layer.setPixel(cx - wx, cy - bodyH - wy, c.accent);
        }
      }
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/creature/
git commit -m "feat(generators): implement CreatureGenerator with tests"
```

---

### Task 7: ArmorGenerator (New)

**Files:**
- Create: `packages/generators/src/armor/ArmorGenerator.ts`
- Create: `packages/generators/src/armor/ArmorGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/armor/ArmorGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { ArmorGenerator } from './ArmorGenerator.js';

const defaults = { slot: 'chest', material: 'iron', seed: 42 };

describe('ArmorGenerator', () => {
  const gen = new ArmorGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all slots and materials work', async () => {
    for (const slot of ['helmet', 'chest', 'legs', 'boots']) {
      for (const material of ['iron', 'gold', 'leather']) {
        const ctx = new MockRenderContext(64, 64);
        await gen.generate(ctx, new RNG(1), { ...defaults, slot, material });
        expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
      }
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/armor/ArmorGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const MATS: Record<string, { main: number; highlight: number; shadow: number }> = {
  iron:    { main: 7, highlight: 8, shadow: 6 },
  gold:    { main: 55, highlight: 56, shadow: 54 },
  leather: { main: 58, highlight: 59, shadow: 57 },
};

export class ArmorGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_armor', name: 'generators.armor', category: 'ARMOR', icon: '🛡️',
  };

  getSchema(): ParamSchema {
    return {
      slot: {
        type: 'select', value: 'chest', label: 'Slot',
        options: [
          { value: 'helmet', label: 'Helmet' }, { value: 'chest', label: 'Chestplate' },
          { value: 'legs', label: 'Leggings' }, { value: 'boots', label: 'Boots' },
        ],
      },
      material: {
        type: 'select', value: 'iron', label: 'Material',
        options: [
          { value: 'iron', label: 'Iron' }, { value: 'gold', label: 'Gold' },
          { value: 'leather', label: 'Leather' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const slot = (params['slot'] as string) ?? 'chest';
    const mat = MATS[(params['material'] as string)] ?? MATS['iron']!;
    const cx = Math.floor(w / 2);
    const cy = Math.floor(h / 2);

    if (slot === 'helmet') {
      // Dome shape
      for (let dy = -6; dy <= 2; dy++) {
        const rowW = dy < -3 ? 4 + dy + 3 : 6;
        for (let dx = -rowW; dx <= rowW; dx++) {
          layer.setPixel(cx + dx, cy + dy, rng.range(0, 3) === 0 ? mat.highlight : mat.main);
        }
      }
      // Visor slit
      layer.drawRect(cx - 3, cy, 6, 1, mat.shadow);
      // Plume
      if (rng.range(0, 1) === 1) {
        for (let py = -8; py < -5; py++) layer.setPixel(cx, cy + py, 9);
      }
    } else if (slot === 'chest') {
      // Torso shape
      layer.drawRect(cx - 5, cy - 6, 10, 12, mat.main);
      // Shoulder pads
      layer.drawRect(cx - 7, cy - 6, 3, 3, mat.highlight);
      layer.drawRect(cx + 4, cy - 6, 3, 3, mat.highlight);
      // Center seam
      for (let y = cy - 5; y < cy + 5; y++) layer.setPixel(cx, y, mat.shadow);
      // Belt
      layer.drawRect(cx - 5, cy + 4, 10, 2, mat.shadow);
    } else if (slot === 'legs') {
      // Two leg pieces
      layer.drawRect(cx - 4, cy - 4, 3, 10, mat.main);
      layer.drawRect(cx + 1, cy - 4, 3, 10, mat.main);
      // Knee guards
      layer.drawRect(cx - 4, cy, 3, 2, mat.highlight);
      layer.drawRect(cx + 1, cy, 3, 2, mat.highlight);
    } else {
      // Boots
      layer.drawRect(cx - 5, cy - 2, 4, 5, mat.main);
      layer.drawRect(cx + 1, cy - 2, 4, 5, mat.main);
      // Soles
      layer.drawRect(cx - 6, cy + 3, 5, 1, mat.shadow);
      layer.drawRect(cx + 1, cy + 3, 5, 1, mat.shadow);
      // Toe caps
      layer.setPixel(cx - 6, cy + 2, mat.highlight);
      layer.setPixel(cx + 5, cy + 2, mat.highlight);
    }

    // Random scratches/decoration
    const decor = rng.range(1, 4);
    for (let d = 0; d < decor; d++) {
      layer.setPixel(cx + rng.range(-5, 5), cy + rng.range(-5, 5), mat.highlight);
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/armor/
git commit -m "feat(generators): implement ArmorGenerator with tests"
```

---

### Task 8: ItemGenerator (New)

**Files:**
- Create: `packages/generators/src/item/ItemGenerator.ts`
- Create: `packages/generators/src/item/ItemGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/item/ItemGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { ItemGenerator } from './ItemGenerator.js';

const defaults = { itemType: 'potion', seed: 42 };

describe('ItemGenerator', () => {
  const gen = new ItemGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all item types work', async () => {
    for (const itemType of ['potion', 'scroll', 'gem', 'key']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, itemType });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(3);
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/item/ItemGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const LIQUID_COLORS = [9, 40, 68, 55, 4]; // red, green, blue, yellow, purple

export class ItemGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_item', name: 'generators.item', category: 'ITEM', icon: '🧪',
  };

  getSchema(): ParamSchema {
    return {
      itemType: {
        type: 'select', value: 'potion', label: 'Item',
        options: [
          { value: 'potion', label: 'Potion' }, { value: 'scroll', label: 'Scroll' },
          { value: 'gem', label: 'Gem' }, { value: 'key', label: 'Key' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const cx = Math.floor(ctx.width / 2);
    const cy = Math.floor(ctx.height / 2);
    const type = (params['itemType'] as string) ?? 'potion';

    if (type === 'potion') {
      const liquid = rng.pick(LIQUID_COLORS);
      // Bottle neck
      layer.drawRect(cx - 1, cy - 6, 2, 3, 7);
      // Cork
      layer.drawRect(cx - 1, cy - 7, 2, 1, 58);
      // Bottle body
      layer.drawRect(cx - 3, cy - 3, 6, 7, 7);
      // Liquid fill
      layer.drawRect(cx - 2, cy - 1, 4, 4, liquid);
      // Highlight
      layer.setPixel(cx - 2, cy - 2, 8);
    } else if (type === 'scroll') {
      const parchment = rng.range(53, 56);
      // Main body
      layer.drawRect(cx - 4, cy - 3, 8, 6, parchment);
      // Roll ends
      layer.drawCircle(cx - 4, cy, 2, parchment + 1, true);
      layer.drawCircle(cx + 4, cy, 2, parchment + 1, true);
      // Text lines
      for (let i = 0; i < 3; i++) layer.drawRect(cx - 2, cy - 2 + i * 2, 4, 1, 1);
      // Ribbon
      layer.setPixel(cx, cy + 4, 9);
    } else if (type === 'gem') {
      const gemColor = rng.pick([9, 40, 68, 4, 15]);
      const highlight = gemColor + 1;
      // Diamond shape
      const size = rng.range(3, 5);
      for (let dy = -size; dy <= size; dy++) {
        const rowW = size - Math.abs(dy);
        for (let dx = -rowW; dx <= rowW; dx++) {
          layer.setPixel(cx + dx, cy + dy, dx + dy < 0 ? highlight : gemColor);
        }
      }
    } else {
      // Key
      const metal = rng.range(55, 58);
      // Bow (circular handle)
      layer.drawCircle(cx - 3, cy - 2, 3, metal, false);
      // Shaft
      layer.drawRect(cx, cy - 2, 6, 1, metal);
      // Teeth
      layer.drawRect(cx + 4, cy - 1, 1, 2, metal);
      layer.drawRect(cx + 6, cy - 1, 1, 3, metal);
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/item/
git commit -m "feat(generators): implement ItemGenerator with tests"
```

---

### Task 9: VFXGenerator (New)

**Files:**
- Create: `packages/generators/src/vfx/VFXGenerator.ts`
- Create: `packages/generators/src/vfx/VFXGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/vfx/VFXGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { VFXGenerator } from './VFXGenerator.js';

const defaults = { effect: 'fire', intensity: 50, seed: 42 };

describe('VFXGenerator', () => {
  const gen = new VFXGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all effects work', async () => {
    for (const effect of ['fire', 'ice', 'lightning', 'heal']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, effect });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/vfx/VFXGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const RAMPS: Record<string, number[]> = {
  fire:      [55, 9, 10, 11, 8],      // yellow -> red -> orange -> white
  ice:       [68, 69, 70, 15, 8],      // blue -> cyan -> white
  lightning: [11, 15, 8, 4, 69],       // yellow -> white -> purple -> blue
  heal:      [40, 42, 43, 44, 8],      // green ramp -> white
};

export class VFXGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_vfx', name: 'generators.vfx', category: 'VFX', icon: '✨',
  };

  getSchema(): ParamSchema {
    return {
      effect: {
        type: 'select', value: 'fire', label: 'Effect',
        options: [
          { value: 'fire', label: 'Fire' }, { value: 'ice', label: 'Ice' },
          { value: 'lightning', label: 'Lightning' }, { value: 'heal', label: 'Heal' },
        ],
      },
      intensity: { type: 'range', value: 50, label: 'Intensity', min: 10, max: 100 },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const effect = (params['effect'] as string) ?? 'fire';
    const intensity = ((params['intensity'] as number) ?? 50) / 100;
    const ramp = RAMPS[effect] ?? RAMPS['fire']!;
    const cx = Math.floor(w / 2);
    const cy = Math.floor(h / 2);

    if (effect === 'lightning') {
      // Zigzag bolt from top to bottom
      let x = cx;
      for (let y = 2; y < h - 2; y++) {
        x += rng.range(-2, 2);
        x = Math.max(2, Math.min(w - 3, x));
        const c = ramp[rng.range(0, ramp.length - 1)]!;
        layer.setPixel(x, y, c);
        layer.setPixel(x - 1, y, ramp[0]!);
        layer.setPixel(x + 1, y, ramp[0]!);
        // Branch
        if (rng.range(0, 5) === 0) {
          const bx = x + rng.pick([-3, 3]);
          layer.setPixel(bx, y, ramp[1]!);
          layer.setPixel(bx, y + 1, ramp[2]!);
        }
      }
    } else {
      // Particle system for fire/ice/heal
      const count = Math.floor(30 * intensity);
      for (let i = 0; i < count; i++) {
        const px = cx + rng.range(-Math.floor(w * 0.3), Math.floor(w * 0.3));
        const py = cy + rng.range(-Math.floor(h * 0.3), Math.floor(h * 0.3));
        const dist = Math.sqrt((px - cx) ** 2 + (py - cy) ** 2);
        const maxDist = Math.floor(w * 0.35);
        const rampIdx = Math.min(ramp.length - 1, Math.floor((dist / maxDist) * ramp.length));
        layer.setPixel(px, py, ramp[rampIdx]!);
        // Glow (adjacent pixels)
        if (rng.range(0, 2) === 0) {
          layer.setPixel(px + rng.range(-1, 1), py + rng.range(-1, 1), ramp[Math.min(rampIdx + 1, ramp.length - 1)]!);
        }
      }
    }

    // Aura ring (outer glow)
    const auraR = Math.floor(Math.min(w, h) * 0.35 * intensity);
    for (let a = 0; a < 20; a++) {
      const angle = rng.next() * Math.PI * 2;
      const r = auraR + rng.range(-2, 2);
      layer.setPixel(cx + Math.round(Math.cos(angle) * r), cy + Math.round(Math.sin(angle) * r), ramp[0]!);
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/vfx/
git commit -m "feat(generators): implement VFXGenerator with tests"
```

---

### Task 10: UIGenerator (New)

**Files:**
- Create: `packages/generators/src/ui/UIGenerator.ts`
- Create: `packages/generators/src/ui/UIGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/ui/UIGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { UIGenerator } from './UIGenerator.js';

const defaults = { element: 'button', seed: 42 };

describe('UIGenerator', () => {
  const gen = new UIGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all elements work', async () => {
    for (const element of ['button', 'frame', 'healthbar', 'icon_border']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, element });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/ui/UIGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

export class UIGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_ui', name: 'generators.ui', category: 'UI', icon: '🖼️',
  };

  getSchema(): ParamSchema {
    return {
      element: {
        type: 'select', value: 'button', label: 'Element',
        options: [
          { value: 'button', label: 'Button' }, { value: 'frame', label: 'Frame' },
          { value: 'healthbar', label: 'Health Bar' }, { value: 'icon_border', label: 'Icon Border' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const element = (params['element'] as string) ?? 'button';

    const bgColor = rng.range(6, 8);
    const borderColor = rng.range(1, 3);
    const highlightColor = 8;
    const accentColor = rng.pick([9, 40, 68, 55]);

    if (element === 'button') {
      const bw = Math.floor(w * 0.7);
      const bh = Math.floor(h * 0.3);
      const x0 = Math.floor((w - bw) / 2);
      const y0 = Math.floor((h - bh) / 2);
      // Body
      layer.drawRect(x0, y0, bw, bh, bgColor);
      // Border
      layer.drawRect(x0, y0, bw, 1, highlightColor);
      layer.drawRect(x0, y0 + bh - 1, bw, 1, borderColor);
      layer.drawRect(x0, y0, 1, bh, highlightColor);
      layer.drawRect(x0 + bw - 1, y0, 1, bh, borderColor);
      // Center dot (simulating text)
      layer.setPixel(Math.floor(w / 2), Math.floor(h / 2), 1);
    } else if (element === 'frame') {
      const margin = 4;
      // Outer border
      layer.drawRect(margin, margin, w - margin * 2, 2, borderColor);
      layer.drawRect(margin, h - margin - 2, w - margin * 2, 2, borderColor);
      layer.drawRect(margin, margin, 2, h - margin * 2, borderColor);
      layer.drawRect(w - margin - 2, margin, 2, h - margin * 2, borderColor);
      // Corner decorations
      for (const [cx, cy] of [[margin, margin], [w - margin - 3, margin], [margin, h - margin - 3], [w - margin - 3, h - margin - 3]]) {
        layer.drawRect(cx!, cy!, 3, 3, accentColor);
      }
      // Inner fill (semi-transparent bg)
      layer.drawRect(margin + 3, margin + 3, w - margin * 2 - 6, h - margin * 2 - 6, bgColor);
    } else if (element === 'healthbar') {
      const barW = Math.floor(w * 0.8);
      const barH = Math.floor(h * 0.15);
      const x0 = Math.floor((w - barW) / 2);
      const y0 = Math.floor((h - barH) / 2);
      // Background
      layer.drawRect(x0, y0, barW, barH, 1);
      // Fill (random health amount)
      const fillPct = rng.range(20, 100) / 100;
      const fillW = Math.floor(barW * fillPct);
      const fillColor = fillPct > 0.5 ? 40 : fillPct > 0.25 ? 55 : 9;
      layer.drawRect(x0, y0, fillW, barH, fillColor);
      // Border
      layer.drawRect(x0, y0, barW, 1, borderColor);
      layer.drawRect(x0, y0 + barH - 1, barW, 1, borderColor);
    } else {
      // Icon border (square frame)
      const size = Math.min(w, h) - 8;
      const x0 = Math.floor((w - size) / 2);
      const y0 = Math.floor((h - size) / 2);
      // Outer
      layer.drawRect(x0, y0, size, size, bgColor);
      // Border
      layer.drawRect(x0, y0, size, 1, highlightColor);
      layer.drawRect(x0, y0 + size - 1, size, 1, borderColor);
      layer.drawRect(x0, y0, 1, size, highlightColor);
      layer.drawRect(x0 + size - 1, y0, 1, size, borderColor);
      // Inner
      layer.drawRect(x0 + 2, y0 + 2, size - 4, size - 4, rng.range(1, 3));
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/ui/
git commit -m "feat(generators): implement UIGenerator with tests"
```

---

### Task 11: EquipmentGenerator (New)

**Files:**
- Create: `packages/generators/src/equipment/EquipmentGenerator.ts`
- Create: `packages/generators/src/equipment/EquipmentGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/equipment/EquipmentGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { EquipmentGenerator } from './EquipmentGenerator.js';

const defaults = { equipType: 'shield', seed: 42 };

describe('EquipmentGenerator', () => {
  const gen = new EquipmentGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all types work', async () => {
    for (const equipType of ['shield', 'ring', 'amulet']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, equipType });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(3);
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/equipment/EquipmentGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

export class EquipmentGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_equipment', name: 'generators.equipment', category: 'EQUIPMENT', icon: '💍',
  };

  getSchema(): ParamSchema {
    return {
      equipType: {
        type: 'select', value: 'shield', label: 'Type',
        options: [
          { value: 'shield', label: 'Shield' }, { value: 'ring', label: 'Ring' },
          { value: 'amulet', label: 'Amulet' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const cx = Math.floor(ctx.width / 2);
    const cy = Math.floor(ctx.height / 2);
    const type = (params['equipType'] as string) ?? 'shield';
    const metal = rng.range(6, 8);
    const accent = rng.pick([9, 40, 68, 55]);

    if (type === 'shield') {
      // Kite shield shape
      const sw = rng.range(6, 9);
      const sh = rng.range(8, 12);
      for (let dy = -sh; dy <= sh; dy++) {
        const rowW = dy < 0 ? sw : Math.max(1, sw - Math.floor(dy * sw / sh));
        for (let dx = -rowW; dx <= rowW; dx++) {
          layer.setPixel(cx + dx, cy + dy, metal);
        }
      }
      // Border
      layer.drawCircle(cx, cy - sh + 2, sw, metal + 1, false);
      // Emblem
      layer.drawRect(cx - 1, cy - 2, 2, 4, accent);
      layer.drawRect(cx - 2, cy - 1, 4, 2, accent);
    } else if (type === 'ring') {
      const outerR = rng.range(4, 6);
      const innerR = outerR - 2;
      for (let dy = -outerR; dy <= outerR; dy++) {
        for (let dx = -outerR; dx <= outerR; dx++) {
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist <= outerR && dist >= innerR) {
            layer.setPixel(cx + dx, cy + dy, metal);
          }
        }
      }
      // Gem setting
      layer.setPixel(cx, cy - outerR + 1, accent);
      layer.setPixel(cx - 1, cy - outerR + 1, accent);
      layer.setPixel(cx + 1, cy - outerR + 1, accent);
    } else {
      // Amulet: chain + pendant
      // Chain (arc)
      for (let t = 0; t < 12; t++) {
        const angle = Math.PI * 0.3 + (t / 12) * Math.PI * 0.4;
        const x = cx + Math.round(Math.cos(angle) * 10);
        const y = cy - 8 + Math.round(Math.sin(angle) * 6);
        layer.setPixel(x, y, metal);
      }
      // Pendant (diamond)
      const pSize = rng.range(3, 5);
      for (let dy = -pSize; dy <= pSize; dy++) {
        const rowW = pSize - Math.abs(dy);
        for (let dx = -rowW; dx <= rowW; dx++) {
          layer.setPixel(cx + dx, cy + 2 + dy, accent);
        }
      }
      // Bail (connector)
      layer.setPixel(cx, cy + 2 - pSize - 1, metal);
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/equipment/
git commit -m "feat(generators): implement EquipmentGenerator with tests"
```

---

### Task 12: PropsGenerator (New)

**Files:**
- Create: `packages/generators/src/props/PropsGenerator.ts`
- Create: `packages/generators/src/props/PropsGenerator.test.ts`

- [ ] **Step 1: Write tests**

```typescript
// packages/generators/src/props/PropsGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@unipixel/core/testing';
import { RNG } from '@unipixel/core';
import { PropsGenerator } from './PropsGenerator.js';

const defaults = { propType: 'barrel', seed: 42 };

describe('PropsGenerator', () => {
  const gen = new PropsGenerator();

  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(64, 64);
    await gen.generate(ctx, new RNG(42), defaults);
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(10);
  });

  it('deterministic', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(42), defaults);
    await gen.generate(ctx2, new RNG(42), defaults);
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('respects bounds', async () => {
    const ctx = new MockRenderContext(32, 32);
    await expect(gen.generate(ctx, new RNG(1), defaults)).resolves.not.toThrow();
  });

  it('all prop types work', async () => {
    for (const propType of ['barrel', 'crate', 'torch', 'chest', 'pot']) {
      const ctx = new MockRenderContext(64, 64);
      await gen.generate(ctx, new RNG(1), { ...defaults, propType });
      expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
    }
  });

  it('different seeds differ', async () => {
    const ctx1 = new MockRenderContext(64, 64);
    const ctx2 = new MockRenderContext(64, 64);
    await gen.generate(ctx1, new RNG(1), defaults);
    await gen.generate(ctx2, new RNG(999), defaults);
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/generators/src/props/PropsGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@unipixel/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

export class PropsGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_props', name: 'generators.props', category: 'PROPS', icon: '🪣',
  };

  getSchema(): ParamSchema {
    return {
      propType: {
        type: 'select', value: 'barrel', label: 'Prop',
        options: [
          { value: 'barrel', label: 'Barrel' }, { value: 'crate', label: 'Crate' },
          { value: 'torch', label: 'Torch' }, { value: 'chest', label: 'Chest' },
          { value: 'pot', label: 'Pot' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const cx = Math.floor(ctx.width / 2);
    const cy = Math.floor(ctx.height / 2);
    const type = (params['propType'] as string) ?? 'barrel';
    const wood = rng.range(57, 59);
    const woodDark = wood - 1;
    const metal = rng.range(6, 8);

    if (type === 'barrel') {
      // Barrel body (ellipse)
      for (let dy = -6; dy <= 6; dy++) {
        const rowW = 5 - Math.abs(Math.floor(dy * 0.3));
        for (let dx = -rowW; dx <= rowW; dx++) {
          layer.setPixel(cx + dx, cy + dy, rng.range(0, 3) === 0 ? woodDark : wood);
        }
      }
      // Metal bands
      layer.drawRect(cx - 5, cy - 4, 10, 1, metal);
      layer.drawRect(cx - 5, cy + 3, 10, 1, metal);
    } else if (type === 'crate') {
      layer.drawRect(cx - 5, cy - 5, 10, 10, wood);
      // Cross planks
      layer.drawLine(cx - 5, cy - 5, cx + 4, cy + 4, woodDark);
      layer.drawLine(cx + 4, cy - 5, cx - 5, cy + 4, woodDark);
      // Border
      layer.drawRect(cx - 5, cy - 5, 10, 1, woodDark);
      layer.drawRect(cx - 5, cy + 4, 10, 1, woodDark);
      // Nails
      layer.setPixel(cx - 4, cy - 4, metal);
      layer.setPixel(cx + 3, cy - 4, metal);
      layer.setPixel(cx - 4, cy + 3, metal);
      layer.setPixel(cx + 3, cy + 3, metal);
    } else if (type === 'torch') {
      // Handle
      for (let y = cy; y < cy + 10; y++) layer.setPixel(cx, y, wood);
      // Flame
      const flameColors = [55, 9, 10, 11];
      for (let dy = -4; dy <= 0; dy++) {
        const fw = Math.max(1, 3 + dy);
        for (let dx = -fw; dx <= fw; dx++) {
          const c = flameColors[rng.range(0, flameColors.length - 1)]!;
          layer.setPixel(cx + dx, cy + dy, c);
        }
      }
      layer.setPixel(cx, cy - 5, 11);
    } else if (type === 'chest') {
      // Body
      layer.drawRect(cx - 6, cy - 2, 12, 7, wood);
      // Lid (slightly wider, arched)
      layer.drawRect(cx - 7, cy - 5, 14, 4, woodDark);
      // Lock
      layer.drawRect(cx - 1, cy - 2, 2, 2, rng.pick([55, metal]));
      // Corners
      layer.setPixel(cx - 6, cy - 2, metal);
      layer.setPixel(cx + 5, cy - 2, metal);
    } else {
      // Pot (round)
      const potColor = rng.range(52, 55);
      layer.drawCircle(cx, cy, 5, potColor, true);
      // Rim
      layer.drawRect(cx - 5, cy - 5, 10, 1, potColor + 1);
      // Highlight
      layer.setPixel(cx - 2, cy - 2, potColor + 2);
    }

    ctx.commitLayer(layer);
  }
}
```

- [ ] **Step 3: Run tests, verify pass**
- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/props/
git commit -m "feat(generators): implement PropsGenerator with tests"
```

---

### Task 13: Registry Integration + Full Suite Verification

**Files:**
- Modify: `packages/generators/src/index.ts`

- [ ] **Step 1: Update barrel export**

```typescript
// packages/generators/src/index.ts
export { BaseGenerator } from './base/BaseGenerator.js';
export { GeneratorRegistry } from './registry.js';

export { WeaponGenerator } from './weapon/WeaponGenerator.js';
export { BuildingGenerator } from './building/BuildingGenerator.js';
export { TerrainGenerator } from './terrain/TerrainGenerator.js';
export { NatureGenerator } from './nature/NatureGenerator.js';
export { CharacterGenerator } from './character/CharacterGenerator.js';
export { CreatureGenerator } from './creature/CreatureGenerator.js';
export { ArmorGenerator } from './armor/ArmorGenerator.js';
export { ItemGenerator } from './item/ItemGenerator.js';
export { VFXGenerator } from './vfx/VFXGenerator.js';
export { UIGenerator } from './ui/UIGenerator.js';
export { EquipmentGenerator } from './equipment/EquipmentGenerator.js';
export { PropsGenerator } from './props/PropsGenerator.js';
```

- [ ] **Step 2: Run full test suite**

Run: `cd packages/generators && pnpm vitest run`
Expected: 60 tests (12 generators x 5 tests) passing

- [ ] **Step 3: Run build**

Run: `pnpm build`
Expected: Both core and generators build clean

- [ ] **Step 4: Commit**

```bash
git add packages/generators/src/index.ts
git commit -m "feat(generators): register all 12 generators in barrel export"
```
