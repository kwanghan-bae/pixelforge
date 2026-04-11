// packages/generators/src/nature/NatureGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG, ILayer } from '@pixelforge/core';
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

    ctx.commitLayer(this.postProcess(layer, params));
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
