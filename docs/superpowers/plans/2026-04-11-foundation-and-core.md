# Foundation + Core Engine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish monorepo structure, migrate core engine to TypeScript, implement data layer with MessagePack + lazy loading, and provide shared test utilities.

**Architecture:** pnpm monorepo with `packages/core` as the foundation package. All modules use strict TypeScript with unified interfaces (`IGenerator`, `ILayer`, `IRenderContext`, `IRNG`). Native acceleration via singleton `NativeCore` module replacing 8+ duplicate loading patterns. Data layer uses MessagePack binary format with LRU-cached lazy loading.

**Tech Stack:** TypeScript 5.x, pnpm workspaces, Vitest, ESLint + Prettier, @msgpack/msgpack

**Depends on:** Nothing (first plan)
**Blocks:** Plan 2 (Generators), Plan 3 (Svelte UI), Plan 4 (Rust Dual Target), Plan 5 (Integration)

---

## Task 1: Monorepo Scaffolding

**Files:**
- Create: `pnpm-workspace.yaml`
- Create: `tsconfig.base.json`
- Create: `.eslintrc.cjs`
- Create: `.prettierrc`
- Modify: `package.json` (root)

- [ ] **Step 1: Install pnpm if not present**

Run: `npm i -g pnpm`

- [ ] **Step 2: Create pnpm workspace config**

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
```

- [ ] **Step 3: Create shared TypeScript base config**

```json
// tsconfig.base.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "noUncheckedIndexedAccess": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": false,
    "isolatedModules": true
  }
}
```

- [ ] **Step 4: Create ESLint config**

```javascript
// .eslintrc.cjs
module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
  ignorePatterns: ['dist/', 'node_modules/', 'coverage/', '*.js', '*.cjs'],
};
```

- [ ] **Step 5: Create Prettier config**

```json
// .prettierrc
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2
}
```

- [ ] **Step 6: Update root package.json**

```json
{
  "name": "unipixel-8",
  "version": "3.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "pnpm -r build",
    "test": "pnpm -r test",
    "test:coverage": "pnpm -r test:coverage",
    "lint": "eslint 'packages/*/src/**/*.ts'",
    "lint:fix": "eslint 'packages/*/src/**/*.ts' --fix",
    "format": "prettier --write 'packages/*/src/**/*.ts'",
    "clean": "pnpm -r exec rm -rf dist"
  },
  "devDependencies": {
    "@typescript-eslint/eslint-plugin": "^8.0.0",
    "@typescript-eslint/parser": "^8.0.0",
    "eslint": "^9.0.0",
    "eslint-config-prettier": "^10.0.0",
    "prettier": "^3.4.0",
    "typescript": "^5.7.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "pnpm": ">=9.0.0"
  }
}
```

- [ ] **Step 7: Install dependencies and verify**

Run: `pnpm install`
Expected: Lock file created, no errors

- [ ] **Step 8: Commit**

```bash
git add pnpm-workspace.yaml tsconfig.base.json .eslintrc.cjs .prettierrc package.json pnpm-lock.yaml
git commit -m "chore: scaffold monorepo with pnpm workspace, TypeScript, ESLint, Prettier"
```

---

## Task 2: Core Package Setup

**Files:**
- Create: `packages/core/package.json`
- Create: `packages/core/tsconfig.json`
- Create: `packages/core/vitest.config.ts`
- Create: `packages/core/src/index.ts`

- [ ] **Step 1: Create core package.json**

```json
// packages/core/package.json
{
  "name": "@unipixel/core",
  "version": "3.0.0",
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    },
    "./testing": {
      "types": "./dist/testing/index.d.ts",
      "import": "./dist/testing/index.js"
    }
  },
  "scripts": {
    "build": "tsc",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
  },
  "dependencies": {
    "@msgpack/msgpack": "^3.0.0"
  },
  "devDependencies": {
    "typescript": "^5.7.0",
    "vitest": "^4.0.0",
    "@vitest/coverage-v8": "^4.0.0"
  }
}
```

- [ ] **Step 2: Create core tsconfig.json**

```json
// packages/core/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*.ts"],
  "exclude": ["src/**/*.test.ts", "dist"]
}
```

- [ ] **Step 3: Create vitest config**

```typescript
// packages/core/vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/**/index.ts', 'src/testing/**'],
      thresholds: { statements: 80, branches: 75, functions: 80, lines: 80 },
    },
  },
});
```

- [ ] **Step 4: Create placeholder index**

```typescript
// packages/core/src/index.ts
// Core engine exports — populated as modules are implemented
export {};
```

- [ ] **Step 5: Install and verify**

Run: `cd packages/core && pnpm install && pnpm build`
Expected: Build succeeds, dist/ created

- [ ] **Step 6: Commit**

```bash
git add packages/core/
git commit -m "chore: scaffold @unipixel/core package with TypeScript and Vitest"
```

---

## Task 3: Core Constants & Type Definitions

**Files:**
- Create: `packages/core/src/types/constants.ts`
- Create: `packages/core/src/types/rng.ts`
- Create: `packages/core/src/types/layer.ts`
- Create: `packages/core/src/types/palette.ts`
- Create: `packages/core/src/types/renderer.ts`
- Create: `packages/core/src/types/mask.ts`
- Create: `packages/core/src/types/generator.ts`
- Create: `packages/core/src/types/native.ts`
- Create: `packages/core/src/types/index.ts`

- [ ] **Step 1: Create constants (migrated from src/core/Constants.js)**

```typescript
// packages/core/src/types/constants.ts

/** Pixel color indices used throughout the engine */
export const PIXEL_COLORS = {
  TRANSPARENT: 0x00,
  INK_BLEED: 0x09,
  PAPER_NOISE_1: 0x09,
  PAPER_NOISE_2: 0x08,
  RAIN_SNOW: 0x0f,
  DEFAULT_PEN: 0x01,
} as const;

/** Weather effect types */
export const WEATHER_TYPE = {
  NONE: 0,
  RAIN: 1,
  SNOW: 2,
} as const;

export type WeatherType = (typeof WEATHER_TYPE)[keyof typeof WEATHER_TYPE];

/** Default canvas dimensions */
export const DEFAULT_DIMENSIONS = {
  WIDTH: 32,
  HEIGHT: 32,
} as const;

/** Generator categories */
export const GENERATOR_CATEGORY = {
  BUILDING: 'BUILDING',
  TERRAIN: 'TERRAIN',
  NATURE: 'NATURE',
  WEAPON: 'WEAPON',
  CHARACTER: 'CHARACTER',
  CREATURE: 'CREATURE',
  ARMOR: 'ARMOR',
  ITEM: 'ITEM',
  VFX: 'VFX',
  UI: 'UI',
  EQUIPMENT: 'EQUIPMENT',
  PROPS: 'PROPS',
} as const;

export type GeneratorCategory = (typeof GENERATOR_CATEGORY)[keyof typeof GENERATOR_CATEGORY];
```

- [ ] **Step 2: Create RNG interface**

```typescript
// packages/core/src/types/rng.ts

/** Deterministic random number generator interface */
export interface IRNG {
  /** Current seed value */
  seed: number;
  /** Returns a float in [0, 1) */
  next(): number;
  /** Returns an integer in [min, max] (inclusive) */
  range(min: number, max: number): number;
  /** Picks a random element from the array */
  pick<T>(arr: readonly T[]): T;
}
```

- [ ] **Step 3: Create Layer interface**

```typescript
// packages/core/src/types/layer.ts

/** Core pixel layer interface — all rendering goes through this */
export interface ILayer {
  readonly width: number;
  readonly height: number;
  readonly buffer: Uint8Array;

  setPixel(x: number, y: number, colorIndex: number): void;
  getPixel(x: number, y: number): number;
  merge(other: ILayer, offsetX?: number, offsetY?: number): this;
  applyMask(maskLayer: ILayer): this;
  clone(): ILayer;
  fill(colorIndex: number): this;

  // Drawing primitives
  drawRect(x: number, y: number, w: number, h: number, colorIndex: number): this;
  drawLine(x0: number, y0: number, x1: number, y1: number, colorIndex: number): this;
  drawCircle(cx: number, cy: number, radius: number, colorIndex: number, filled: boolean): this;
}
```

- [ ] **Step 4: Create Palette interface**

```typescript
// packages/core/src/types/palette.ts

/** RGB color representation */
export interface RGB {
  r: number;
  g: number;
  b: number;
}

/** Palette interface for color management */
export interface IPalette {
  /** Get all 256 palette colors. Index 0 is null (transparent). */
  getColors(): ReadonlyArray<string | null>;
  /** Get RGB for a given palette index */
  toRgb(index: number): RGB;
  /** Find closest palette index for an RGB color */
  findNearest(r: number, g: number, b: number): number;
}
```

- [ ] **Step 5: Create RenderContext interface**

```typescript
// packages/core/src/types/renderer.ts
import type { ILayer } from './layer.js';

/** Pixel image data (browser-agnostic) */
export interface PixelImageData {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8ClampedArray;
}

/** Render context — replaces direct Canvas 2D and Layer buffer mixing */
export interface IRenderContext {
  readonly width: number;
  readonly height: number;

  /** Create a new blank layer */
  createLayer(): ILayer;

  /** Composite a layer onto the output */
  commitLayer(layer: ILayer, offset?: { x: number; y: number }): void;

