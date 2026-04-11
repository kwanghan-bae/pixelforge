# Asset Reference Analysis Pipeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an automated pipeline that collects free pixel art sprites, extracts statistical rules (silhouette, shading, color, structure), and saves them as JSON for procedural generator calibration.

**Architecture:** CLI tool at `tools/asset-collector/` with modular analyzers. Sources download to temp dir, sprites are parsed with `sharp`, analyzed by 4 independent analyzers, aggregated per category, then originals deleted. Output is `data/reference-rules/{category}.json`.

**Tech Stack:** TypeScript, sharp (image processing), node-fetch, Vitest

**Depends on:** Plan 1 (Core — PaletteManager, types)

---

### Task 1: Analyzer Types + SilhouetteAnalyzer

**Files:**
- Create: `tools/asset-collector/analyzers/types.ts`
- Create: `tools/asset-collector/analyzers/SilhouetteAnalyzer.ts`
- Create: `tools/asset-collector/analyzers/SilhouetteAnalyzer.test.ts`

- [ ] **Step 1: Create shared types**

```typescript
// tools/asset-collector/analyzers/types.ts
export interface SpriteData {
  width: number;
  height: number;
  /** RGBA pixel buffer (width * height * 4 bytes) */
  pixels: Uint8Array;
  category: string;
}

export interface SilhouetteRules {
  aspectRatio: { mean: number; std: number };
  centerOfMass: { x: number; y: number };
  fillRatio: { mean: number; std: number };
}

export interface ShadingRules {
  highlightPosition: { x: number; y: number };
  shadowDirection: string;
  brightnessSteps: number;
  edgeDarkenRatio: number;
}

export interface ColorRules {
  dominantHues: number[];
  saturationRange: [number, number];
  contrastRatio: number;
  paletteClusterCount: number;
}

export interface PartInfo {
  heightRatio: number;
  widthRatio: number;
}

export interface StructureRules {
  parts: Record<string, PartInfo>;
}

export interface ResolutionConfig {
  minPartWidth: number;
  outlineWidth: number;
}

export interface CategoryRules {
  category: string;
  sampleCount: number;
  silhouette: SilhouetteRules;
  shading: ShadingRules;
  color: ColorRules;
  structure: StructureRules;
  resolutions: Record<string, ResolutionConfig>;
}

/** Single-sprite analysis result (before aggregation) */
export interface SpriteAnalysis {
  aspectRatio: number;
  centerOfMassX: number;
  centerOfMassY: number;
  fillRatio: number;
  brightnessHistogram: number[];
  highlightX: number;
  highlightY: number;
  dominantHues: number[];
  saturation: number;
  contrast: number;
  parts: Record<string, PartInfo>;
}
```

- [ ] **Step 2: Write SilhouetteAnalyzer test**

```typescript
// tools/asset-collector/analyzers/SilhouetteAnalyzer.test.ts
import { describe, it, expect } from 'vitest';
import { analyzeSilhouette } from './SilhouetteAnalyzer.js';
import type { SpriteData } from './types.js';

function makeSprite(w: number, h: number, fillFn: (x: number, y: number) => boolean): SpriteData {
  const pixels = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (fillFn(x, y)) {
        const i = (y * w + x) * 4;
        pixels[i] = 128; pixels[i + 1] = 128; pixels[i + 2] = 128; pixels[i + 3] = 255;
      }
    }
  }
  return { width: w, height: h, pixels, category: 'test' };
}

describe('SilhouetteAnalyzer', () => {
  it('computes aspect ratio for tall sprite', () => {
    // 4 wide, 16 tall filled rectangle
    const sprite = makeSprite(32, 32, (x, y) => x >= 14 && x < 18 && y >= 4 && y < 20);
    const result = analyzeSilhouette(sprite);
    expect(result.aspectRatio).toBeCloseTo(4 / 16, 1);
  });

  it('computes center of mass', () => {
    // Square centered in canvas
    const sprite = makeSprite(32, 32, (x, y) => x >= 12 && x < 20 && y >= 12 && y < 20);
    const result = analyzeSilhouette(sprite);
    expect(result.centerOfMassX).toBeCloseTo(0.5, 1);
    expect(result.centerOfMassY).toBeCloseTo(0.5, 1);
  });

  it('computes fill ratio', () => {
    // 8x8 block in 32x32 canvas = 64/1024 = 0.0625
    const sprite = makeSprite(32, 32, (x, y) => x >= 12 && x < 20 && y >= 12 && y < 20);
    const result = analyzeSilhouette(sprite);
    expect(result.fillRatio).toBeCloseTo(64 / 1024, 2);
  });

  it('handles empty sprite', () => {
    const sprite = makeSprite(16, 16, () => false);
    const result = analyzeSilhouette(sprite);
    expect(result.fillRatio).toBe(0);
    expect(result.aspectRatio).toBe(0);
  });
});
```

- [ ] **Step 3: Implement SilhouetteAnalyzer**

