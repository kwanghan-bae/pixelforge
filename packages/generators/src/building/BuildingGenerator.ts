// packages/generators/src/building/BuildingGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG, ILayer } from '@pixelforge/core';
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

    ctx.commitLayer(this.postProcess(layer, params));
  }

  private drawSide(
    layer: ILayer, w: number, h: number,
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
    layer: ILayer, w: number, h: number,
    type: string, mat: { base: number; light: number; dark: number }, _rng: IRNG,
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
    layer: ILayer, w: number, h: number,
    type: string, mat: { base: number; light: number; dark: number }, rng: IRNG,
  ): void {
    const bw = type === 'Tower' ? 8 : type === 'Wall' ? 4 : 12;
    const bd = type === 'Wall' ? 20 : 12;
    const bh = type === 'Tower' ? 24 : type === 'Wall' ? 10 : 16;
    const cx = Math.floor(w / 2);
    const topY = Math.floor(h * 0.75) - bh;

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
