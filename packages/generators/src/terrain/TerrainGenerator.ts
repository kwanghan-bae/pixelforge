// packages/generators/src/terrain/TerrainGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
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

    // Apply water patches via setPixel to stay within bounds
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if ((grid[y * w + x] ?? 0) === 1) {
          layer.setPixel(x, y, rng.range(0, 2) === 0 ? theme.water : theme.detail);
        }
      }
    }

    // Scatter detail elements (flowers, rocks)
    const detailCount = rng.range(5, 15);
    for (let i = 0; i < detailCount; i++) {
      const x = rng.range(2, w - 3);
      const y = rng.range(2, h - 3);
      layer.setPixel(x, y, theme.detail);
    }

    ctx.commitLayer(this.postProcess(layer, params, { dithering: true }));
  }
}