  /** Get the final composited image data */
  toImageData(): PixelImageData;

  /** Clear all rendered content */
  clear(): void;
}
```

- [ ] **Step 6: Create Mask types**

```typescript
// packages/core/src/types/mask.ts

/** Structure of a mask file after binary decoding */
export interface MaskFile {
  meta: {
    category: string;
    variant: string;
    width: number;
    height: number;
  };
  pixels: Uint8Array;
}

/** Mask query for searching by category/type */
export interface MaskQuery {
  category?: string;
  type?: string;
  region?: string;
}

/** Mask index entry (lightweight, loaded at startup) */
export interface MaskIndexEntry {
  variants: string[];
  count: number;
  totalSize: number;
}

/** Full mask index */
export type MaskIndex = Record<string, MaskIndexEntry>;
```

- [ ] **Step 7: Create Generator interface**

```typescript
// packages/core/src/types/generator.ts
import type { GeneratorCategory } from './constants.js';
import type { IRenderContext } from './renderer.js';
import type { IRNG } from './rng.js';

/** Generator metadata for UI display and registry */
export interface GeneratorMeta {
  readonly id: string;
  readonly name: string;
  readonly category: GeneratorCategory;
  readonly icon: string;
}

/** Parameter definition for generator UI */
export interface ParamDef {
  type: 'number' | 'select' | 'boolean' | 'range';
  value: number | string | boolean;
  label: string;
  options?: ReadonlyArray<{ value: string; label: string }>;
  min?: number;
  max?: number;
  step?: number;
}

/** Parameter schema — maps param names to their definitions */
export type ParamSchema = Record<string, ParamDef>;

/** Resolved parameter values (extracted from ParamDef.value) */
export type ParamValues = Record<string, unknown>;

/** The unified generator contract — all generators implement this */
export interface IGenerator {
  readonly meta: GeneratorMeta;
  getSchema(): ParamSchema;
  generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void>;
}
```

- [ ] **Step 8: Create NativeCore interface**

```typescript
// packages/core/src/types/native.ts

/** Interface for Rust native acceleration (WASM or NAPI) */
export interface INativeCore {
  // Layer operations
  mergeLayers(
    base: Uint8Array, bw: number, bh: number,
    top: Uint8Array, tw: number, th: number,
    ox: number, oy: number,
  ): Uint8Array;

  // Drawing primitives
  drawLine(
    buf: Uint8Array, w: number, h: number,
    x0: number, y0: number, x1: number, y1: number, val: number,
  ): Uint8Array;
  drawCircle(
    buf: Uint8Array, w: number, h: number,
    cx: number, cy: number, r: number, val: number, filled: boolean,
  ): Uint8Array;
  drawRect(
    buf: Uint8Array, w: number, h: number,
    x: number, y: number, rw: number, rh: number, val: number,
  ): Uint8Array;

  // Effects
  applyBleedIndices(
    buf: Uint8Array, w: number, h: number,
    prob: number, colorIdx: number, seed: number,
  ): Uint8Array;
  applyWeatherIndices?(
    buf: Uint8Array, w: number, h: number,
    weatherType: number, intensity: number, seed: number, color: number,
  ): Uint8Array;
  applyPaperTextureNative?(
    buf: Uint8Array, intensity: number, seed: number, n1: number, n2: number,
  ): Uint8Array;
  applyJitterIndices?(
    buf: Uint8Array, w: number, h: number,
    prob: number, seed: number,
  ): Uint8Array;

  // Codec
  encodeHex?(buf: Uint8Array): string;
  decodeHex?(hex: string): Uint8Array;

  // Palette
  getClosestPaletteIndex?(r: number, g: number, b: number, palette: string[]): number;

  // Asset generation
  generateBuildingAsset?(...args: unknown[]): Uint8Array;
  generateNatureAsset?(...args: unknown[]): Uint8Array;
  generateTerrainTile?(...args: unknown[]): Uint8Array;
}
```

- [ ] **Step 9: Create types barrel export**

```typescript
// packages/core/src/types/index.ts
export * from './constants.js';
export type { IRNG } from './rng.js';
export type { ILayer } from './layer.js';
export type { RGB, IPalette } from './palette.js';
export type { PixelImageData, IRenderContext } from './renderer.js';
export type { MaskFile, MaskQuery, MaskIndexEntry, MaskIndex } from './mask.js';
export type {
  GeneratorMeta, ParamDef, ParamSchema, ParamValues, IGenerator,
} from './generator.js';
export type { INativeCore } from './native.js';
```

- [ ] **Step 10: Verify build**

Run: `cd packages/core && pnpm build`
Expected: All .d.ts files generated in dist/types/

- [ ] **Step 11: Commit**

```bash
git add packages/core/src/types/
git commit -m "feat(core): define all shared TypeScript interfaces and constants"
```

---

## Task 4: RNG Implementation (TDD)

**Files:**
- Create: `packages/core/src/engine/RNG.ts`
- Create: `packages/core/src/engine/RNG.test.ts`

Migrating from: `src/utils/RNG.js` (32 lines)

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/engine/RNG.test.ts
import { describe, it, expect } from 'vitest';
import { RNG } from './RNG.js';

describe('RNG', () => {
  it('produces deterministic sequence for same seed', () => {
    const a = new RNG(42);
    const b = new RNG(42);
    const seqA = Array.from({ length: 10 }, () => a.next());
    const seqB = Array.from({ length: 10 }, () => b.next());
    expect(seqA).toEqual(seqB);
  });

  it('next() returns values in [0, 1)', () => {
    const rng = new RNG(1);
    for (let i = 0; i < 100; i++) {
      const v = rng.next();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('range() returns integers in [min, max] inclusive', () => {
    const rng = new RNG(99);
    const results = new Set<number>();
    for (let i = 0; i < 200; i++) {
      const v = rng.range(3, 7);
      expect(v).toBeGreaterThanOrEqual(3);
      expect(v).toBeLessThanOrEqual(7);
      expect(Number.isInteger(v)).toBe(true);
      results.add(v);
    }
    // With 200 samples in a 5-value range, all values should appear
    expect(results.size).toBe(5);
  });

  it('pick() returns elements from the array', () => {
    const rng = new RNG(7);
    const arr = ['a', 'b', 'c'] as const;
    for (let i = 0; i < 50; i++) {
      expect(arr).toContain(rng.pick(arr));
    }
  });

  it('different seeds produce different sequences', () => {
    const a = new RNG(1);
    const b = new RNG(2);
    const seqA = Array.from({ length: 5 }, () => a.next());
    const seqB = Array.from({ length: 5 }, () => b.next());
    expect(seqA).not.toEqual(seqB);
  });

  it('defaults seed to 123456 when given 0', () => {
    const rng = new RNG(0);
    expect(rng.seed).toBe(123456);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/engine/RNG.test.ts`
Expected: FAIL — cannot find module `./RNG.js`

- [ ] **Step 3: Implement RNG**

```typescript
// packages/core/src/engine/RNG.ts
import type { IRNG } from '../types/rng.js';

/**
 * Seed-based deterministic random number generator (LCG).
 * Same seed always produces the same sequence.
 */
export class RNG implements IRNG {
  seed: number;

  constructor(seed: number) {
    this.seed = seed || 123456;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  range(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd packages/core && pnpm vitest run src/engine/RNG.test.ts`
Expected: All 6 tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/engine/RNG.ts packages/core/src/engine/RNG.test.ts
git commit -m "feat(core): implement deterministic RNG with IRNG interface"
```

---

## Task 5: HexCodec Migration (TDD)

**Files:**
- Create: `packages/core/src/engine/HexCodec.ts`
- Create: `packages/core/src/engine/HexCodec.test.ts`

Migrating from: `src/core/HexCodec.js` (157 lines). Removes native core dependency — delegates to NativeCore singleton (Task 8).

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/engine/HexCodec.test.ts
import { describe, it, expect } from 'vitest';
import { HexCodec } from './HexCodec.js';

const testPalette: (string | null)[] = [
  null,        // 0: transparent
  '#000000',   // 1: black
  '#ff0000',   // 2: red
  '#00ff00',   // 3: green
  '#0000ff',   // 4: blue
  '#ffffff',   // 5: white
  ...Array(250).fill('#808080'),
];

describe('HexCodec', () => {
  describe('hexToRgb', () => {
    it('converts #RRGGBB to RGB object', () => {
      expect(HexCodec.hexToRgb('#ff8040')).toEqual({ r: 255, g: 128, b: 64 });
    });

    it('handles string without #', () => {
      expect(HexCodec.hexToRgb('00ff00')).toEqual({ r: 0, g: 255, b: 0 });
    });

    it('returns black for invalid input', () => {
      expect(HexCodec.hexToRgb('xyz')).toEqual({ r: 0, g: 0, b: 0 });
    });
  });

  describe('indicesToImageData', () => {
    it('converts index buffer to RGBA pixel data', () => {
      const indices = new Uint8Array([0, 1, 2, 3]);
      const result = HexCodec.indicesToImageData(indices, 2, testPalette);
      // index 0 = transparent (alpha 0)
      expect(result.data[3]).toBe(0);
      // index 1 = black
      expect(result.data[4]).toBe(0);   // r
      expect(result.data[5]).toBe(0);   // g
      expect(result.data[6]).toBe(0);   // b
      expect(result.data[7]).toBe(255); // a
      // index 2 = red
      expect(result.data[8]).toBe(255);
      expect(result.data[9]).toBe(0);
      expect(result.data[10]).toBe(0);
    });

    it('returns correct dimensions', () => {
      const indices = new Uint8Array([1, 2, 3, 4, 5, 1]);
      const result = HexCodec.indicesToImageData(indices, 3, testPalette);
      expect(result.width).toBe(3);
      expect(result.height).toBe(2);
    });
  });

  describe('getClosestPaletteIndex', () => {
    it('returns exact match index', () => {
      const rgbCache = testPalette.map((c, i) => (i === 0 ? null : HexCodec.hexToRgb(c!)));
      expect(HexCodec.getClosestPaletteIndex(255, 0, 0, rgbCache)).toBe(2); // red
      expect(HexCodec.getClosestPaletteIndex(0, 255, 0, rgbCache)).toBe(3); // green
    });

    it('returns closest match for approximate color', () => {
      const rgbCache = testPalette.map((c, i) => (i === 0 ? null : HexCodec.hexToRgb(c!)));
      // Near-red should match red (index 2)
      expect(HexCodec.getClosestPaletteIndex(250, 5, 5, rgbCache)).toBe(2);
    });
  });

  describe('hexToImageData', () => {
    it('converts hex string to image data', () => {
      const hex = '00010203';
      const result = HexCodec.hexToImageData(hex, 2, testPalette);
      expect(result).not.toBeNull();
      expect(result!.width).toBe(2);
      expect(result!.height).toBe(2);
    });

    it('returns null for odd-length hex', () => {
      expect(HexCodec.hexToImageData('0FF', 1, testPalette)).toBeNull();
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/engine/HexCodec.test.ts`
Expected: FAIL — cannot find module

