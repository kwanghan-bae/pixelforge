# Template-Based Asset Generation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace primitive procedural generators with a template-based system: collect CC0 pixel art sprites, palette-remap them as templates, then generate thousands of high-quality variations via color shifts, mirroring, scaling, and PostProcess effects.

**Architecture:** New collection pipeline stores CC0 sprites as palette-indexed Layer buffers (MessagePack) in `data/templates/{category}/`. A new `TemplateGenerator` replaces procedural generators — it loads a random template, applies random variations (hue shift, mirror, saturation, PostProcess), and outputs to canvas. 100 templates × 20 variations = 2,000+ assets per category.

**Tech Stack:** TypeScript, sharp, @msgpack/msgpack, existing PaletteManager + PostProcessPipeline

---

### Task 1: Template Collection Pipeline — Save CC0 Sprites as Palette-Indexed Templates

**Files:**
- Create: `tools/asset-collector/template-collector.ts`
- Create: `data/templates/.gitkeep`

This script downloads CC0 sprites (reusing existing source collectors), resizes to 32×32, palette-remaps to Eastern 256-color palette, and saves as MessagePack template files.

- [ ] **Step 1: Implement template collector**

```typescript
// tools/asset-collector/template-collector.ts
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { encode } from '@msgpack/msgpack';
import { openGameArt } from './sources/opengameart.js';
import { kenney } from './sources/kenney.js';
import { gameIcons } from './sources/gameicons.js';
import { Deduplicator } from './dedup.js';
import { ALL_CATEGORIES, type AssetSource } from './sources/types.js';

const SOURCES: AssetSource[] = [openGameArt, kenney, gameIcons];
const OUTPUT_DIR = path.resolve('data/templates');
const HASH_DIR = path.resolve('data/templates/.hashes');
const SIZES = [32, 64];

// Simple palette: map RGBA pixel to nearest palette index
function rgbToPaletteIndex(r: number, g: number, b: number, a: number): number {
  if (a < 128) return 0; // transparent
  // Quantize to 256-color space using 6×6×6 RGB cube (indices 16-231)
  const ri = Math.round(r / 255 * 5);
  const gi = Math.round(g / 255 * 5);
  const bi = Math.round(b / 255 * 5);
  return 16 + ri * 36 + gi * 6 + bi;
}

async function processSprite(pngBuffer: Buffer, size: number): Promise<Uint8Array | null> {
  try {
    const { data, info } = await sharp(pngBuffer)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const pixels = new Uint8Array(info.width * info.height);
    let nonEmpty = 0;

    for (let i = 0; i < info.width * info.height; i++) {
      const r = data[i * 4] ?? 0;
      const g = data[i * 4 + 1] ?? 0;
      const b = data[i * 4 + 2] ?? 0;
      const a = data[i * 4 + 3] ?? 0;
      pixels[i] = rgbToPaletteIndex(r, g, b, a);
      if (pixels[i] !== 0) nonEmpty++;
    }

    // Skip nearly empty sprites (< 5% filled)
    if (nonEmpty < size * size * 0.05) return null;

    return pixels;
  } catch { return null; }
}

async function collectTemplates(categories: string[], sourceNames: string[], limitPerSource: number) {
  fs.mkdirSync(HASH_DIR, { recursive: true });
  const activeSources = SOURCES.filter(s => sourceNames.includes(s.name));

  console.log(`\nPixelForge Template Collector`);
  console.log(`  Sources: ${activeSources.map(s => s.name).join(', ')}`);
  console.log(`  Categories: ${categories.join(', ')}`);
  console.log(`  Limit per source: ${limitPerSource}\n`);

  for (const category of categories) {
    console.log(`\n--- ${category.toUpperCase()} ---`);
    const dedup = new Deduplicator(path.join(HASH_DIR, `${category}.json`));

    for (const size of SIZES) {
      const catDir = path.join(OUTPUT_DIR, category, `${size}x${size}`);
      fs.mkdirSync(catDir, { recursive: true });

      let count = 0;
      for (const source of activeSources) {
        process.stdout.write(`  [${source.name}:${size}px] `);
        let sourceCount = 0;

        try {
          for await (const { buffer } of source.collect(category, limitPerSource)) {
            if (!dedup.isNew(buffer)) continue;
            const pixels = await processSprite(buffer, size);
            if (!pixels) continue;

            const templateId = `${category}_${size}_${count}`;
            const templateData = encode({ id: templateId, category, size, pixels });
            fs.writeFileSync(path.join(catDir, `${templateId}.msgpack`), templateData);

            count++;
            sourceCount++;
            if (sourceCount % 10 === 0) process.stdout.write('#');
            else process.stdout.write('.');
          }
        } catch { /* skip source errors */ }

        console.log(` ${sourceCount} templates`);
      }

      console.log(`  ${size}×${size}: ${count} total templates saved`);
    }

    dedup.save();
  }

  // Print summary
  console.log('\n=== Summary ===');
  for (const category of categories) {
    for (const size of SIZES) {
      const dir = path.join(OUTPUT_DIR, category, `${size}x${size}`);
      const count = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.msgpack')).length : 0;
      console.log(`  ${category}/${size}x${size}: ${count} templates`);
    }
  }
}

// CLI
const args = process.argv.slice(2);
const getArg = (name: string, def: string) => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
};

const categories = getArg('categories', ALL_CATEGORIES.join(',')).split(',');
const sources = getArg('sources', 'opengameart,kenney,gameicons').split(',');
const limit = parseInt(getArg('limit', '200'), 10);

collectTemplates(categories, sources, limit).catch(console.error);
```

