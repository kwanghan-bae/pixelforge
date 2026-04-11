// packages/generators/src/armor/ArmorGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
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

    ctx.commitLayer(this.postProcess(layer, params, { highlights: true }));
  }
}