- [ ] **Step 3: Implement HexCodec**

```typescript
// packages/core/src/engine/HexCodec.ts
import type { RGB } from '../types/palette.js';
import type { PixelImageData } from '../types/renderer.js';

/**
 * HexCodec: encoding/decoding between hex index maps, palette colors, and pixel data.
 * Pure functions — no native core dependency (delegates to NativeCore externally).
 */
export class HexCodec {
  static hexToRgb(hex: string): RGB {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
      : { r: 0, g: 0, b: 0 };
  }

  static hexToImageData(
    hexMap: string,
    width: number,
    palette: ReadonlyArray<string | null>,
  ): PixelImageData | null {
    const cleanHex = (hexMap || '').replace(/[^0-9a-fA-F]/g, '');
    if (cleanHex.length % 2 !== 0) return null;
    const totalPixels = cleanHex.length / 2;
    const indices = new Uint8Array(totalPixels);
    for (let i = 0; i < totalPixels; i++) {
      indices[i] = parseInt(cleanHex.substring(i * 2, i * 2 + 2), 16);
    }
    return this.indicesToImageData(indices, width, palette);
  }

  static indicesToImageData(
    indices: Uint8Array,
    width: number,
    palette: ReadonlyArray<string | null>,
  ): PixelImageData {
    const totalPixels = indices.length;
    const height = Math.ceil(totalPixels / width);
    const data = new Uint8ClampedArray(width * height * 4);
    const rgbCache: (RGB | null)[] = new Array(256).fill(null);

    for (let i = 0; i < totalPixels; i++) {
      const idx = indices[i];
      const target = i * 4;

      if (idx === 0) {
        data[target + 3] = 0;
        continue;
      }

      let rgb = rgbCache[idx];
      if (!rgb) {
        const colorHex = palette[idx];
        if (!colorHex) {
          data[target + 3] = 0;
          continue;
        }
        rgb = this.hexToRgb(colorHex);
        rgbCache[idx] = rgb;
      }

      data[target] = rgb.r;
      data[target + 1] = rgb.g;
      data[target + 2] = rgb.b;
      data[target + 3] = 255;
    }

    return { width, height, data };
  }

  static getClosestPaletteIndex(
    r: number,
    g: number,
    b: number,
    paletteRgb: ReadonlyArray<RGB | null>,
  ): number {
    let minDistance = Infinity;
    let closestIdx = 1;

    for (let p = 1; p < paletteRgb.length; p++) {
      const c = paletteRgb[p];
      if (!c) continue;
      const dist = (r - c.r) ** 2 + (g - c.g) ** 2 + (b - c.b) ** 2;
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = p;
      }
    }
    return closestIdx;
  }

  static imageDataToHex(
    data: Uint8ClampedArray,
    palette: ReadonlyArray<string | null>,
  ): string {
    const paletteRgb = palette.map((c, i) => (i === 0 ? null : this.hexToRgb(c!)));
    let result = '';
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) {
        result += '00';
        continue;
      }
      const closestIdx = this.getClosestPaletteIndex(data[i], data[i + 1], data[i + 2], paletteRgb);
      result += closestIdx.toString(16).toUpperCase().padStart(2, '0');
    }
    return result;
  }
}
```

- [ ] **Step 4: Run tests**

Run: `cd packages/core && pnpm vitest run src/engine/HexCodec.test.ts`
Expected: All tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/engine/HexCodec.ts packages/core/src/engine/HexCodec.test.ts
git commit -m "feat(core): migrate HexCodec to TypeScript with pure functions"
```

---

## Task 6: Layer Implementation (TDD)

**Files:**
- Create: `packages/core/src/engine/Layer.ts`
- Create: `packages/core/src/engine/Layer.test.ts`

Migrating from: `src/core/Layer.js` (276 lines). Drawing primitives are JS-only fallbacks; native acceleration is injected externally via NativeCore.

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/engine/Layer.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from './Layer.js';

describe('Layer', () => {
  describe('constructor', () => {
    it('creates a buffer of width * height', () => {
      const layer = new Layer(8, 8);
      expect(layer.buffer.length).toBe(64);
      expect(layer.width).toBe(8);
      expect(layer.height).toBe(8);
    });

    it('initializes all pixels to 0 (transparent)', () => {
      const layer = new Layer(4, 4);
      expect(layer.buffer.every((v) => v === 0)).toBe(true);
    });
  });

  describe('setPixel / getPixel', () => {
    it('sets and gets a pixel value', () => {
      const layer = new Layer(8, 8);
      layer.setPixel(3, 4, 0x0a);
      expect(layer.getPixel(3, 4)).toBe(0x0a);
    });

    it('ignores out-of-bounds setPixel', () => {
      const layer = new Layer(8, 8);
      layer.setPixel(-1, 0, 5);
      layer.setPixel(8, 0, 5);
      layer.setPixel(0, -1, 5);
      layer.setPixel(0, 8, 5);
      expect(layer.buffer.every((v) => v === 0)).toBe(true);
    });

    it('returns 0 for out-of-bounds getPixel', () => {
      const layer = new Layer(8, 8);
      expect(layer.getPixel(-1, 0)).toBe(0);
      expect(layer.getPixel(8, 0)).toBe(0);
    });
  });

  describe('merge', () => {
    it('overlays non-transparent pixels', () => {
      const base = new Layer(4, 4);
      base.fill(1);
      const top = new Layer(4, 4);
      top.setPixel(2, 2, 5);
      base.merge(top);
      expect(base.getPixel(2, 2)).toBe(5);
      expect(base.getPixel(0, 0)).toBe(1);
    });

    it('merges with offset', () => {
      const base = new Layer(8, 8);
      const top = new Layer(2, 2);
      top.fill(3);
      base.merge(top, 3, 3);
      expect(base.getPixel(3, 3)).toBe(3);
      expect(base.getPixel(4, 4)).toBe(3);
      expect(base.getPixel(2, 2)).toBe(0);
      expect(base.getPixel(5, 5)).toBe(0);
    });

    it('clips merge at boundaries', () => {
      const base = new Layer(4, 4);
      const top = new Layer(4, 4);
      top.fill(7);
      base.merge(top, 2, 2);
      expect(base.getPixel(3, 3)).toBe(7);
      expect(base.getPixel(1, 1)).toBe(0);
    });
  });

  describe('fill', () => {
    it('fills entire buffer with given index', () => {
      const layer = new Layer(4, 4);
      layer.fill(0x0f);
      expect(layer.buffer.every((v) => v === 0x0f)).toBe(true);
    });
  });

  describe('clone', () => {
    it('produces an independent copy', () => {
      const layer = new Layer(4, 4);
      layer.setPixel(1, 1, 10);
      const cloned = layer.clone();
      expect(cloned.getPixel(1, 1)).toBe(10);
      cloned.setPixel(1, 1, 20);
      expect(layer.getPixel(1, 1)).toBe(10);
    });
  });

  describe('applyMask', () => {
    it('clears pixels where mask is transparent', () => {
      const layer = new Layer(4, 4);
      layer.fill(5);
      const mask = new Layer(4, 4);
      mask.setPixel(0, 0, 1);
      mask.setPixel(1, 1, 1);
      layer.applyMask(mask);
      expect(layer.getPixel(0, 0)).toBe(5);
      expect(layer.getPixel(1, 1)).toBe(5);
      expect(layer.getPixel(2, 2)).toBe(0);
    });
  });

  describe('drawRect', () => {
    it('fills a rectangular region', () => {
      const layer = new Layer(8, 8);
      layer.drawRect(2, 2, 3, 3, 4);
      expect(layer.getPixel(2, 2)).toBe(4);
      expect(layer.getPixel(4, 4)).toBe(4);
      expect(layer.getPixel(1, 1)).toBe(0);
      expect(layer.getPixel(5, 5)).toBe(0);
    });

    it('clips at boundaries', () => {
      const layer = new Layer(4, 4);
      layer.drawRect(-1, -1, 6, 6, 2);
      expect(layer.getPixel(0, 0)).toBe(2);
      expect(layer.getPixel(3, 3)).toBe(2);
    });
  });

  describe('drawLine', () => {
    it('draws a horizontal line', () => {
      const layer = new Layer(8, 8);
      layer.drawLine(1, 3, 6, 3, 5);
      for (let x = 1; x <= 6; x++) {
        expect(layer.getPixel(x, 3)).toBe(5);
      }
      expect(layer.getPixel(0, 3)).toBe(0);
    });

    it('draws a vertical line', () => {
      const layer = new Layer(8, 8);
      layer.drawLine(3, 1, 3, 6, 5);
      for (let y = 1; y <= 6; y++) {
        expect(layer.getPixel(3, y)).toBe(5);
      }
    });
  });

  describe('drawCircle', () => {
    it('draws a filled circle with non-zero pixels', () => {
      const layer = new Layer(16, 16);
      layer.drawCircle(8, 8, 3, 5, true);
      expect(layer.getPixel(8, 8)).toBe(5);
      const count = layer.buffer.filter((v) => v !== 0).length;
      expect(count).toBeGreaterThan(20);
    });

    it('draws an unfilled circle ring', () => {
      const layer = new Layer(16, 16);
      layer.drawCircle(8, 8, 4, 5, false);
      expect(layer.getPixel(8, 8)).toBe(0); // center is empty
      const count = layer.buffer.filter((v) => v !== 0).length;
      expect(count).toBeGreaterThan(10);
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/engine/Layer.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement Layer**

```typescript
// packages/core/src/engine/Layer.ts
import type { ILayer } from '../types/layer.js';
import { PIXEL_COLORS } from '../types/constants.js';

