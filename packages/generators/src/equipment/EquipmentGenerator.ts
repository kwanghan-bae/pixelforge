// packages/generators/src/equipment/EquipmentGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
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

    ctx.commitLayer(this.postProcess(layer, params, { highlights: true }));
  }
}