- [ ] **Step 2: Add script to root package.json**

Add to scripts:
```json
"collect-templates": "tsx tools/asset-collector/template-collector.ts"
```

- [ ] **Step 3: Test with small run**

```bash
pnpm collect-templates --categories weapon --sources kenney,gameicons --limit 20
ls data/templates/weapon/32x32/ | head -5
ls data/templates/weapon/32x32/ | wc -l
```

Expected: Template msgpack files in `data/templates/weapon/32x32/`

- [ ] **Step 4: Commit**

```bash
git add tools/asset-collector/template-collector.ts data/templates/ package.json
git commit -m "feat(collector): add template collector — saves CC0 sprites as palette-indexed templates"
```

---

### Task 2: TemplateLoader in Core Package

**Files:**
- Create: `packages/core/src/templates/TemplateLoader.ts`
- Create: `packages/core/src/templates/TemplateLoader.test.ts`
- Modify: `packages/core/src/index.ts`

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/templates/TemplateLoader.test.ts
import { describe, it, expect } from 'vitest';
import { TemplateLoader } from './TemplateLoader.js';
import { encode } from '@msgpack/msgpack';

describe('TemplateLoader', () => {
  const mockFetcher = {
    async listTemplates(category: string, size: number): Promise<string[]> {
      return ['weapon_32_0', 'weapon_32_1', 'weapon_32_2'];
    },
    async loadTemplate(id: string): Promise<{ pixels: Uint8Array; size: number }> {
      const pixels = new Uint8Array(32 * 32);
      pixels.fill(40); // non-transparent
      pixels[0] = 0; // one transparent pixel
      return { pixels, size: 32 };
    },
  };

  it('lists available templates', async () => {
    const loader = new TemplateLoader(mockFetcher);
    const list = await loader.listTemplates('weapon', 32);
    expect(list.length).toBe(3);
  });

  it('loads a template as pixel buffer', async () => {
    const loader = new TemplateLoader(mockFetcher);
    const tmpl = await loader.loadTemplate('weapon_32_0');
    expect(tmpl.pixels.length).toBe(32 * 32);
    expect(tmpl.size).toBe(32);
  });

  it('loads random template', async () => {
    const loader = new TemplateLoader(mockFetcher);
    const tmpl = await loader.loadRandom('weapon', 32);
    expect(tmpl).not.toBeNull();
    expect(tmpl!.pixels.length).toBe(32 * 32);
  });
});
```

- [ ] **Step 2: Implement TemplateLoader**

```typescript
// packages/core/src/templates/TemplateLoader.ts
export interface TemplateFetcher {
  listTemplates(category: string, size: number): Promise<string[]>;
  loadTemplate(id: string): Promise<{ pixels: Uint8Array; size: number }>;
}

export class TemplateLoader {
  private fetcher: TemplateFetcher;
  private cache = new Map<string, { pixels: Uint8Array; size: number }>();
  private listCache = new Map<string, string[]>();

  constructor(fetcher: TemplateFetcher) {
    this.fetcher = fetcher;
  }

  async listTemplates(category: string, size: number): Promise<string[]> {
    const key = `${category}/${size}`;
    if (this.listCache.has(key)) return this.listCache.get(key)!;
    const list = await this.fetcher.listTemplates(category, size);
    this.listCache.set(key, list);
    return list;
  }

