// packages/generators/src/vfx/VFXGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const RAMPS: Record<string, number[]> = {
  fire:      [55, 9, 10, 11, 8],      // yellow -> red -> orange -> white
  ice:       [68, 69, 70, 15, 8],      // blue -> cyan -> white
  lightning: [11, 15, 8, 4, 69],       // yellow -> white -> purple -> blue
  heal:      [40, 42, 43, 44, 8],      // green ramp -> white
};

export class VFXGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_vfx', name: 'generators.vfx', category: 'VFX', icon: '✨',
  };

  getSchema(): ParamSchema {
    return {
      effect: {
        type: 'select', value: 'fire', label: 'Effect',
        options: [
          { value: 'fire', label: 'Fire' }, { value: 'ice', label: 'Ice' },
          { value: 'lightning', label: 'Lightning' }, { value: 'heal', label: 'Heal' },
        ],
      },
      intensity: { type: 'range', value: 50, label: 'Intensity', min: 10, max: 100 },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const effect = (params['effect'] as string) ?? 'fire';
    const intensity = ((params['intensity'] as number) ?? 50) / 100;
    const ramp = RAMPS[effect] ?? RAMPS['fire']!;
    const cx = Math.floor(w / 2);
    const cy = Math.floor(h / 2);

    if (effect === 'lightning') {
      // Zigzag bolt from top to bottom
      let x = cx;
      for (let y = 2; y < h - 2; y++) {
        x += rng.range(-2, 2);
        x = Math.max(2, Math.min(w - 3, x));
        const c = ramp[rng.range(0, ramp.length - 1)]!;
        layer.setPixel(x, y, c);
        layer.setPixel(x - 1, y, ramp[0]!);
        layer.setPixel(x + 1, y, ramp[0]!);
        // Branch
        if (rng.range(0, 5) === 0) {
          const bx = x + rng.pick([-3, 3]);
          layer.setPixel(bx, y, ramp[1]!);
          layer.setPixel(bx, y + 1, ramp[2]!);
        }
      }
    } else {
      // Particle system for fire/ice/heal
      const count = Math.floor(30 * intensity);
      for (let i = 0; i < count; i++) {
        const px = cx + rng.range(-Math.floor(w * 0.3), Math.floor(w * 0.3));
        const py = cy + rng.range(-Math.floor(h * 0.3), Math.floor(h * 0.3));
        const dist = Math.sqrt((px - cx) ** 2 + (py - cy) ** 2);
        const maxDist = Math.floor(w * 0.35);
        const rampIdx = Math.min(ramp.length - 1, Math.floor((dist / maxDist) * ramp.length));
        layer.setPixel(px, py, ramp[rampIdx]!);
        // Glow (adjacent pixels)
        if (rng.range(0, 2) === 0) {
          layer.setPixel(px + rng.range(-1, 1), py + rng.range(-1, 1), ramp[Math.min(rampIdx + 1, ramp.length - 1)]!);
        }
      }
    }

    // Aura ring (outer glow)
    const auraR = Math.floor(Math.min(w, h) * 0.35 * intensity);
    for (let a = 0; a < 20; a++) {
      const angle = rng.next() * Math.PI * 2;
      const r = auraR + rng.range(-2, 2);
      layer.setPixel(cx + Math.round(Math.cos(angle) * r), cy + Math.round(Math.sin(angle) * r), ramp[0]!);
    }

    ctx.commitLayer(this.postProcess(layer, params, { shading: false, outline: false }));
  }
}
