// packages/generators/src/props/PropsGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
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

    ctx.commitLayer(this.postProcess(layer, params));
  }
}