  async loadTemplate(id: string): Promise<{ pixels: Uint8Array; size: number }> {
    if (this.cache.has(id)) return this.cache.get(id)!;
    const tmpl = await this.fetcher.loadTemplate(id);
    this.cache.set(id, tmpl);
    return tmpl;
  }

  async loadRandom(category: string, size: number): Promise<{ pixels: Uint8Array; size: number } | null> {
    const list = await this.listTemplates(category, size);
    if (list.length === 0) return null;
    const id = list[Math.floor(Math.random() * list.length)]!;
    return this.loadTemplate(id);
  }
}
```

- [ ] **Step 3: Add to core exports**

Add to `packages/core/src/index.ts`:
```typescript
// Templates
export { TemplateLoader, type TemplateFetcher } from './templates/TemplateLoader.js';
```

- [ ] **Step 4: Run tests, build, commit**

```bash
cd packages/core && pnpm vitest run src/templates/TemplateLoader.test.ts && pnpm build
git add packages/core/src/templates/ packages/core/src/index.ts
git commit -m "feat(core): add TemplateLoader for template-based generation"
```

---

### Task 3: Variation Engine — Color Shift, Mirror, Hue Rotate

**Files:**
- Create: `packages/core/src/templates/VariationEngine.ts`
- Create: `packages/core/src/templates/VariationEngine.test.ts`

The variation engine takes a palette-indexed pixel buffer and creates variations by shifting colors, mirroring, rotating hue, and adjusting saturation.

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/templates/VariationEngine.test.ts
import { describe, it, expect } from 'vitest';
import { VariationEngine } from './VariationEngine.js';
import { RNG } from '../engine/RNG.js';

describe('VariationEngine', () => {
  const basePixels = new Uint8Array(16);
  basePixels.fill(40);
  basePixels[0] = 0; // transparent

  it('colorShift changes non-transparent pixels', () => {
    const result = VariationEngine.colorShift(basePixels, 4, 10);
    expect(result[0]).toBe(0); // transparent stays
    expect(result[1]).not.toBe(40); // shifted
  });

  it('mirror flips horizontally', () => {
    const pixels = new Uint8Array(4); // 2x2
    pixels[0] = 1; pixels[1] = 2;
    pixels[2] = 3; pixels[3] = 4;
    const result = VariationEngine.mirror(pixels, 2, 2);
    expect(result[0]).toBe(2); expect(result[1]).toBe(1);
    expect(result[2]).toBe(4); expect(result[3]).toBe(3);
  });

  it('randomVariation produces different output', () => {
    const rng = new RNG(42);
    const v1 = VariationEngine.randomVariation(basePixels, 4, 4, rng);
    const rng2 = new RNG(999);
    const v2 = VariationEngine.randomVariation(basePixels, 4, 4, rng2);
    expect(v1).not.toEqual(v2);
  });

  it('randomVariation preserves transparency', () => {
    const rng = new RNG(42);
    const result = VariationEngine.randomVariation(basePixels, 4, 4, rng);
    expect(result[0]).toBe(0);
  });
});
```

- [ ] **Step 2: Implement VariationEngine**