/**
 * Layer: core pixel buffer for the UniPixel-8 engine.
 * All pixel data is stored as palette color indices (0-255) in a Uint8Array.
 * Index 0 = transparent.
 */
export class Layer implements ILayer {
  readonly width: number;
  readonly height: number;
  readonly buffer: Uint8Array;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.buffer = new Uint8Array(width * height);
  }

  setPixel(x: number, y: number, colorIndex: number): void {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
    this.buffer[Math.floor(y) * this.width + Math.floor(x)] = colorIndex;
  }

  getPixel(x: number, y: number): number {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return PIXEL_COLORS.TRANSPARENT;
    return this.buffer[Math.floor(y) * this.width + Math.floor(x)];
  }

  merge(other: ILayer, offsetX = 0, offsetY = 0): this {
    for (let y = 0; y < other.height; y++) {
      for (let x = 0; x < other.width; x++) {
        const tx = offsetX + x;
        const ty = offsetY + y;
        if (tx < 0 || tx >= this.width || ty < 0 || ty >= this.height) continue;
        const topVal = other.buffer[y * other.width + x];
        if (topVal !== 0) {
          this.buffer[ty * this.width + tx] = topVal;
        }
      }
    }
    return this;
  }

  applyMask(maskLayer: ILayer): this {
    for (let i = 0; i < this.buffer.length; i++) {
      if (maskLayer.buffer[i] === 0) {
        this.buffer[i] = 0;
      }
    }
    return this;
  }

  clone(): Layer {
    const newLayer = new Layer(this.width, this.height);
    newLayer.buffer.set(this.buffer);
    return newLayer;
  }

  fill(colorIndex: number): this {
    this.buffer.fill(colorIndex);
    return this;
  }

  drawRect(x: number, y: number, w: number, h: number, colorIndex: number): this {
    const x0 = Math.max(0, Math.round(x));
    const y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(this.width, Math.round(x + w));
    const y1 = Math.min(this.height, Math.round(y + h));
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        this.buffer[py * this.width + px] = colorIndex;
      }
    }
    return this;
  }

  drawLine(x0: number, y0: number, x1: number, y1: number, colorIndex: number): this {
    // Bresenham's line algorithm
    let cx = Math.round(x0);
    let cy = Math.round(y0);
    const ex = Math.round(x1);
    const ey = Math.round(y1);
    const dx = Math.abs(ex - cx);
    const dy = Math.abs(ey - cy);
    const sx = cx < ex ? 1 : -1;
    const sy = cy < ey ? 1 : -1;
    let err = dx - dy;

    while (true) {
      this.setPixel(cx, cy, colorIndex);
      if (cx === ex && cy === ey) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; cx += sx; }
      if (e2 < dx) { err += dx; cy += sy; }
    }
    return this;
  }

  drawCircle(cx: number, cy: number, radius: number, colorIndex: number, filled: boolean): this {
    const r = Math.round(radius);
    for (let y = -r; y <= r; y++) {
      for (let x = -r; x <= r; x++) {
        const d = Math.sqrt(x * x + y * y);
        if (filled ? d <= r : Math.abs(d - r) < 0.8) {
          this.setPixel(cx + x, cy + y, colorIndex);
        }
      }
    }
    return this;
  }
}
```

- [ ] **Step 4: Run tests**

Run: `cd packages/core && pnpm vitest run src/engine/Layer.test.ts`
Expected: All tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/engine/Layer.ts packages/core/src/engine/Layer.test.ts
git commit -m "feat(core): implement Layer with ILayer interface and drawing primitives"
```

---

## Task 7: LayerEffects Migration

**Files:**
- Create: `packages/core/src/engine/LayerEffects.ts`
- Create: `packages/core/src/engine/LayerEffects.test.ts`

Migrating from: `src/core/LayerEffects.js` (187 lines). All native core `require()` calls replaced with `getNativeCore()` singleton (Task 8).

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/engine/LayerEffects.test.ts
import { describe, it, expect } from 'vitest';
import { Layer } from './Layer.js';
import { LayerEffects } from './LayerEffects.js';
import { RNG } from './RNG.js';
import { PIXEL_COLORS, WEATHER_TYPE } from '../types/constants.js';