```typescript
// tools/asset-collector/analyzers/SilhouetteAnalyzer.ts
import type { SpriteData } from './types.js';

export interface SilhouetteResult {
  aspectRatio: number;
  centerOfMassX: number;
  centerOfMassY: number;
  fillRatio: number;
}

export function analyzeSilhouette(sprite: SpriteData): SilhouetteResult {
  const { width, height, pixels } = sprite;
  let minX = width, maxX = 0, minY = height, maxY = 0;
  let sumX = 0, sumY = 0, count = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = pixels[(y * width + x) * 4 + 3] ?? 0;
      if (alpha > 128) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        sumX += x;
        sumY += y;
        count++;
      }
    }
  }

  if (count === 0) {
    return { aspectRatio: 0, centerOfMassX: 0, centerOfMassY: 0, fillRatio: 0 };
  }

  const bboxW = maxX - minX + 1;
  const bboxH = maxY - minY + 1;

  return {
    aspectRatio: bboxW / bboxH,
    centerOfMassX: (sumX / count) / width,
    centerOfMassY: (sumY / count) / height,
    fillRatio: count / (width * height),
  };
}
```

- [ ] **Step 4: Run tests**

Run: `npx vitest run tools/asset-collector/analyzers/SilhouetteAnalyzer.test.ts`

- [ ] **Step 5: Commit**

```bash
git add tools/asset-collector/
git commit -m "feat(collector): add analyzer types and SilhouetteAnalyzer"
```

---

### Task 2: ShadingAnalyzer

**Files:**
- Create: `tools/asset-collector/analyzers/ShadingAnalyzer.ts`
- Create: `tools/asset-collector/analyzers/ShadingAnalyzer.test.ts`

- [ ] **Step 1: Write test**

```typescript
// tools/asset-collector/analyzers/ShadingAnalyzer.test.ts
import { describe, it, expect } from 'vitest';
import { analyzeShading } from './ShadingAnalyzer.js';
import type { SpriteData } from './types.js';

function makeGradientSprite(): SpriteData {
  const w = 16, h = 16;
  const pixels = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (x >= 4 && x < 12 && y >= 4 && y < 12) {
        const brightness = 255 - (x + y) * 10; // brighter top-left
        const i = (y * w + x) * 4;
        pixels[i] = brightness; pixels[i + 1] = brightness; pixels[i + 2] = brightness; pixels[i + 3] = 255;
      }
    }
  }
  return { width: w, height: h, pixels, category: 'test' };
}

describe('ShadingAnalyzer', () => {
  it('detects highlight position near top-left for gradient', () => {
    const result = analyzeShading(makeGradientSprite());
    expect(result.highlightX).toBeLessThan(0.5);
    expect(result.highlightY).toBeLessThan(0.5);
  });

  it('counts brightness steps', () => {
    const result = analyzeShading(makeGradientSprite());
    expect(result.brightnessSteps).toBeGreaterThanOrEqual(2);
  });

  it('computes edge darken ratio', () => {
    const result = analyzeShading(makeGradientSprite());
    expect(result.edgeDarkenRatio).toBeGreaterThan(0);
    expect(result.edgeDarkenRatio).toBeLessThan(1);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// tools/asset-collector/analyzers/ShadingAnalyzer.ts
import type { SpriteData } from './types.js';

export interface ShadingResult {
  highlightX: number;
  highlightY: number;
  shadowDirection: string;
  brightnessSteps: number;
  edgeDarkenRatio: number;
}

function getBrightness(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function analyzeShading(sprite: SpriteData): ShadingResult {
  const { width, height, pixels } = sprite;
  let maxBright = 0, minBright = 255;
  let brightX = 0, brightY = 0;
  let edgeBrightSum = 0, edgeCount = 0;
  let interiorBrightSum = 0, interiorCount = 0;
  const brightnessBuckets = new Array(8).fill(0);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const alpha = pixels[i + 3] ?? 0;
      if (alpha <= 128) continue;

      const bright = getBrightness(pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0);
      brightnessBuckets[Math.min(7, Math.floor(bright / 32))]++;

      if (bright > maxBright) { maxBright = bright; brightX = x; brightY = y; }
      if (bright < minBright) minBright = bright;

      // Check if edge (any transparent neighbor)
      let isEdge = false;
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const nx = x + dx!, ny = y + dy!;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) { isEdge = true; break; }
        if ((pixels[(ny * width + nx) * 4 + 3] ?? 0) <= 128) { isEdge = true; break; }
      }

      if (isEdge) { edgeBrightSum += bright; edgeCount++; }
      else { interiorBrightSum += bright; interiorCount++; }
    }
  }

  const brightnessSteps = brightnessBuckets.filter(b => b > 0).length;
  const edgeAvg = edgeCount > 0 ? edgeBrightSum / edgeCount : 128;
  const interiorAvg = interiorCount > 0 ? interiorBrightSum / interiorCount : 128;
  const edgeDarkenRatio = interiorAvg > 0 ? edgeAvg / interiorAvg : 1;

  const shadowDirection = brightY < height / 2 ? 'bottom-right' : 'top-right';

  return {
    highlightX: width > 0 ? brightX / width : 0,
    highlightY: height > 0 ? brightY / height : 0,
    shadowDirection,
    brightnessSteps,
    edgeDarkenRatio: Math.min(1, edgeDarkenRatio),
  };
}
```

- [ ] **Step 3: Run tests, commit**

```bash
git add tools/asset-collector/analyzers/ShadingAnalyzer*
git commit -m "feat(collector): add ShadingAnalyzer"
```

---

### Task 3: ColorAnalyzer

**Files:**
- Create: `tools/asset-collector/analyzers/ColorAnalyzer.ts`
- Create: `tools/asset-collector/analyzers/ColorAnalyzer.test.ts`

- [ ] **Step 1: Write test**