```typescript
// packages/core/src/templates/VariationEngine.ts
import type { IRNG } from '../types/rng.js';

export class VariationEngine {
  /**
   * Shift all non-transparent palette indices by an offset.
   * Keeps indices within valid range (1-255), wraps around.
   */
  static colorShift(pixels: Uint8Array, size: number, offset: number): Uint8Array {
    const result = new Uint8Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] === 0) { result[i] = 0; continue; }
      // Shift within 1-255 range
      let shifted = (pixels[i]! + offset) % 255;
      if (shifted <= 0) shifted += 254;
      result[i] = shifted;
    }
    return result;
  }

  /**
   * Mirror pixels horizontally.
   */
  static mirror(pixels: Uint8Array, width: number, height: number): Uint8Array {
    const result = new Uint8Array(pixels.length);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        result[y * width + x] = pixels[y * width + (width - 1 - x)] ?? 0;
      }
    }
    return result;
  }

  /**
   * Swap two color ranges — e.g., shift reds to blues.
   */
  static hueRotate(pixels: Uint8Array, rotateAmount: number): Uint8Array {
    const result = new Uint8Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] === 0) { result[i] = 0; continue; }
      const idx = pixels[i]!;
      // Rotate within the 6x6x6 color cube (indices 16-231)
      if (idx >= 16 && idx <= 231) {
        const cubeIdx = idx - 16;
        const r = Math.floor(cubeIdx / 36);
        const g = Math.floor((cubeIdx % 36) / 6);
        const b = cubeIdx % 6;
        // Rotate RGB channels
        const rotated = rotateAmount % 3;
        let nr = r, ng = g, nb = b;
        if (rotated === 1) { nr = g; ng = b; nb = r; }
        else if (rotated === 2) { nr = b; ng = r; nb = g; }
        result[i] = 16 + nr * 36 + ng * 6 + nb;
      } else {
        result[i] = idx;
      }
    }
    return result;
  }

  /**
   * Brighten or darken all non-transparent pixels.
   */
  static brightnessShift(pixels: Uint8Array, amount: number): Uint8Array {
    const result = new Uint8Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] === 0) { result[i] = 0; continue; }
      const idx = pixels[i]!;
      if (idx >= 16 && idx <= 231) {
        const cubeIdx = idx - 16;
        const r = Math.min(5, Math.max(0, Math.floor(cubeIdx / 36) + amount));
        const g = Math.min(5, Math.max(0, Math.floor((cubeIdx % 36) / 6) + amount));
        const b = Math.min(5, Math.max(0, (cubeIdx % 6) + amount));
        result[i] = 16 + r * 36 + g * 6 + b;
      } else {
        result[i] = idx;
      }
    }
    return result;
  }

  /**
   * Apply a random combination of variations.
   */
  static randomVariation(pixels: Uint8Array, width: number, height: number, rng: IRNG): Uint8Array {
    let result = new Uint8Array(pixels);

    // 50% chance: mirror
    if (rng.next() > 0.5) {
      result = VariationEngine.mirror(result, width, height);
    }

    // Always: color shift (random offset 10-80)
    const colorOffset = rng.range(10, 80);
    result = VariationEngine.colorShift(result, width * height, colorOffset);

    // 33% chance: hue rotate
    if (rng.next() < 0.33) {
      result = VariationEngine.hueRotate(result, rng.range(1, 2));
    }

    // 25% chance: brightness shift
    if (rng.next() < 0.25) {
      result = VariationEngine.brightnessShift(result, rng.range(-1, 1));
    }

    return result;
  }
}
```

- [ ] **Step 3: Add to core exports**

Add to `packages/core/src/index.ts`:
```typescript
export { VariationEngine } from './templates/VariationEngine.js';
```

- [ ] **Step 4: Run tests, build, commit**

```bash
cd packages/core && pnpm vitest run src/templates/VariationEngine.test.ts && pnpm build
git add packages/core/src/templates/VariationEngine* packages/core/src/index.ts
git commit -m "feat(core): add VariationEngine for template-based color/mirror/hue variations"
```

---

### Task 4: Template-Based Generator

**Files:**
- Create: `packages/generators/src/template/TemplateBasedGenerator.ts`
- Create: `packages/generators/src/template/TemplateBasedGenerator.test.ts`

This is a new generator type that loads templates and produces variations. It replaces the role of procedural generators for categories that have templates.

- [ ] **Step 1: Write test**

```typescript
// packages/generators/src/template/TemplateBasedGenerator.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from '@pixelforge/core/testing';
import { RNG } from '@pixelforge/core';
import { TemplateBasedGenerator } from './TemplateBasedGenerator.js';

// Mock templates: 3 simple 4x4 sprites
const mockTemplates = [
  { id: 'test_0', pixels: new Uint8Array(16).fill(40), size: 4 },
  { id: 'test_1', pixels: new Uint8Array(16).fill(60), size: 4 },
  { id: 'test_2', pixels: new Uint8Array(16).fill(80), size: 4 },
];
// Set transparent pixel
mockTemplates.forEach(t => { t.pixels[0] = 0; });

const gen = new TemplateBasedGenerator('weapon', 'WEAPON', mockTemplates);

describe('TemplateBasedGenerator', () => {
  it('generates non-empty output', async () => {
    const ctx = new MockRenderContext(32, 32);
    await gen.generate(ctx, new RNG(42), { seed: 42 });
    expect(ctx.getNonTransparentPixelCount()).toBeGreaterThan(5);
  });

  it('deterministic for same seed', async () => {
    const ctx1 = new MockRenderContext(32, 32);
    const ctx2 = new MockRenderContext(32, 32);
    await gen.generate(ctx1, new RNG(42), { seed: 42 });
    await gen.generate(ctx2, new RNG(42), { seed: 42 });
    expect(ctx1.toBuffer()).toEqual(ctx2.toBuffer());
  });

  it('different seeds produce different output', async () => {
    const ctx1 = new MockRenderContext(32, 32);
    const ctx2 = new MockRenderContext(32, 32);
    await gen.generate(ctx1, new RNG(1), { seed: 1 });
    await gen.generate(ctx2, new RNG(999), { seed: 999 });
    expect(ctx1.toBuffer()).not.toEqual(ctx2.toBuffer());
  });
});
```

