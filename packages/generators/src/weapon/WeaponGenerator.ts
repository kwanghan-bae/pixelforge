// packages/generators/src/weapon/WeaponGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

export class WeaponGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_weapon', name: 'generators.weapon', category: 'WEAPON', icon: '⚔️',
  };

  getSchema(): ParamSchema {
    return {
      type: {
        type: 'select', value: 'short', label: 'Weapon Type',
        options: [
          { value: 'short', label: 'Short Sword' },
          { value: 'long', label: 'Long Sword' },
          { value: 'great', label: 'Greatsword' },
        ],
      },
      seed: { type: 'number', value: 12345, label: 'Seed', min: 1, max: 99999 },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const cx = Math.floor(w / 2);
    const type = (params['type'] as string) ?? 'short';

    // Blade dimensions by type
    const bladeLen = type === 'great' ? Math.floor(h * 0.6) : type === 'long' ? Math.floor(h * 0.45) : Math.floor(h * 0.3);
    const bladeWidth = type === 'great' ? 3 : 2;
    const hiltLen = Math.floor(h * 0.15);
    const guardWidth = type === 'great' ? 7 : 5;

    const bladeStart = Math.floor(h * 0.1);
    const bladeEnd = bladeStart + bladeLen;
    const guardY = bladeEnd;
    const hiltEnd = guardY + hiltLen;

    // Blade color (silver-ish, palette index ~7 = light gray)
    const bladeColor = 7;
    const bladeHighlight = 8;
    const hiltColor = rng.range(52, 58); // brown range
    const guardColor = rng.range(40, 46); // darker metal
    const pommelColor = guardColor;

    // Draw blade
    for (let y = bladeStart; y < bladeEnd; y++) {
      const halfW = Math.floor(bladeWidth / 2);
      for (let dx = -halfW; dx <= halfW; dx++) {
        layer.setPixel(cx + dx, y, dx === 0 ? bladeHighlight : bladeColor);
      }
    }

    // Blade tip
    layer.setPixel(cx, bladeStart - 1, bladeHighlight);

    // Guard
    const halfGuard = Math.floor(guardWidth / 2);
    for (let dx = -halfGuard; dx <= halfGuard; dx++) {
      layer.setPixel(cx + dx, guardY, guardColor);
    }

    // Hilt
    for (let y = guardY + 1; y < hiltEnd; y++) {
      layer.setPixel(cx, y, hiltColor);
    }

    // Pommel
    layer.setPixel(cx - 1, hiltEnd, pommelColor);
    layer.setPixel(cx, hiltEnd, pommelColor);
    layer.setPixel(cx + 1, hiltEnd, pommelColor);

    // Random edge nicks for variety
    const nicks = rng.range(0, 3);
    for (let i = 0; i < nicks; i++) {
      const ny = rng.range(bladeStart + 2, bladeEnd - 2);
      const side = rng.pick([-1, 1]);
      layer.setPixel(cx + side * Math.ceil(bladeWidth / 2), ny, 0);
    }

    ctx.commitLayer(this.postProcess(layer, params, { highlights: true }));
  }
}