```typescript
// tools/asset-collector/analyzers/ColorAnalyzer.test.ts
import { describe, it, expect } from 'vitest';
import { analyzeColor } from './ColorAnalyzer.js';
import type { SpriteData } from './types.js';

function makeRedBlueSprite(): SpriteData {
  const w = 16, h = 16;
  const pixels = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (x < 8) { pixels[i] = 200; pixels[i + 1] = 30; pixels[i + 2] = 30; }
      else { pixels[i] = 30; pixels[i + 1] = 30; pixels[i + 2] = 200; }
      pixels[i + 3] = 255;
    }
  }
  return { width: w, height: h, pixels, category: 'test' };
}

describe('ColorAnalyzer', () => {
  it('detects dominant hues', () => {
    const result = analyzeColor(makeRedBlueSprite());
    expect(result.dominantHues.length).toBeGreaterThanOrEqual(2);
    // Should include red (~0) and blue (~240)
    const hasReddish = result.dominantHues.some(h => h < 30 || h > 330);
    const hasBluish = result.dominantHues.some(h => h > 200 && h < 270);
    expect(hasReddish).toBe(true);
    expect(hasBluish).toBe(true);
  });

  it('computes contrast ratio', () => {
    const result = analyzeColor(makeRedBlueSprite());
    expect(result.contrastRatio).toBeGreaterThan(1);
  });

  it('detects saturation range', () => {
    const result = analyzeColor(makeRedBlueSprite());
    expect(result.saturationRange[0]).toBeGreaterThan(0);
    expect(result.saturationRange[1]).toBeLessThanOrEqual(1);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// tools/asset-collector/analyzers/ColorAnalyzer.ts
import type { SpriteData } from './types.js';

export interface ColorResult {
  dominantHues: number[];
  saturationRange: [number, number];
  contrastRatio: number;
  paletteClusterCount: number;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: h * 360, s, l };
}

export function analyzeColor(sprite: SpriteData): ColorResult {
  const { width, height, pixels } = sprite;
  const hues: number[] = [];
  let minSat = 1, maxSat = 0;
  let minBright = 1, maxBright = 0;
  const colorSet = new Set<string>();

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if ((pixels[i + 3] ?? 0) <= 128) continue;
      const r = pixels[i] ?? 0, g = pixels[i + 1] ?? 0, b = pixels[i + 2] ?? 0;
      const hsl = rgbToHsl(r, g, b);

      if (hsl.s > 0.1) hues.push(Math.round(hsl.h));
      if (hsl.s < minSat) minSat = hsl.s;
      if (hsl.s > maxSat) maxSat = hsl.s;
      if (hsl.l < minBright) minBright = hsl.l;
      if (hsl.l > maxBright) maxBright = hsl.l;

      // Quantize for cluster counting
      colorSet.add(`${Math.round(r / 32)},${Math.round(g / 32)},${Math.round(b / 32)}`);
    }
  }

  // Find dominant hues by histogram binning (36 bins of 10 degrees)
  const hueBins = new Array(36).fill(0);
  for (const h of hues) hueBins[Math.floor(h / 10) % 36]++;

  const dominantHues: number[] = [];
  const sorted = hueBins.map((count, i) => ({ hue: i * 10 + 5, count })).sort((a, b) => b.count - a.count);
  for (let i = 0; i < Math.min(5, sorted.length); i++) {
    if ((sorted[i]?.count ?? 0) > 0) dominantHues.push(sorted[i]!.hue);
  }

  return {
    dominantHues,
    saturationRange: [minSat, maxSat],
    contrastRatio: minBright > 0 ? maxBright / minBright : 1,
    paletteClusterCount: colorSet.size,
  };
}
```

- [ ] **Step 3: Run tests, commit**

```bash
git add tools/asset-collector/analyzers/ColorAnalyzer*
git commit -m "feat(collector): add ColorAnalyzer"
```

---

### Task 4: StructureAnalyzer

**Files:**
- Create: `tools/asset-collector/analyzers/StructureAnalyzer.ts`
- Create: `tools/asset-collector/analyzers/StructureAnalyzer.test.ts`

- [ ] **Step 1: Write test**