- [ ] **Step 2: Implement TemplateBasedGenerator**

```typescript
// packages/generators/src/template/TemplateBasedGenerator.ts
import type {
  GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG,
  GeneratorCategory, ILayer,
} from '@pixelforge/core';
import { VariationEngine, Layer, createDefaultPipeline, PaletteManager, type PostProcessConfig } from '@pixelforge/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

interface TemplateData {
  id: string;
  pixels: Uint8Array;
  size: number;
}

const CATEGORY_ICONS: Record<string, string> = {
  weapon: '⚔️', building: '🏰', terrain: '🏞️', nature: '🌲',
  character: '🧑', creature: '🐉', armor: '🛡️', item: '🧪',
  vfx: '✨', ui: '🖼️', equipment: '💍', props: '🪣',
};

export class TemplateBasedGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta;
  private templates: TemplateData[];

  constructor(category: string, categoryEnum: GeneratorCategory, templates: TemplateData[]) {
    super();
    this.meta = {
      id: `gen_${category}`,
      name: `generators.${category}`,
      category: categoryEnum,
      icon: CATEGORY_ICONS[category] ?? '📦',
    };
    this.templates = templates;
  }

  getSchema(): ParamSchema {
    return {
      seed: { type: 'number', value: 42, label: 'Seed', min: 1, max: 99999 },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    if (this.templates.length === 0) return;

    // Pick a template based on seed
    const templateIdx = rng.range(0, this.templates.length - 1);
    const template = this.templates[templateIdx]!;

    // Apply random variation
    const varied = VariationEngine.randomVariation(
      template.pixels, template.size, template.size, rng,
    );

    // Create layer and copy pixels
    const layer = ctx.createLayer();
    const scale = Math.floor(ctx.width / template.size);
    const offsetX = Math.floor((ctx.width - template.size * scale) / 2);
    const offsetY = Math.floor((ctx.height - template.size * scale) / 2);

    if (scale <= 1) {
      // Direct copy (same size or smaller)
      for (let y = 0; y < template.size && y < ctx.height; y++) {
        for (let x = 0; x < template.size && x < ctx.width; x++) {
          const px = varied[y * template.size + x] ?? 0;
          if (px !== 0) layer.setPixel(x + offsetX, y + offsetY, px);
        }
      }
    } else {
      // Scale up with nearest-neighbor
      for (let y = 0; y < template.size; y++) {
        for (let x = 0; x < template.size; x++) {
          const px = varied[y * template.size + x] ?? 0;
          if (px === 0) continue;
          for (let sy = 0; sy < scale; sy++) {
            for (let sx = 0; sx < scale; sx++) {
              layer.setPixel(offsetX + x * scale + sx, offsetY + y * scale + sy, px);
            }
          }
        }
      }
    }

    // Apply PostProcess
    ctx.commitLayer(this.postProcess(layer, params));
  }
}
```

- [ ] **Step 3: Add to generators index**

Add to `packages/generators/src/index.ts`:
```typescript
export { TemplateBasedGenerator } from './template/TemplateBasedGenerator.js';
```

- [ ] **Step 4: Run tests, build, commit**

```bash
cd packages/generators && pnpm vitest run src/template/TemplateBasedGenerator.test.ts && pnpm build
git add packages/generators/src/template/ packages/generators/src/index.ts
git commit -m "feat(generators): add TemplateBasedGenerator for template-based asset generation"
```

---

### Task 5: Web Integration — Template Fetcher + Generator Registry Update

**Files:**
- Modify: `packages/web/src/lib/stores/generator.svelte.ts`
- Modify: `packages/web/src/lib/components/Explore/AssetGrid.svelte`

Wire templates into the web UI. If templates exist, use TemplateBasedGenerator; otherwise fall back to procedural.

- [ ] **Step 1: Update generator store to support template-based generators**

