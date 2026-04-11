// packages/generators/src/creature/CreatureGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const ARCH_COLORS: Record<string, { body: number; accent: number; eye: number }> = {
  beast:    { body: 55, accent: 56, eye: 9 },
  humanoid: { body: 40, accent: 42, eye: 1 },
  spirit:   { body: 69, accent: 70, eye: 15 },
  demon:    { body: 9, accent: 1, eye: 55 },
};

export class CreatureGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_creature', name: 'generators.creature', category: 'CREATURE', icon: '🐉',
  };

  getSchema(): ParamSchema {
    return {
      archetype: {
        type: 'select', value: 'beast', label: 'Archetype',
        options: [
          { value: 'beast', label: 'Beast' }, { value: 'humanoid', label: 'Humanoid' },
          { value: 'spirit', label: 'Spirit' }, { value: 'demon', label: 'Demon' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const arch = (params['archetype'] as string) ?? 'beast';
    const c = ARCH_COLORS[arch] ?? ARCH_COLORS['beast']!;
    const cx = Math.floor(w / 2);
    const cy = Math.floor(h / 2);

    // Body (ellipse)
    const bodyW = rng.range(6, 10);
    const bodyH = rng.range(4, 7);
    for (let dy = -bodyH; dy <= bodyH; dy++) {
      for (let dx = -bodyW; dx <= bodyW; dx++) {
        if ((dx * dx) / (bodyW * bodyW) + (dy * dy) / (bodyH * bodyH) <= 1) {
          layer.setPixel(cx + dx, cy + dy, rng.range(0, 4) === 0 ? c.accent : c.body);
        }
      }
    }

    // Head
    const headR = rng.range(3, 5);
    const headX = cx - bodyW - headR + 2;
    const headY = cy - rng.range(1, 3);
    layer.drawCircle(headX, headY, headR, c.body, true);
    // Eyes
    layer.setPixel(headX - 1, headY - 1, c.eye);
    layer.setPixel(headX + 1, headY - 1, c.eye);
    // Mouth
    layer.setPixel(headX - 1, headY + 1, 1);

    // Legs (2-4 depending on archetype)
    const legCount = arch === 'beast' ? 4 : arch === 'spirit' ? 0 : 2;
    const legSpacing = Math.floor(bodyW * 2 / Math.max(legCount, 1));
    for (let i = 0; i < legCount; i++) {
      const lx = cx - bodyW + 2 + i * legSpacing;
      for (let dy = 0; dy < rng.range(3, 6); dy++) {
        layer.setPixel(lx, cy + bodyH + dy, c.accent);
      }
    }

    // Tail
    if (arch === 'beast' || arch === 'demon') {
      const tailLen = rng.range(4, 8);
      for (let t = 0; t < tailLen; t++) {
        layer.setPixel(cx + bodyW + t, cy + rng.range(-1, 1), c.accent);
      }
    }

    // Wings for spirit/demon
    if (arch === 'spirit' || arch === 'demon') {
      for (let wy = 0; wy < 5; wy++) {
        const wingW = 5 - wy;
        for (let wx = 0; wx < wingW; wx++) {
          layer.setPixel(cx + wx, cy - bodyH - wy, c.accent);
          layer.setPixel(cx - wx, cy - bodyH - wy, c.accent);
        }
      }
    }

    ctx.commitLayer(this.postProcess(layer, params));
  }
}