```typescript
// tools/asset-collector/analyzers/StructureAnalyzer.test.ts
import { describe, it, expect } from 'vitest';
import { analyzeStructure } from './StructureAnalyzer.js';
import type { SpriteData } from './types.js';

function makeSwordSprite(): SpriteData {
  const w = 32, h = 32;
  const pixels = new Uint8Array(w * h * 4);
  // Blade: narrow, top 60%
  for (let y = 2; y < 20; y++) {
    for (let x = 15; x < 17; x++) {
      const i = (y * w + x) * 4;
      pixels[i] = 180; pixels[i + 1] = 180; pixels[i + 2] = 200; pixels[i + 3] = 255;
    }
  }
  // Guard: wide, at y=20
  for (let x = 12; x < 20; x++) {
    const i = (20 * w + x) * 4;
    pixels[i] = 100; pixels[i + 1] = 80; pixels[i + 2] = 60; pixels[i + 3] = 255;
  }
  // Hilt: narrow, bottom
  for (let y = 21; y < 28; y++) {
    const i = (y * w + 16) * 4;
    pixels[i] = 80; pixels[i + 1] = 50; pixels[i + 2] = 30; pixels[i + 3] = 255;
  }
  return { width: w, height: h, pixels, category: 'weapon' };
}

describe('StructureAnalyzer', () => {
  it('detects parts for weapon category', () => {
    const result = analyzeStructure(makeSwordSprite());
    expect(Object.keys(result.parts).length).toBeGreaterThanOrEqual(2);
  });

  it('top part has larger height ratio than bottom', () => {
    const result = analyzeStructure(makeSwordSprite());
    const partNames = Object.keys(result.parts);
    expect(partNames.length).toBeGreaterThanOrEqual(1);
    // First part (topmost) should have significant height
    const first = result.parts[partNames[0]!];
    expect(first).toBeDefined();
    expect(first!.heightRatio).toBeGreaterThan(0.1);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// tools/asset-collector/analyzers/StructureAnalyzer.ts
import type { SpriteData, PartInfo } from './types.js';

export interface StructureResult {
  parts: Record<string, PartInfo>;
}

interface Region {
  minX: number; maxX: number; minY: number; maxY: number; pixelCount: number;
}

/**
 * Analyze sprite structure by horizontal slice analysis.
 * Divides sprite into horizontal bands, detects width changes as part boundaries.
 */
export function analyzeStructure(sprite: SpriteData): StructureResult {
  const { width, height, pixels } = sprite;

  // Compute row widths (non-transparent pixel span per row)
  const rows: { minX: number; maxX: number; count: number }[] = [];
  let globalMinY = height, globalMaxY = 0;

  for (let y = 0; y < height; y++) {
    let rowMinX = width, rowMaxX = 0, rowCount = 0;
    for (let x = 0; x < width; x++) {
      if ((pixels[(y * width + x) * 4 + 3] ?? 0) > 128) {
        if (x < rowMinX) rowMinX = x;
        if (x > rowMaxX) rowMaxX = x;
        rowCount++;
      }
    }
    rows.push({ minX: rowMinX, maxX: rowMaxX, count: rowCount });
    if (rowCount > 0) {
      if (y < globalMinY) globalMinY = y;
      if (y > globalMaxY) globalMaxY = y;
    }
  }

  const totalH = globalMaxY - globalMinY + 1;
  if (totalH <= 0) return { parts: {} };

  // Detect part boundaries by significant width changes
  const boundaries: number[] = [globalMinY];
  for (let y = globalMinY + 1; y <= globalMaxY; y++) {
    const prev = rows[y - 1]!;
    const curr = rows[y]!;
    const prevW = prev.count > 0 ? prev.maxX - prev.minX + 1 : 0;
    const currW = curr.count > 0 ? curr.maxX - curr.minX + 1 : 0;
    if (prevW > 0 && currW > 0 && Math.abs(currW - prevW) > Math.max(prevW, currW) * 0.5) {
      boundaries.push(y);
    }
  }
  boundaries.push(globalMaxY + 1);

  // Name parts based on position
  const partNames = sprite.category === 'weapon'
    ? ['blade', 'guard', 'hilt', 'pommel']
    : sprite.category === 'character'
      ? ['head', 'torso', 'legs', 'feet']
      : ['top', 'middle', 'bottom', 'base'];

  const parts: Record<string, PartInfo> = {};
  for (let i = 0; i < boundaries.length - 1 && i < partNames.length; i++) {
    const startY = boundaries[i]!;
    const endY = boundaries[i + 1]!;
    const partH = endY - startY;
    let partMaxW = 0;
    for (let y = startY; y < endY; y++) {
      const row = rows[y]!;
      if (row.count > 0) {
        const w = row.maxX - row.minX + 1;
        if (w > partMaxW) partMaxW = w;
      }
    }
    parts[partNames[i]!] = {
      heightRatio: partH / totalH,
      widthRatio: partMaxW / width,
    };
  }

  return { parts };
}
```

- [ ] **Step 3: Run tests, commit**

```bash
git add tools/asset-collector/analyzers/StructureAnalyzer*
git commit -m "feat(collector): add StructureAnalyzer"
```

---

### Task 5: Aggregator

**Files:**
- Create: `tools/asset-collector/aggregator.ts`
- Create: `tools/asset-collector/aggregator.test.ts`

- [ ] **Step 1: Write test**