Read current `packages/web/src/lib/stores/generator.svelte.ts`, then modify `createRegistry()` to:
- Try to fetch template lists from `/data/templates/{category}/32x32/` for each category
- For categories with templates, create `TemplateBasedGenerator` instead of procedural generators
- Fall back to procedural generators if no templates available

The web app serves static files from `static/` or the build output. Templates need to be accessible at a URL. For dev mode, use Vite's `public/` directory or configure a server route.

Simpler approach for now: bundle template data into the generator store at build time via a JSON manifest.

- [ ] **Step 2: Create template manifest builder**

```typescript
// tools/asset-collector/build-template-manifest.ts
import fs from 'fs';
import path from 'path';
import { decode } from '@msgpack/msgpack';

const TEMPLATES_DIR = path.resolve('data/templates');
const OUTPUT = path.resolve('packages/web/static/template-manifest.json');

interface ManifestEntry {
  id: string;
  category: string;
  size: number;
  pixels: number[]; // palette indices as plain array (JSON-safe)
}

const manifest: Record<string, ManifestEntry[]> = {};

for (const category of fs.readdirSync(TEMPLATES_DIR)) {
  const catDir = path.join(TEMPLATES_DIR, category);
  if (!fs.statSync(catDir).isDirectory() || category.startsWith('.')) continue;

  for (const sizeDir of fs.readdirSync(catDir)) {
    const fullDir = path.join(catDir, sizeDir);
    if (!fs.statSync(fullDir).isDirectory()) continue;

    const key = `${category}/${sizeDir}`;
    manifest[key] = [];

    for (const file of fs.readdirSync(fullDir)) {
      if (!file.endsWith('.msgpack')) continue;
      const data = decode(fs.readFileSync(path.join(fullDir, file))) as {
        id: string; category: string; size: number; pixels: Uint8Array;
      };
      manifest[key]!.push({
        id: data.id,
        category: data.category,
        size: data.size,
        pixels: Array.from(data.pixels),
      });
    }
  }
}

fs.writeFileSync(OUTPUT, JSON.stringify(manifest));
const totalTemplates = Object.values(manifest).reduce((s, arr) => s + arr.length, 0);
console.log(`Manifest: ${totalTemplates} templates across ${Object.keys(manifest).length} category/size combos`);
console.log(`Written to: ${OUTPUT}`);
```

Add to root package.json scripts:
```json
"build-manifest": "tsx tools/asset-collector/build-template-manifest.ts"
```

- [ ] **Step 3: Update generator store to load manifest**

Modify `packages/web/src/lib/stores/generator.svelte.ts` to:
- Fetch `/template-manifest.json` on init
- For each category with templates, create a `TemplateBasedGenerator`
- Mix template-based and procedural generators in the registry

- [ ] **Step 4: Increase AssetGrid generation count**

In `packages/web/src/lib/components/Explore/AssetGrid.svelte`, change:
- `generateBatch(48)` → `generateBatch(120)` on mount (10 per category)
- `generateBatch(24)` → `generateBatch(60)` for Load More

- [ ] **Step 5: Build and verify**

```bash
pnpm build-manifest
pnpm build
pnpm dev
```

- [ ] **Step 6: Commit**

```bash
git add tools/asset-collector/build-template-manifest.ts packages/web/ package.json
git commit -m "feat(web): integrate template-based generators with manifest loading"
```

---

### Task 6: Full Template Collection + Visual Verification

- [ ] **Step 1: Collect templates for all 12 categories**

```bash
pnpm collect-templates --categories weapon,character,creature,building,terrain,nature,armor,item,vfx,ui,equipment,props --sources opengameart,kenney,gameicons --limit 200
```

- [ ] **Step 2: Build manifest**

```bash
pnpm build-manifest
```

Expected: `packages/web/static/template-manifest.json` with 100+ templates per category

- [ ] **Step 3: Rebuild and run**

```bash
pnpm build && pnpm dev
```

- [ ] **Step 4: Verify in browser**

- Open http://localhost:5173
- Check: assets now look like real pixel art (based on CC0 templates with variations)
- Filter by category: each should have 10+ diverse assets
- Click "Load More": generates more variations
- Studio: parameters still work, PostProcess still applies

- [ ] **Step 5: Commit templates and manifest**

```bash
git add data/templates/ packages/web/static/template-manifest.json
git commit -m "data: collect CC0 sprite templates across 12 categories + build manifest"
```