describe('LayerEffects', () => {
  describe('applyBleed', () => {
    it('adds bleed pixels around non-transparent pixels', () => {
      const layer = new Layer(8, 8);
      layer.setPixel(4, 4, 1);
      LayerEffects.applyBleed(layer, 1.0, PIXEL_COLORS.INK_BLEED);
      // At probability 1.0 all neighbors should get bleed
      const neighbors = [
        layer.getPixel(3, 4), layer.getPixel(5, 4),
        layer.getPixel(4, 3), layer.getPixel(4, 5),
      ];
      expect(neighbors.some((v) => v === PIXEL_COLORS.INK_BLEED)).toBe(true);
    });

    it('does not modify transparent-only layers', () => {
      const layer = new Layer(4, 4);
      const before = new Uint8Array(layer.buffer);
      LayerEffects.applyBleed(layer, 1.0, PIXEL_COLORS.INK_BLEED);
      expect(layer.buffer).toEqual(before);
    });
  });

  describe('drawSumiLine', () => {
    it('draws pixels along the line path', () => {
      const layer = new Layer(16, 16);
      LayerEffects.drawSumiLine(layer, 0, 0, 15, 0, 1, 0);
      let count = 0;
      for (let x = 0; x < 16; x++) {
        if (layer.getPixel(x, 0) !== 0) count++;
      }
      expect(count).toBe(16);
    });
  });

  describe('drawCircle', () => {
    it('draws a filled circle', () => {
      const layer = new Layer(16, 16);
      LayerEffects.drawCircle(layer, 8, 8, 3, 5, true);
      expect(layer.getPixel(8, 8)).toBe(5);
    });
  });

  describe('applyWeather', () => {
    it('adds rain particles', () => {
      const layer = new Layer(32, 32);
      layer.fill(1);
      const rng = new RNG(42);
      LayerEffects.applyWeather(layer, WEATHER_TYPE.RAIN, 500, rng);
      // Some pixels should have changed to RAIN_SNOW color
      const rainPixels = layer.buffer.filter((v) => v === PIXEL_COLORS.RAIN_SNOW).length;
      expect(rainPixels).toBeGreaterThan(0);
    });

    it('does nothing for NONE type', () => {
      const layer = new Layer(8, 8);
      layer.fill(1);
      const before = new Uint8Array(layer.buffer);
      const rng = new RNG(1);
      LayerEffects.applyWeather(layer, WEATHER_TYPE.NONE, 500, rng);
      expect(layer.buffer).toEqual(before);
    });
  });

  describe('applyPaperTexture', () => {
    it('modifies some pixels at given intensity', () => {
      const layer = new Layer(16, 16);
      layer.fill(5);
      LayerEffects.applyPaperTexture(layer, 1.0);
      // With intensity 1.0, many pixels should be changed
      const modified = layer.buffer.filter((v) => v !== 5 && v !== 0).length;
      expect(modified).toBeGreaterThan(0);
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/engine/LayerEffects.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement LayerEffects**

```typescript
// packages/core/src/engine/LayerEffects.ts
import type { ILayer } from '../types/layer.js';
import type { IRNG } from '../types/rng.js';
import { PIXEL_COLORS, WEATHER_TYPE, type WeatherType } from '../types/constants.js';

/**
 * LayerEffects: visual effects applied to layers.
 * Split from Layer to keep Layer focused on core buffer operations.
 * All methods are static, operating on ILayer instances.
 */
export class LayerEffects {
  static applyBleed(layer: ILayer, probability = 0.3, bleedColor = PIXEL_COLORS.INK_BLEED): ILayer {
    const newBuffer = new Uint8Array(layer.buffer);

    for (let y = 1; y < layer.height - 1; y++) {
      for (let x = 1; x < layer.width - 1; x++) {
        const idx = y * layer.width + x;
        if (layer.buffer[idx] !== 0 && Math.random() < probability) {
          const neighbors = [idx - 1, idx + 1, idx - layer.width, idx + layer.width];
          for (const n of neighbors) {
            if (newBuffer[n] === 0) newBuffer[n] = bleedColor;
          }
        }
      }
    }
    layer.buffer.set(newBuffer);
    return layer;
  }

  static applyWeather(layer: ILayer, type: WeatherType, intensity: number, rng: IRNG): ILayer {
    if (type === WEATHER_TYPE.NONE || intensity === 0) return layer;

    const count = Math.floor((layer.width * layer.height) * (intensity / 1000));
    if (type === WEATHER_TYPE.RAIN) {
      for (let i = 0; i < count; i++) {
        const x = rng.range(0, layer.width - 1);
        const y = rng.range(0, layer.height - 1);
        this.drawSumiLine(layer, x, y, x - 1, y + 2, PIXEL_COLORS.RAIN_SNOW, 0);
      }
    } else if (type === WEATHER_TYPE.SNOW) {
      for (let i = 0; i < count * 2; i++) {
        layer.setPixel(rng.range(0, layer.width - 1), rng.range(0, layer.height - 1), PIXEL_COLORS.RAIN_SNOW);
      }
    }
    return layer;
  }

  static drawSumiLine(
    layer: ILayer, x0: number, y0: number, x1: number, y1: number,
    colorIndex: number, dryFactor = 0.2,
  ): ILayer {
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let cx = x0;
    let cy = y0;
    let step = 0;

    while (true) {
      if (Math.random() > (step / 50) * dryFactor) {
        layer.setPixel(cx, cy, colorIndex);
      }
      if (cx === x1 && cy === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; cx += sx; }
      if (e2 < dx) { err += dx; cy += sy; }
      step++;
    }
    return layer;
  }

  static drawCircle(
    layer: ILayer, cx: number, cy: number, radius: number,
    colorIndex: number, filled = false,
  ): ILayer {
    for (let y = -radius; y <= radius; y++) {
      for (let x = -radius; x <= radius; x++) {
        const d = Math.sqrt(x * x + y * y);
        if (filled ? d <= radius : Math.abs(d - radius) < 0.8) {
          layer.setPixel(cx + x, cy + y, colorIndex);
        }
      }
    }
    return layer;
  }

  static applyPaperTexture(layer: ILayer, intensity = 0.1): ILayer {
    for (let i = 0; i < layer.buffer.length; i++) {
      if (layer.buffer[i] !== 0 && Math.random() < intensity) {
        layer.buffer[i] = Math.random() > 0.5 ? PIXEL_COLORS.PAPER_NOISE_1 : PIXEL_COLORS.PAPER_NOISE_2;
      }
    }
    return layer;
  }

  static applyJitter(layer: ILayer, probability = 0.1): ILayer {
    for (let i = 0; i < layer.buffer.length; i++) {
      if (layer.buffer[i] !== 0 && Math.random() < probability) {
        const offsetX = Math.floor(Math.random() * 3) - 1;
        const offsetY = Math.floor(Math.random() * 3) - 1;
        const targetIdx = i + offsetY * layer.width + offsetX;
        if (targetIdx >= 0 && targetIdx < layer.buffer.length) {
          layer.buffer[targetIdx] = layer.buffer[i];
        }
      }
    }
    return layer;
  }
}
```

- [ ] **Step 4: Run tests**

Run: `cd packages/core && pnpm vitest run src/engine/LayerEffects.test.ts`
Expected: All tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/engine/LayerEffects.ts packages/core/src/engine/LayerEffects.test.ts
git commit -m "feat(core): migrate LayerEffects to TypeScript"
```

---

## Task 8: NativeCore Singleton

**Files:**
- Create: `packages/core/src/engine/NativeCore.ts`
- Create: `packages/core/src/engine/NativeCore.test.ts`

New module. Replaces 8+ duplicate `let nativeCore = null; try { require(...) } catch` patterns.

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/engine/NativeCore.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { getNativeCore, resetNativeCore, setNativeCore } from './NativeCore.js';

describe('NativeCore', () => {
  beforeEach(() => {
    resetNativeCore();
  });

  it('returns null when no native module is available', () => {
    expect(getNativeCore()).toBeNull();
  });

  it('caches the result after first call', () => {
    const first = getNativeCore();
    const second = getNativeCore();
    expect(first).toBe(second);
  });

  it('allows manual injection via setNativeCore', () => {
    const mock = { mergeLayers: () => new Uint8Array(0) };
    setNativeCore(mock as any);
    expect(getNativeCore()).toBe(mock);
  });

  it('reset clears the cached instance', () => {
    const mock = { mergeLayers: () => new Uint8Array(0) };
    setNativeCore(mock as any);
    resetNativeCore();
    expect(getNativeCore()).toBeNull();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/engine/NativeCore.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement NativeCore**

```typescript
// packages/core/src/engine/NativeCore.ts
import type { INativeCore } from '../types/native.js';

let instance: INativeCore | null = null;
let loaded = false;

/**
 * Get the native acceleration module (WASM or NAPI).
 * Returns null if no native module is available — JS fallback should be used.
 * Result is cached after first call.
 */
export function getNativeCore(): INativeCore | null {
  if (loaded) return instance;
  loaded = true;

  try {
    if (typeof window !== 'undefined') {
      // Browser: WASM module set via initWasmCore() or setNativeCore()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      instance = (globalThis as any).__unipixelWasm ?? null;
    } else {
      // Node.js: try to load NAPI module
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      instance = require('@unipixel/rust-core');
    }
  } catch {
    instance = null;
  }

  return instance;
}

/**
 * Initialize WASM native core for browser environments.
 * Call this once at app startup, before any generators run.
 */
export async function initWasmCore(): Promise<INativeCore | null> {
  if (typeof window === 'undefined') return getNativeCore();

  try {
    const wasm = await import('@unipixel/rust-core/wasm');
    instance = wasm as unknown as INativeCore;
    loaded = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (globalThis as any).__unipixelWasm = instance;
    return instance;
  } catch {
    loaded = true;
    return null;
  }
}

/**
 * Manually inject a native core instance (for testing or custom builds).
 */
export function setNativeCore(core: INativeCore | null): void {
  instance = core;
  loaded = true;
}

/**
 * Reset the singleton (for testing only).
 */
export function resetNativeCore(): void {
  instance = null;
  loaded = false;
}
```

- [ ] **Step 4: Run tests**

Run: `cd packages/core && pnpm vitest run src/engine/NativeCore.test.ts`
Expected: All tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/engine/NativeCore.ts packages/core/src/engine/NativeCore.test.ts
git commit -m "feat(core): add NativeCore singleton replacing 8+ duplicate loading patterns"
```

---

## Task 9: PaletteManager + EasternPalette Migration (TDD)

**Files:**
- Create: `packages/core/src/palette/PaletteManager.ts`
- Create: `packages/core/src/palette/EasternPalette.ts`
- Create: `packages/core/src/palette/PaletteManager.test.ts`

Migrating from: `src/core/PaletteManager.js` (111 lines) + `src/core/EasternPalette.js`

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/palette/PaletteManager.test.ts
import { describe, it, expect } from 'vitest';
import { PaletteManager } from './PaletteManager.js';

describe('PaletteManager', () => {
  it('starts with a default 256-color palette', () => {
    const pm = new PaletteManager();
    const colors = pm.getColors();
    expect(colors.length).toBe(256);
    expect(colors[0]).toBeNull(); // transparent
    expect(colors[1]).toBe('#000000'); // black
  });

  it('registers and switches presets', () => {
    const pm = new PaletteManager();
    const custom = new Array<string | null>(256).fill('#ff0000');
    custom[0] = null;
    pm.registerPreset('test', custom);
    pm.setPalette('test');
    expect(pm.getColors()[1]).toBe('#ff0000');
  });

  it('lists registered preset names', () => {
    const pm = new PaletteManager();
    pm.registerPreset('A', []);
    pm.registerPreset('B', []);
    expect(pm.getPresets()).toContain('A');
    expect(pm.getPresets()).toContain('B');
  });

  it('notifies subscribers on palette change', () => {
    const pm = new PaletteManager();
    let called = false;
    pm.subscribe(() => { called = true; });
    const custom = new Array<string | null>(256).fill('#00ff00');
    custom[0] = null;
    pm.registerPreset('test', custom);
    pm.setPalette('test');
    expect(called).toBe(true);
  });

  it('toRgb converts palette index to RGB', () => {
    const pm = new PaletteManager();
    const rgb = pm.toRgb(1); // black
    expect(rgb).toEqual({ r: 0, g: 0, b: 0 });
  });

  it('findNearest returns closest palette index', () => {
    const pm = new PaletteManager();
    // Pure black should match index 1
    expect(pm.findNearest(0, 0, 0)).toBe(1);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/palette/PaletteManager.test.ts`
Expected: FAIL

- [ ] **Step 3: Migrate EasternPalette**

```typescript
// packages/core/src/palette/EasternPalette.ts

/**
 * Eastern Premium Palette (256 Colors)
 * Based on Pan-Asian aesthetics: jade, cinnabar, brass, indigo, ink, white paper.
 * This is a data-only module — copy the full palette array from src/core/EasternPalette.js.
 */
export function createEasternPalette(): (string | null)[] {
  const p = new Array<string | null>(256).fill('#000000');
  p[0] = null;

  // 1-15: base colors
  const base = [
    '#000000', '#7f0909', '#0e500e', '#7f7f0e', '#0e0e7f', '#7f0e7f', '#0e7f7f', '#c0c0c0',
    '#808080', '#ff1a1a', '#1aff1a', '#ffff1a', '#1a1aff', '#ff1aff', '#1affff',
  ];
  for (let i = 0; i < base.length; i++) {
    p[i + 1] = base[i];
  }

  // 16-231: 6x6x6 RGB cube
  let colorIdx = 16;
  const steps = [0, 95, 135, 175, 215, 255];
  for (const r of steps) {
    for (const g of steps) {
      for (const b of steps) {
        p[colorIdx++] = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
      }
    }
  }

  // 232-255: grayscale
  for (let i = 0; i < 24; i++) {
    const val = (8 + i * 10).toString(16).padStart(2, '0');
    p[232 + i] = `#${val}${val}${val}`;
  }

  return p;
}
```

- [ ] **Step 4: Implement PaletteManager**

```typescript
// packages/core/src/palette/PaletteManager.ts
import type { IPalette, RGB } from '../types/palette.js';
import { HexCodec } from '../engine/HexCodec.js';
import { createEasternPalette } from './EasternPalette.js';

type PaletteChangeListener = (colors: ReadonlyArray<string | null>) => void;

export class PaletteManager implements IPalette {
  private presets = new Map<string, (string | null)[]>();
  private currentColors: (string | null)[];
  private listeners: PaletteChangeListener[] = [];
  private rgbCache = new Map<number, RGB>();

  constructor() {
    this.currentColors = createEasternPalette();
  }

  getColors(): ReadonlyArray<string | null> {
    return this.currentColors;
  }

  registerPreset(name: string, palette: (string | null)[]): void {
    this.presets.set(name, palette);
  }

  getPresets(): string[] {
    return [...this.presets.keys()];
  }

  setPalette(name: string): void {
    const preset = this.presets.get(name);
    if (preset) {
      this.currentColors = preset;
      this.rgbCache.clear();
      this.notify();
    }
  }

  toRgb(index: number): RGB {
    const cached = this.rgbCache.get(index);
    if (cached) return cached;
    const hex = this.currentColors[index];
    const rgb = hex ? HexCodec.hexToRgb(hex) : { r: 0, g: 0, b: 0 };
    this.rgbCache.set(index, rgb);
    return rgb;
  }

  findNearest(r: number, g: number, b: number): number {
    let minDist = Infinity;
    let index = 1;
    for (let i = 1; i < this.currentColors.length; i++) {
      const hex = this.currentColors[i];
      if (!hex) continue;
      const c = this.toRgb(i);
      const dist = (c.r - r) ** 2 + (c.g - g) ** 2 + (c.b - b) ** 2;
      if (dist < minDist) { minDist = dist; index = i; }
    }
    return index;
  }

  subscribe(callback: PaletteChangeListener): void {
    this.listeners.push(callback);
  }

  private notify(): void {
    for (const fn of this.listeners) {
      fn(this.currentColors);
    }
  }
}
```

- [ ] **Step 5: Run tests**

Run: `cd packages/core && pnpm vitest run src/palette/PaletteManager.test.ts`
Expected: All tests PASS

- [ ] **Step 6: Commit**

```bash
git add packages/core/src/palette/
git commit -m "feat(core): migrate PaletteManager and EasternPalette to TypeScript"
```

---

## Task 10: BinaryCodec (TDD)

**Files:**
- Create: `packages/core/src/data/BinaryCodec.ts`
- Create: `packages/core/src/data/BinaryCodec.test.ts`

New module. MessagePack encode/decode for mask data.

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/data/BinaryCodec.test.ts
import { describe, it, expect } from 'vitest';
import { BinaryCodec } from './BinaryCodec.js';
import type { MaskFile } from '../types/mask.js';

describe('BinaryCodec', () => {
  const testMask: MaskFile = {
    meta: { category: 'terrain', variant: 'grass_01', width: 4, height: 4 },
    pixels: new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
  };

  it('encodes and decodes a MaskFile roundtrip', () => {
    const encoded = BinaryCodec.encode(testMask);
    expect(encoded).toBeInstanceOf(Uint8Array);
    expect(encoded.length).toBeGreaterThan(0);

    const decoded = BinaryCodec.decode(encoded);
    expect(decoded.meta).toEqual(testMask.meta);
    expect(new Uint8Array(decoded.pixels)).toEqual(testMask.pixels);
  });

  it('encoded size is smaller than JSON', () => {
    const jsonSize = new TextEncoder().encode(JSON.stringify({
      meta: testMask.meta,
      pixels: Array.from(testMask.pixels),
    })).length;
    const msgpackSize = BinaryCodec.encode(testMask).length;
    expect(msgpackSize).toBeLessThan(jsonSize);
  });

  it('handles empty pixels array', () => {
    const empty: MaskFile = {
      meta: { category: 'test', variant: 'empty', width: 0, height: 0 },
      pixels: new Uint8Array(0),
    };
    const decoded = BinaryCodec.decode(BinaryCodec.encode(empty));
    expect(decoded.meta).toEqual(empty.meta);
    expect(decoded.pixels.length).toBe(0);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/data/BinaryCodec.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement BinaryCodec**

```typescript
// packages/core/src/data/BinaryCodec.ts
import { encode, decode } from '@msgpack/msgpack';
import type { MaskFile } from '../types/mask.js';

interface EncodedMaskFile {
  meta: MaskFile['meta'];
  pixels: Uint8Array;
}

/**
 * BinaryCodec: MessagePack encoding/decoding for mask data.
 * ~40-60% smaller than JSON, much faster to parse.
 */
export class BinaryCodec {
  static encode(mask: MaskFile): Uint8Array {
    const payload: EncodedMaskFile = {
      meta: mask.meta,
      pixels: mask.pixels,
    };
    return encode(payload);
  }

  static decode(buf: Uint8Array): MaskFile {
    const payload = decode(buf) as EncodedMaskFile;
    return {
      meta: payload.meta,
      pixels: new Uint8Array(payload.pixels),
    };
  }
}
```

- [ ] **Step 4: Run tests**

Run: `cd packages/core && pnpm vitest run src/data/BinaryCodec.test.ts`
Expected: All tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/data/
git commit -m "feat(core): implement BinaryCodec with MessagePack for mask data"
```

---

## Task 11: MaskLoader (TDD)

**Files:**
- Create: `packages/core/src/mask/MaskLoader.ts`
- Create: `packages/core/src/mask/MaskLoader.test.ts`

New module replacing `src/core/MaskManager.js`. Lazy loading + LRU cache.

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/mask/MaskLoader.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MaskLoader } from './MaskLoader.js';
import { BinaryCodec } from '../data/BinaryCodec.js';
import type { MaskFile, MaskIndex } from '../types/mask.js';

const testMask: MaskFile = {
  meta: { category: 'terrain', variant: 'grass_01', width: 4, height: 4 },
  pixels: new Uint8Array(16).fill(1),
};

const testIndex: MaskIndex = {
  terrain: { variants: ['grass_01', 'dirt_01'], count: 2, totalSize: 1000 },
  building: { variants: ['house_01'], count: 1, totalSize: 500 },
};

function createMockFetcher() {
  const encoded = BinaryCodec.encode(testMask);
  return {
    fetchIndex: vi.fn().mockResolvedValue(testIndex),
    fetchMask: vi.fn().mockResolvedValue(encoded),
  };
}

describe('MaskLoader', () => {
  let loader: MaskLoader;
  let fetcher: ReturnType<typeof createMockFetcher>;

  beforeEach(async () => {
    fetcher = createMockFetcher();
    loader = new MaskLoader({ fetcher, maxCacheMB: 1 });
    await loader.init();
  });

  it('loads index on init', () => {
    expect(fetcher.fetchIndex).toHaveBeenCalledOnce();
  });

  it('returns categories from index', () => {
    expect(loader.getCategories()).toEqual(['terrain', 'building']);
  });

  it('returns variants for a category', () => {
    expect(loader.getVariants('terrain')).toEqual(['grass_01', 'dirt_01']);
  });

  it('loads a mask on demand', async () => {
    const mask = await loader.getMask('terrain', 'grass_01');
    expect(mask.meta.category).toBe('terrain');
    expect(mask.pixels.length).toBe(16);
    expect(fetcher.fetchMask).toHaveBeenCalledWith('terrain', 'grass_01');
  });

  it('caches loaded masks', async () => {
    await loader.getMask('terrain', 'grass_01');
    await loader.getMask('terrain', 'grass_01');
    expect(fetcher.fetchMask).toHaveBeenCalledTimes(1);
  });

  it('preloads an entire category', async () => {
    await loader.preloadCategory('terrain');
    expect(fetcher.fetchMask).toHaveBeenCalledTimes(2);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/mask/MaskLoader.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement MaskLoader**

```typescript
// packages/core/src/mask/MaskLoader.ts
import { BinaryCodec } from '../data/BinaryCodec.js';
import type { MaskFile, MaskIndex } from '../types/mask.js';

export interface MaskFetcher {
  fetchIndex(): Promise<MaskIndex>;
  fetchMask(category: string, variant: string): Promise<Uint8Array>;
}

export interface MaskLoaderConfig {
  fetcher: MaskFetcher;
  maxCacheMB?: number;
}

export class MaskLoader {
  private cache = new Map<string, MaskFile>();
  private index: MaskIndex = {};
  private fetcher: MaskFetcher;
  private maxCacheBytes: number;

  constructor(config: MaskLoaderConfig) {
    this.fetcher = config.fetcher;
    this.maxCacheBytes = (config.maxCacheMB ?? 50) * 1024 * 1024;
  }

  async init(): Promise<void> {
    this.index = await this.fetcher.fetchIndex();
  }

  getCategories(): string[] {
    return Object.keys(this.index);
  }

  getVariants(category: string): string[] {
    return this.index[category]?.variants ?? [];
  }

  async getMask(category: string, variant: string): Promise<MaskFile> {
    const key = `${category}/${variant}`;
    const cached = this.cache.get(key);
    if (cached) return cached;

    const buf = await this.fetcher.fetchMask(category, variant);
    const mask = BinaryCodec.decode(buf);
    this.cache.set(key, mask);
    this.evictIfNeeded();
    return mask;
  }

  async preloadCategory(category: string): Promise<void> {
    const variants = this.getVariants(category);
    await Promise.all(variants.map((v) => this.getMask(category, v)));
  }

  private evictIfNeeded(): void {
    while (this.estimateCacheSize() > this.maxCacheBytes && this.cache.size > 1) {
      const oldest = this.cache.keys().next().value;
      if (oldest) this.cache.delete(oldest);
    }
  }

  private estimateCacheSize(): number {
    let total = 0;
    for (const mask of this.cache.values()) {
      total += mask.pixels.byteLength + 200; // 200 bytes overhead estimate for meta
    }
    return total;
  }
}
```

- [ ] **Step 4: Run tests**

Run: `cd packages/core && pnpm vitest run src/mask/MaskLoader.test.ts`
Expected: All tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/mask/
git commit -m "feat(core): implement MaskLoader with lazy loading and LRU cache"
```

---

## Task 12: MockRenderContext (Test Utility)

**Files:**
- Create: `packages/core/src/testing/MockRenderContext.ts`
- Create: `packages/core/src/testing/MockRenderContext.test.ts`
- Create: `packages/core/src/testing/index.ts`

Shared test utility implementing `IRenderContext` without Canvas dependency. Used by all Generator tests.

- [ ] **Step 1: Write failing tests**

```typescript
// packages/core/src/testing/MockRenderContext.test.ts
import { describe, it, expect } from 'vitest';
import { MockRenderContext } from './MockRenderContext.js';

describe('MockRenderContext', () => {
  it('creates with given dimensions', () => {
    const ctx = new MockRenderContext(64, 64);
    expect(ctx.width).toBe(64);
    expect(ctx.height).toBe(64);
  });

  it('createLayer returns a layer with matching dimensions', () => {
    const ctx = new MockRenderContext(32, 32);
    const layer = ctx.createLayer();
    expect(layer.width).toBe(32);
    expect(layer.height).toBe(32);
  });

  it('commitLayer composites onto output', () => {
    const ctx = new MockRenderContext(8, 8);
    const layer = ctx.createLayer();
    layer.setPixel(4, 4, 5);
    ctx.commitLayer(layer);
    expect(ctx.getComposited().getPixel(4, 4)).toBe(5);
  });

  it('commitLayer supports offset', () => {
    const ctx = new MockRenderContext(16, 16);
    const layer = ctx.createLayer();
    layer.setPixel(0, 0, 3);
    ctx.commitLayer(layer, { x: 5, y: 5 });
    expect(ctx.getComposited().getPixel(5, 5)).toBe(3);
    expect(ctx.getComposited().getPixel(0, 0)).toBe(0);
  });

  it('clear resets all pixels', () => {
    const ctx = new MockRenderContext(8, 8);
    const layer = ctx.createLayer();
    layer.fill(1);
    ctx.commitLayer(layer);
    ctx.clear();
    expect(ctx.getNonTransparentPixelCount()).toBe(0);
  });

  it('getNonTransparentPixelCount counts correctly', () => {
    const ctx = new MockRenderContext(4, 4);
    const layer = ctx.createLayer();
    layer.setPixel(0, 0, 1);
    layer.setPixel(1, 1, 2);
    layer.setPixel(2, 2, 3);
    ctx.commitLayer(layer);
    expect(ctx.getNonTransparentPixelCount()).toBe(3);
  });

  it('toImageData returns correct RGBA data', () => {
    const ctx = new MockRenderContext(2, 2);
    const imgData = ctx.toImageData();
    expect(imgData.width).toBe(2);
    expect(imgData.height).toBe(2);
    expect(imgData.data.length).toBe(2 * 2 * 4);
  });

  it('toBuffer returns the raw composited buffer', () => {
    const ctx = new MockRenderContext(4, 4);
    const buf = ctx.toBuffer();
    expect(buf.length).toBe(16);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/core && pnpm vitest run src/testing/MockRenderContext.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement MockRenderContext**

```typescript
// packages/core/src/testing/MockRenderContext.ts
import type { IRenderContext, PixelImageData } from '../types/renderer.js';
import type { ILayer } from '../types/layer.js';
import { Layer } from '../engine/Layer.js';

/**
 * MockRenderContext: test-only implementation of IRenderContext.
 * No Canvas dependency — pure buffer operations.
 * Used by all Generator unit tests.
 */
export class MockRenderContext implements IRenderContext {
  readonly width: number;
  readonly height: number;
  private composited: Layer;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.composited = new Layer(width, height);
  }

  createLayer(): ILayer {
    return new Layer(this.width, this.height);
  }

  commitLayer(layer: ILayer, offset: { x: number; y: number } = { x: 0, y: 0 }): void {
    this.composited.merge(layer, offset.x, offset.y);
  }

  toImageData(): PixelImageData {
    const data = new Uint8ClampedArray(this.width * this.height * 4);
    for (let i = 0; i < this.composited.buffer.length; i++) {
      const idx = this.composited.buffer[i];
      if (idx === 0) {
        data[i * 4 + 3] = 0;
      } else {
        // Simple index-to-gray for testing (actual palette mapping is external)
        data[i * 4] = idx;
        data[i * 4 + 1] = idx;
        data[i * 4 + 2] = idx;
        data[i * 4 + 3] = 255;
      }
    }
    return { width: this.width, height: this.height, data };
  }

  clear(): void {
    this.composited = new Layer(this.width, this.height);
  }

  // --- Test helpers ---

  getComposited(): Layer {
    return this.composited;
  }

  getNonTransparentPixelCount(): number {
    return this.composited.buffer.filter((v) => v !== 0).length;
  }

  toBuffer(): Uint8Array {
    return this.composited.buffer;
  }
}
```

```typescript
// packages/core/src/testing/index.ts
export { MockRenderContext } from './MockRenderContext.js';
```

- [ ] **Step 4: Run tests**

Run: `cd packages/core && pnpm vitest run src/testing/MockRenderContext.test.ts`
Expected: All tests PASS

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/testing/
git commit -m "feat(core): add MockRenderContext test utility for Generator testing"
```

---

## Task 13: Generators Package Scaffolding

**Files:**
- Create: `packages/generators/package.json`
- Create: `packages/generators/tsconfig.json`
- Create: `packages/generators/vitest.config.ts`
- Create: `packages/generators/src/base/BaseGenerator.ts`
- Create: `packages/generators/src/registry.ts`
- Create: `packages/generators/src/index.ts`

Sets up the generators package with BaseGenerator and GeneratorRegistry. Individual generators will be implemented in Plan 2.

- [ ] **Step 1: Create generators package.json**

```json
// packages/generators/package.json
{
  "name": "@unipixel/generators",
  "version": "3.0.0",
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
  },
  "dependencies": {
    "@unipixel/core": "workspace:*"
  },
  "devDependencies": {
    "typescript": "^5.7.0",
    "vitest": "^4.0.0",
    "@vitest/coverage-v8": "^4.0.0"
  }
}
```

- [ ] **Step 2: Create generators tsconfig.json**

```json
// packages/generators/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*.ts"],
  "exclude": ["src/**/*.test.ts", "dist"]
}
```

- [ ] **Step 3: Create vitest config**

```typescript
// packages/generators/vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/**/index.ts'],
      thresholds: { statements: 80, branches: 75, functions: 80, lines: 80 },
    },
  },
});
```

- [ ] **Step 4: Implement BaseGenerator**

```typescript
// packages/generators/src/base/BaseGenerator.ts
import type {
  IGenerator, GeneratorMeta, ParamSchema, ParamValues,
  IRenderContext, IRNG, INativeCore, IPalette,
} from '@unipixel/core';
import { getNativeCore, HexCodec } from '@unipixel/core';

/**
 * BaseGenerator: abstract base class for all generators.
 * Provides common utilities and enforces the IGenerator contract.
 */
export abstract class BaseGenerator implements IGenerator {
  abstract readonly meta: GeneratorMeta;
  abstract getSchema(): ParamSchema;
  abstract generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void>;

  /** Get the native acceleration module (WASM or NAPI), or null for JS fallback */
  protected getNative(): INativeCore | null {
    return getNativeCore();
  }

  /** Find the closest palette color index for an RGB value */
  protected getClosestColor(r: number, g: number, b: number, palette: IPalette): number {
    return palette.findNearest(r, g, b);
  }

  /** Adjust a color's brightness by percentage */
  protected adjustBrightness(hex: string, percent: number): string {
    const { r, g, b } = HexCodec.hexToRgb(hex);
    const adj = (val: number) => Math.min(255, Math.max(0, Math.floor(val * (1 + percent / 100))));
    const toHex = (v: number) => v.toString(16).padStart(2, '0');
    return `#${toHex(adj(r))}${toHex(adj(g))}${toHex(adj(b))}`;
  }
}
```

- [ ] **Step 5: Implement GeneratorRegistry**

```typescript
// packages/generators/src/registry.ts
import type { IGenerator, GeneratorCategory } from '@unipixel/core';

export class GeneratorRegistry {
  private generators = new Map<string, IGenerator>();

  register(generator: IGenerator): void {
    this.generators.set(generator.meta.id, generator);
  }

  get(id: string): IGenerator | undefined {
    return this.generators.get(id);
  }

  getByCategory(category: GeneratorCategory): IGenerator[] {
    return [...this.generators.values()].filter((g) => g.meta.category === category);
  }

  getAll(): IGenerator[] {
    return [...this.generators.values()];
  }

  getCategories(): GeneratorCategory[] {
    const categories = new Set(this.getAll().map((g) => g.meta.category));
    return [...categories];
  }
}
```

- [ ] **Step 6: Create barrel export**

```typescript
// packages/generators/src/index.ts
export { BaseGenerator } from './base/BaseGenerator.js';
export { GeneratorRegistry } from './registry.js';
```

- [ ] **Step 7: Install and build**

Run: `cd packages/generators && pnpm install && pnpm build`
Expected: Build succeeds

- [ ] **Step 8: Commit**

```bash
git add packages/generators/
git commit -m "feat(generators): scaffold package with BaseGenerator and GeneratorRegistry"
```

---

## Task 14: Core Package Barrel Export + Full Build Verification

**Files:**
- Modify: `packages/core/src/index.ts`

Wire up all modules into the core public API.

- [ ] **Step 1: Update core index.ts**

```typescript
// packages/core/src/index.ts

// Types
export * from './types/index.js';

// Engine
export { Layer } from './engine/Layer.js';
export { LayerEffects } from './engine/LayerEffects.js';
export { HexCodec } from './engine/HexCodec.js';
export { RNG } from './engine/RNG.js';
export { getNativeCore, initWasmCore, setNativeCore, resetNativeCore } from './engine/NativeCore.js';

// Palette
export { PaletteManager } from './palette/PaletteManager.js';
export { createEasternPalette } from './palette/EasternPalette.js';

// Data
export { BinaryCodec } from './data/BinaryCodec.js';

// Mask
export { MaskLoader } from './mask/MaskLoader.js';
export type { MaskFetcher, MaskLoaderConfig } from './mask/MaskLoader.js';
```

- [ ] **Step 2: Run full test suite**

Run: `cd packages/core && pnpm test`
Expected: All tests PASS (RNG: 6, HexCodec: 7, Layer: 13, LayerEffects: 6, NativeCore: 4, PaletteManager: 6, BinaryCodec: 3, MaskLoader: 5, MockRenderContext: 7 = ~57 tests)

- [ ] **Step 3: Run coverage**

Run: `cd packages/core && pnpm test:coverage`
Expected: Coverage >= 80% across statements, branches, functions, lines

- [ ] **Step 4: Build full monorepo**

Run: `pnpm build`
Expected: Both `@unipixel/core` and `@unipixel/generators` build successfully

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/index.ts
git commit -m "feat(core): wire up all modules in barrel export, verify full build"
```

---

## Task 15: Data Conversion Tool

**Files:**
- Create: `tools/convert-masks.ts`

Converts existing 6,273 JSON mask files to MessagePack format and generates an index file.

- [ ] **Step 1: Create conversion script**

```typescript
// tools/convert-masks.ts
import fs from 'fs';
import path from 'path';
import { encode } from '@msgpack/msgpack';

const MASKS_DIR = path.resolve('src/data/masks');
const OUTPUT_DIR = path.resolve('data/masks');

interface MaskMeta {
  category: string;
  variant: string;
  width: number;
  height: number;
}

interface IndexEntry {
  variants: string[];
  count: number;
  totalSize: number;
}

function scanJsonFiles(dir: string, baseDir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...scanJsonFiles(fullPath, baseDir));
    } else if (entry.name.endsWith('.json')) {
      files.push(fullPath);
    }
  }
  return files;
}

function convert() {
  if (!fs.existsSync(MASKS_DIR)) {
    console.error(`Source directory not found: ${MASKS_DIR}`);
    process.exit(1);
  }

  const jsonFiles = scanJsonFiles(MASKS_DIR, MASKS_DIR);
  console.log(`Found ${jsonFiles.length} JSON mask files`);

  const index: Record<string, IndexEntry> = {};
  let totalJsonSize = 0;
  let totalMsgpackSize = 0;

  for (const file of jsonFiles) {
    const relativePath = path.relative(MASKS_DIR, file);
    const parts = relativePath.split(path.sep);
    const category = parts[0];
    const variant = path.basename(file, '.json');

    // Read and parse JSON
    const jsonContent = fs.readFileSync(file, 'utf-8');
    totalJsonSize += Buffer.byteLength(jsonContent);
    const data = JSON.parse(jsonContent);

    // Detect pixel data
    const pixels = data.pixels
      ? new Uint8Array(data.pixels)
      : data.data
        ? new Uint8Array(data.data)
        : new Uint8Array(0);

    const meta: MaskMeta = {
      category,
      variant,
      width: data.width ?? data.meta?.width ?? 32,
      height: data.height ?? data.meta?.height ?? 32,
    };

    // Encode to MessagePack
    const encoded = encode({ meta, pixels });
    totalMsgpackSize += encoded.length;

    // Write output
    const outDir = path.join(OUTPUT_DIR, category);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, `${variant}.msgpack`), encoded);

    // Update index
    if (!index[category]) {
      index[category] = { variants: [], count: 0, totalSize: 0 };
    }
    index[category].variants.push(variant);
    index[category].count++;
    index[category].totalSize += encoded.length;
  }

  // Write index
  const indexEncoded = encode(index);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.msgpack'), indexEncoded);

  // Report
  const reduction = ((1 - totalMsgpackSize / totalJsonSize) * 100).toFixed(1);
  console.log(`\nConversion complete:`);
  console.log(`  JSON total:     ${(totalJsonSize / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  MsgPack total:  ${(totalMsgpackSize / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  Reduction:      ${reduction}%`);
  console.log(`  Categories:     ${Object.keys(index).length}`);
  console.log(`  Index size:     ${(indexEncoded.length / 1024).toFixed(1)} KB`);
}

convert();
```

- [ ] **Step 2: Add script to root package.json**

Add to root `package.json` scripts:
```json
"convert-masks": "tsx tools/convert-masks.ts"
```

- [ ] **Step 3: Run conversion (optional — depends on data availability)**

Run: `pnpm convert-masks`
Expected: Output showing file count, size reduction, category count

- [ ] **Step 4: Commit**

```bash
git add tools/convert-masks.ts package.json
git commit -m "feat(tools): add JSON to MessagePack mask conversion tool"
```

---

## Summary

After completing all 15 tasks, the foundation is in place:

| Module | Status | Tests |
|--------|--------|-------|
| Monorepo (pnpm workspace) | Ready | - |
| TypeScript + ESLint + Prettier | Configured | - |
| Core types & interfaces | Complete | Build-verified |
| RNG | Complete | 6 tests |
| HexCodec | Complete | 7 tests |
| Layer | Complete | 13 tests |
| LayerEffects | Complete | 6 tests |
| NativeCore singleton | Complete | 4 tests |
| PaletteManager + EasternPalette | Complete | 6 tests |
| BinaryCodec (MessagePack) | Complete | 3 tests |
| MaskLoader (lazy + LRU) | Complete | 5 tests |
| MockRenderContext | Complete | 7 tests |
| BaseGenerator + Registry | Complete | Build-verified |
| Data conversion tool | Complete | Manual verification |

**Next plans:**
- **Plan 2:** Generators — implement all 12 generators using BaseGenerator + MockRenderContext (parallelizable)
- **Plan 3:** Svelte UI — build web frontend with BrowserRenderContext
- **Plan 4:** Rust Dual Target — Cargo workspace with WASM/NAPI bindings
- **Plan 5:** Integration — E2E tests, visual regression, CI pipeline