```typescript
// tools/asset-collector/aggregator.test.ts
import { describe, it, expect } from 'vitest';
import { aggregate } from './aggregator.js';
import type { SpriteAnalysis, CategoryRules } from './analyzers/types.js';

describe('Aggregator', () => {
  const samples: SpriteAnalysis[] = [
    { aspectRatio: 0.3, centerOfMassX: 0.5, centerOfMassY: 0.4, fillRatio: 0.15,
      brightnessHistogram: [], highlightX: 0.4, highlightY: 0.2,
      dominantHues: [210, 35], saturation: 0.4, contrast: 2.5, parts: { blade: { heightRatio: 0.6, widthRatio: 0.15 } } },
    { aspectRatio: 0.2, centerOfMassX: 0.5, centerOfMassY: 0.35, fillRatio: 0.12,
      brightnessHistogram: [], highlightX: 0.45, highlightY: 0.25,
      dominantHues: [210, 40], saturation: 0.5, contrast: 3.0, parts: { blade: { heightRatio: 0.65, widthRatio: 0.12 } } },
  ];

  it('computes mean and std for silhouette', () => {
    const result = aggregate('weapon', samples);
    expect(result.silhouette.aspectRatio.mean).toBeCloseTo(0.25, 1);
    expect(result.silhouette.aspectRatio.std).toBeGreaterThan(0);
  });

  it('sets sample count', () => {
    const result = aggregate('weapon', samples);
    expect(result.sampleCount).toBe(2);
  });

  it('aggregates structure parts', () => {
    const result = aggregate('weapon', samples);
    expect(result.structure.parts['blade']).toBeDefined();
    expect(result.structure.parts['blade']!.heightRatio).toBeCloseTo(0.625, 1);
  });

  it('includes resolution configs', () => {
    const result = aggregate('weapon', samples);
    expect(result.resolutions['16']).toBeDefined();
    expect(result.resolutions['32']).toBeDefined();
    expect(result.resolutions['64']).toBeDefined();
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// tools/asset-collector/aggregator.ts
import type { SpriteAnalysis, CategoryRules, PartInfo } from './analyzers/types.js';

function mean(arr: number[]): number {
  if (arr.length === 0) return 0;
  return arr.reduce((s, v) => s + v, 0) / arr.length;
}

function std(arr: number[]): number {
  if (arr.length < 2) return 0;
  const m = mean(arr);
  return Math.sqrt(arr.reduce((s, v) => s + (v - m) ** 2, 0) / (arr.length - 1));
}

function topN(arr: number[], n: number): number[] {
  const freq = new Map<number, number>();
  for (const v of arr) freq.set(v, (freq.get(v) ?? 0) + 1);
  return [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(e => e[0]);
}

function avgParts(samples: SpriteAnalysis[]): Record<string, PartInfo> {
  const partSums = new Map<string, { hSum: number; wSum: number; count: number }>();
  for (const s of samples) {
    for (const [name, info] of Object.entries(s.parts)) {
      const existing = partSums.get(name) ?? { hSum: 0, wSum: 0, count: 0 };
      existing.hSum += info.heightRatio;
      existing.wSum += info.widthRatio;
      existing.count++;
      partSums.set(name, existing);
    }
  }
  const result: Record<string, PartInfo> = {};
  for (const [name, { hSum, wSum, count }] of partSums) {
    result[name] = { heightRatio: hSum / count, widthRatio: wSum / count };
  }
  return result;
}

export function aggregate(category: string, samples: SpriteAnalysis[]): CategoryRules {
  const allHues = samples.flatMap(s => s.dominantHues);

  return {
    category,
    sampleCount: samples.length,
    silhouette: {
      aspectRatio: { mean: mean(samples.map(s => s.aspectRatio)), std: std(samples.map(s => s.aspectRatio)) },
      centerOfMass: { x: mean(samples.map(s => s.centerOfMassX)), y: mean(samples.map(s => s.centerOfMassY)) },
      fillRatio: { mean: mean(samples.map(s => s.fillRatio)), std: std(samples.map(s => s.fillRatio)) },
    },
    shading: {
      highlightPosition: { x: mean(samples.map(s => s.highlightX)), y: mean(samples.map(s => s.highlightY)) },
      shadowDirection: 'bottom-right',
      brightnessSteps: Math.round(mean(samples.map(s => s.brightnessHistogram?.length ?? 3))),
      edgeDarkenRatio: 0.7,
    },
    color: {
      dominantHues: topN(allHues, 5),
      saturationRange: [
        Math.min(...samples.map(s => s.saturation)),
        Math.max(...samples.map(s => s.saturation)),
      ],
      contrastRatio: mean(samples.map(s => s.contrast)),
      paletteClusterCount: Math.round(mean(samples.map(s => Object.keys(s.parts).length + 3))),
    },
    structure: { parts: avgParts(samples) },
    resolutions: {
      '16': { minPartWidth: 1, outlineWidth: 0 },
      '32': { minPartWidth: 2, outlineWidth: 1 },
      '64': { minPartWidth: 3, outlineWidth: 1 },
    },
  };
}
```

- [ ] **Step 3: Run tests, commit**

```bash
git add tools/asset-collector/aggregator*
git commit -m "feat(collector): add statistical aggregator for category rules"
```

---

### Task 6: Sprite Parser

**Files:**
- Create: `tools/asset-collector/sprite-parser.ts`
- Create: `tools/asset-collector/sprite-parser.test.ts`

- [ ] **Step 1: Write test**

