// packages/generators/src/item/ItemGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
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

    ctx.commitLayer(this.postProcess(layer, params, { highlights: true }));
  }
}