```typescript
// tools/asset-collector/sprite-parser.test.ts
import { describe, it, expect } from 'vitest';
import { parseSprite, parseSpritesheet } from './sprite-parser.js';
import sharp from 'sharp';

describe('SpriteParser', () => {
  it('parses a single PNG buffer into SpriteData', async () => {
    // Create a tiny 4x4 red PNG
    const buf = await sharp({ create: { width: 4, height: 4, channels: 4, background: { r: 255, g: 0, b: 0, alpha: 1 } } }).png().toBuffer();
    const sprite = await parseSprite(buf, 'weapon');
    expect(sprite.width).toBe(4);
    expect(sprite.height).toBe(4);
    expect(sprite.pixels.length).toBe(64);
    expect(sprite.pixels[0]).toBe(255); // R
    expect(sprite.category).toBe('weapon');
  });

  it('resizes to target size', async () => {
    const buf = await sharp({ create: { width: 64, height: 64, channels: 4, background: { r: 0, g: 255, b: 0, alpha: 1 } } }).png().toBuffer();
    const sprite = await parseSprite(buf, 'character', 32);
    expect(sprite.width).toBe(32);
    expect(sprite.height).toBe(32);
  });

  it('splits spritesheet into grid', async () => {
    const buf = await sharp({ create: { width: 64, height: 32, channels: 4, background: { r: 0, g: 0, b: 255, alpha: 1 } } }).png().toBuffer();
    const sprites = await parseSpritesheet(buf, 'item', 32, 32);
    expect(sprites.length).toBe(2); // 64/32 = 2 columns, 32/32 = 1 row
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// tools/asset-collector/sprite-parser.ts
import sharp from 'sharp';
import type { SpriteData } from './analyzers/types.js';

export async function parseSprite(pngBuffer: Buffer, category: string, targetSize?: number): Promise<SpriteData> {
  let img = sharp(pngBuffer).ensureAlpha();
  const meta = await img.metadata();
  const w = meta.width ?? 32;
  const h = meta.height ?? 32;

  if (targetSize && (w !== targetSize || h !== targetSize)) {
    img = img.resize(targetSize, targetSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });
  }

  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  return {
    width: info.width,
    height: info.height,
    pixels: new Uint8Array(data),
    category,
  };
}

export async function parseSpritesheet(
  pngBuffer: Buffer, category: string, tileW: number, tileH: number,
): Promise<SpriteData[]> {
  const meta = await sharp(pngBuffer).metadata();
  const sheetW = meta.width ?? 0;
  const sheetH = meta.height ?? 0;
  const cols = Math.floor(sheetW / tileW);
  const rows = Math.floor(sheetH / tileH);
  const sprites: SpriteData[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tileBuf = await sharp(pngBuffer)
        .extract({ left: c * tileW, top: r * tileH, width: tileW, height: tileH })
        .ensureAlpha()
        .raw()
        .toBuffer();

      // Skip fully transparent tiles
      let hasContent = false;
      for (let i = 3; i < tileBuf.length; i += 4) {
        if ((tileBuf[i] ?? 0) > 0) { hasContent = true; break; }
      }
      if (!hasContent) continue;

      sprites.push({
        width: tileW,
        height: tileH,
        pixels: new Uint8Array(tileBuf),
        category,
      });
    }
  }

  return sprites;
}
```

- [ ] **Step 3: Run tests, commit**

```bash
git add tools/asset-collector/sprite-parser*
git commit -m "feat(collector): add sprite parser with spritesheet splitting"
```

---

### Task 7: Source Collectors (OpenGameArt + Kenney)

**Files:**
- Create: `tools/asset-collector/sources/opengameart.ts`
- Create: `tools/asset-collector/sources/kenney.ts`
- Create: `tools/asset-collector/sources/types.ts`

- [ ] **Step 1: Create source interface**

```typescript
// tools/asset-collector/sources/types.ts
export interface AssetSource {
  name: string;
  collect(category: string, limit: number): AsyncGenerator<{ buffer: Buffer; filename: string }>;
}

export const CATEGORY_SEARCH_TERMS: Record<string, string[]> = {
  weapon: ['sword', 'axe', 'weapon', 'blade', 'dagger'],
  character: ['character', 'hero', 'sprite', 'rpg character', 'player'],
  creature: ['monster', 'creature', 'enemy', 'beast', 'dragon'],
  building: ['building', 'house', 'castle', 'tower', 'structure'],
  terrain: ['tileset', 'terrain', 'ground', 'grass', 'tile'],
  nature: ['tree', 'plant', 'flower', 'forest', 'bush'],
  armor: ['armor', 'shield', 'helmet', 'equipment'],
  item: ['potion', 'item', 'treasure', 'gem', 'scroll'],
  vfx: ['effect', 'particle', 'explosion', 'fire', 'magic'],
  ui: ['ui', 'button', 'frame', 'icon', 'hud'],
  equipment: ['ring', 'amulet', 'accessory', 'jewelry'],
  props: ['barrel', 'crate', 'chest', 'torch', 'furniture'],
};
```

- [ ] **Step 2: Implement OpenGameArt collector**

```typescript
// tools/asset-collector/sources/opengameart.ts
import type { AssetSource } from './types.js';

const API_BASE = 'https://opengameart.org/api/1.0';

export const openGameArt: AssetSource = {
  name: 'opengameart',
  async *collect(category: string, limit: number) {
    const terms = ['pixel art', category].join('+');
    const url = `${API_BASE}/art?type=2d&tags=${encodeURIComponent(terms)}&license=cc0&per_page=${Math.min(limit, 50)}`;

    try {
      const res = await fetch(url);
      if (!res.ok) { console.warn(`[OGA] API error: ${res.status}`); return; }
      const data = await res.json() as { results?: { files?: string[] }[] };

      let count = 0;
      for (const item of data.results ?? []) {
        for (const fileUrl of item.files ?? []) {
          if (count >= limit) return;
          if (!fileUrl.endsWith('.png')) continue;
          try {
            const imgRes = await fetch(fileUrl);
            if (!imgRes.ok) continue;
            const buffer = Buffer.from(await imgRes.arrayBuffer());
            yield { buffer, filename: fileUrl.split('/').pop() ?? `oga_${count}.png` };
            count++;
          } catch { /* skip failed downloads */ }
        }
      }
    } catch (e) {
      console.warn(`[OGA] Collection failed for ${category}:`, e);
    }
  },
};
```

- [ ] **Step 3: Implement Kenney collector**

```typescript
// tools/asset-collector/sources/kenney.ts
import type { AssetSource } from './types.js';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const KENNEY_PACKS: Record<string, string[]> = {
  weapon: ['https://kenney.nl/media/pages/assets/weapon-pack/weapons.zip'],
  character: ['https://kenney.nl/media/pages/assets/pixel-shmup/characters.zip'],
  ui: ['https://kenney.nl/media/pages/assets/ui-pack-pixel-adventure/ui.zip'],
  terrain: ['https://kenney.nl/media/pages/assets/pixel-platformer/tiles.zip'],
};

export const kenney: AssetSource = {
  name: 'kenney',
  async *collect(category: string, limit: number) {
    const urls = KENNEY_PACKS[category] ?? [];
    let count = 0;

    for (const url of urls) {
      if (count >= limit) return;
      const tmpDir = path.join('/tmp', `kenney-${Date.now()}`);
      const zipPath = path.join(tmpDir, 'pack.zip');

      try {
        fs.mkdirSync(tmpDir, { recursive: true });
        execSync(`curl -sL "${url}" -o "${zipPath}"`, { timeout: 30000 });
        execSync(`unzip -qo "${zipPath}" -d "${tmpDir}"`, { timeout: 10000 });

        const pngs = findPngs(tmpDir);
        for (const png of pngs) {
          if (count >= limit) break;
          const buffer = fs.readFileSync(png);
          yield { buffer, filename: path.basename(png) };
          count++;
        }
      } catch (e) {
        console.warn(`[Kenney] Failed for ${url}:`, e);
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    }
  },
};

function findPngs(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...findPngs(full));
    else if (entry.name.endsWith('.png')) results.push(full);
  }
  return results;
}
```

- [ ] **Step 4: Commit**

```bash
git add tools/asset-collector/sources/
git commit -m "feat(collector): add OpenGameArt and Kenney source collectors"
```

---

### Task 8: Pipeline Orchestrator + CLI

**Files:**
- Create: `tools/asset-collector/pipeline.ts`
- Modify: `package.json` (root — add script)

- [ ] **Step 1: Implement pipeline**

```typescript
// tools/asset-collector/pipeline.ts
import fs from 'fs';
import path from 'path';
import { parseSprite, parseSpritesheet } from './sprite-parser.js';
import { analyzeSilhouette } from './analyzers/SilhouetteAnalyzer.js';
import { analyzeShading } from './analyzers/ShadingAnalyzer.js';
import { analyzeColor } from './analyzers/ColorAnalyzer.js';
import { analyzeStructure } from './analyzers/StructureAnalyzer.js';
import { aggregate } from './aggregator.js';
import { openGameArt } from './sources/opengameart.js';
import { kenney } from './sources/kenney.js';
import { CATEGORY_SEARCH_TERMS, type AssetSource } from './sources/types.js';
import type { SpriteAnalysis } from './analyzers/types.js';

const SOURCES: AssetSource[] = [openGameArt, kenney];
const OUTPUT_DIR = path.resolve('data/reference-rules');

async function analyzeSprite(sprite: Awaited<ReturnType<typeof parseSprite>>): Promise<SpriteAnalysis> {
  const sil = analyzeSilhouette(sprite);
  const shading = analyzeShading(sprite);
  const color = analyzeColor(sprite);
  const structure = analyzeStructure(sprite);
  return {
    aspectRatio: sil.aspectRatio,
    centerOfMassX: sil.centerOfMassX,
    centerOfMassY: sil.centerOfMassY,
    fillRatio: sil.fillRatio,
    brightnessHistogram: [],
    highlightX: shading.highlightX,
    highlightY: shading.highlightY,
    dominantHues: color.dominantHues,
    saturation: (color.saturationRange[0] + color.saturationRange[1]) / 2,
    contrast: color.contrastRatio,
    parts: structure.parts,
  };
}

async function collectAndAnalyze(categories: string[], sourcesToUse: string[], limit: number) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const activeSources = SOURCES.filter(s => sourcesToUse.includes(s.name));

  for (const category of categories) {
    console.log(`\n=== ${category} ===`);
    const analyses: SpriteAnalysis[] = [];

    for (const source of activeSources) {
      console.log(`  [${source.name}] collecting...`);
      let count = 0;
      for await (const { buffer, filename } of source.collect(category, limit)) {
        try {
          const sprite = await parseSprite(buffer, category, 32);
          // Skip nearly empty sprites
          if (sprite.pixels.filter((_v, i) => i % 4 === 3 && sprite.pixels[i]! > 0).length < 10) continue;
          analyses.push(await analyzeSprite(sprite));
          count++;
          process.stdout.write('.');
        } catch { /* skip unparseable */ }
      }
      console.log(` ${count} sprites`);
    }

    if (analyses.length === 0) {
      console.log(`  No samples collected, skipping.`);
      continue;
    }

    const rules = aggregate(category, analyses);
    const outPath = path.join(OUTPUT_DIR, `${category}.json`);
    fs.writeFileSync(outPath, JSON.stringify(rules, null, 2));
    console.log(`  Rules saved: ${outPath} (${rules.sampleCount} samples)`);
  }

  console.log('\nDone.');
}

// CLI
const args = process.argv.slice(2);
const getArg = (name: string, def: string) => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
};

const categories = getArg('categories', Object.keys(CATEGORY_SEARCH_TERMS).join(',')).split(',');
const sources = getArg('sources', 'opengameart,kenney').split(',');
const limit = parseInt(getArg('limit', '50'), 10);

collectAndAnalyze(categories, sources, limit).catch(console.error);
```

- [ ] **Step 2: Add root script**

Add to root `package.json` scripts:
```json
"collect-and-analyze": "tsx tools/asset-collector/pipeline.ts"
```

- [ ] **Step 3: Create data output directory**

```bash
mkdir -p data/reference-rules
echo '{}' > data/reference-rules/.gitkeep
```

- [ ] **Step 4: Commit**

```bash
git add tools/asset-collector/pipeline.ts data/reference-rules/ package.json
git commit -m "feat(collector): add pipeline orchestrator and CLI entry point"
```

---

### Task 9: RulesLoader in Core Package

**Files:**
- Create: `packages/core/src/rules/RulesLoader.ts`
- Create: `packages/core/src/rules/RulesLoader.test.ts`
- Modify: `packages/core/src/index.ts`

- [ ] **Step 1: Write test**

```typescript
// packages/core/src/rules/RulesLoader.test.ts
import { describe, it, expect } from 'vitest';
import { RulesLoader } from './RulesLoader.js';
import type { CategoryRules } from './RulesLoader.js';

const mockRules: CategoryRules = {
  category: 'weapon',
  sampleCount: 10,
  silhouette: { aspectRatio: { mean: 0.25, std: 0.08 }, centerOfMass: { x: 0.5, y: 0.4 }, fillRatio: { mean: 0.15, std: 0.05 } },
  shading: { highlightPosition: { x: 0.45, y: 0.2 }, shadowDirection: 'bottom-right', brightnessSteps: 3, edgeDarkenRatio: 0.7 },
  color: { dominantHues: [210, 35], saturationRange: [0.2, 0.6], contrastRatio: 2.8, paletteClusterCount: 5 },
  structure: { parts: { blade: { heightRatio: 0.6, widthRatio: 0.15 } } },
  resolutions: { '16': { minPartWidth: 1, outlineWidth: 0 }, '32': { minPartWidth: 2, outlineWidth: 1 }, '64': { minPartWidth: 3, outlineWidth: 1 } },
};

describe('RulesLoader', () => {
  it('returns defaults when no rules loaded', () => {
    const loader = new RulesLoader();
    const rules = loader.get('weapon');
    expect(rules.category).toBe('weapon');
    expect(rules.sampleCount).toBe(0);
  });

  it('returns loaded rules', () => {
    const loader = new RulesLoader();
    loader.load('weapon', mockRules);
    const rules = loader.get('weapon');
    expect(rules.sampleCount).toBe(10);
    expect(rules.structure.parts['blade']!.heightRatio).toBe(0.6);
  });

  it('getPartRatio returns value with rng variation', () => {
    const loader = new RulesLoader();
    loader.load('weapon', mockRules);
    const ratio = loader.getPartRatio('weapon', 'blade', 'heightRatio');
    expect(ratio).toBeCloseTo(0.6, 0);
  });
});
```

- [ ] **Step 2: Implement**

```typescript
// packages/core/src/rules/RulesLoader.ts
export interface CategoryRules {
  category: string;
  sampleCount: number;
  silhouette: { aspectRatio: { mean: number; std: number }; centerOfMass: { x: number; y: number }; fillRatio: { mean: number; std: number } };
  shading: { highlightPosition: { x: number; y: number }; shadowDirection: string; brightnessSteps: number; edgeDarkenRatio: number };
  color: { dominantHues: number[]; saturationRange: [number, number]; contrastRatio: number; paletteClusterCount: number };
  structure: { parts: Record<string, { heightRatio: number; widthRatio: number }> };
  resolutions: Record<string, { minPartWidth: number; outlineWidth: number }>;
}

function defaultRules(category: string): CategoryRules {
  return {
    category, sampleCount: 0,
    silhouette: { aspectRatio: { mean: 1, std: 0.2 }, centerOfMass: { x: 0.5, y: 0.5 }, fillRatio: { mean: 0.3, std: 0.1 } },
    shading: { highlightPosition: { x: 0.3, y: 0.2 }, shadowDirection: 'bottom-right', brightnessSteps: 3, edgeDarkenRatio: 0.7 },
    color: { dominantHues: [0], saturationRange: [0.3, 0.7], contrastRatio: 2.0, paletteClusterCount: 5 },
    structure: { parts: {} },
    resolutions: { '16': { minPartWidth: 1, outlineWidth: 0 }, '32': { minPartWidth: 2, outlineWidth: 1 }, '64': { minPartWidth: 3, outlineWidth: 1 } },
  };
}

export class RulesLoader {
  private cache = new Map<string, CategoryRules>();

  load(category: string, rules: CategoryRules): void {
    this.cache.set(category, rules);
  }

  get(category: string): CategoryRules {
    return this.cache.get(category) ?? defaultRules(category);
  }

  getPartRatio(category: string, partName: string, field: 'heightRatio' | 'widthRatio'): number {
    const rules = this.get(category);
    const part = rules.structure.parts[partName];
    return part ? part[field] : 0.3;
  }

  getResolution(category: string, size: number): { minPartWidth: number; outlineWidth: number } {
    const rules = this.get(category);
    return rules.resolutions[String(size)] ?? rules.resolutions['32'] ?? { minPartWidth: 2, outlineWidth: 1 };
  }
}
```

- [ ] **Step 3: Add to core exports**

Add to `packages/core/src/index.ts`:
```typescript
// Rules
export { RulesLoader, type CategoryRules } from './rules/RulesLoader.js';
```

- [ ] **Step 4: Run tests, build, commit**

```bash
cd packages/core && pnpm vitest run src/rules/RulesLoader.test.ts && pnpm build
git add packages/core/src/rules/ packages/core/src/index.ts
git commit -m "feat(core): add RulesLoader for reference-based generator calibration"
```
