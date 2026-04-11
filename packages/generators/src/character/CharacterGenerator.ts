// packages/generators/src/character/CharacterGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

const SKIN_TONES = [52, 53, 54, 55, 56];
const HAIR_COLORS = [1, 57, 58, 55, 9];
const SHIRT_COLORS = [68, 69, 40, 52, 9, 4];

export class CharacterGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_character', name: 'generators.character', category: 'CHARACTER', icon: '🧑',
  };

  getSchema(): ParamSchema {
    return {
      bodyType: {
        type: 'select', value: 'medium', label: 'Body',
        options: [
          { value: 'small', label: 'Small' },
          { value: 'medium', label: 'Medium' },
          { value: 'large', label: 'Large' },
        ],
      },
      hairStyle: {
        type: 'select', value: 'short', label: 'Hair',
        options: [
          { value: 'short', label: 'Short' },
          { value: 'long', label: 'Long' },
          { value: 'bald', label: 'Bald' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const cx = Math.floor(w / 2);
    const bodyType = (params['bodyType'] as string) ?? 'medium';
    const hairStyle = (params['hairStyle'] as string) ?? 'short';

    const skin = rng.pick(SKIN_TONES);
    const hair = rng.pick(HAIR_COLORS);
    const shirt = rng.pick(SHIRT_COLORS);
    const pants = rng.range(1, 6);
    const shoes = 1;

    const scale = bodyType === 'large' ? 1.3 : bodyType === 'small' ? 0.7 : 1.0;
    const s = (v: number) => Math.round(v * scale);

    // Head (4x4)
    const headY = Math.floor(h * 0.25);
    layer.drawRect(cx - s(2), headY, s(4), s(4), skin);
    // Eyes
    layer.setPixel(cx - 1, headY + s(1), 1);
    layer.setPixel(cx + 1, headY + s(1), 1);

    // Hair
    if (hairStyle !== 'bald') {
      layer.drawRect(cx - s(2), headY - 1, s(4), 1, hair);
      if (hairStyle === 'long') {
        layer.drawRect(cx - s(2) - 1, headY, 1, s(4), hair);
        layer.drawRect(cx + s(2), headY, 1, s(4), hair);
      }
    }

    // Body/Torso
    const bodyY = headY + s(4);
    const bodyH = s(6);
    layer.drawRect(cx - s(3), bodyY, s(6), bodyH, shirt);

    // Arms
    layer.drawRect(cx - s(3) - 1, bodyY, 1, s(5), skin);
    layer.drawRect(cx + s(3), bodyY, 1, s(5), skin);

    // Legs
    const legY = bodyY + bodyH;
    const legH = s(5);
    layer.drawRect(cx - s(2), legY, s(2), legH, pants);
    layer.drawRect(cx, legY, s(2), legH, pants);

    // Shoes
    layer.drawRect(cx - s(2), legY + legH, s(2), 1, shoes);
    layer.drawRect(cx, legY + legH, s(2), 1, shoes);

    ctx.commitLayer(this.postProcess(layer, params));
  }
}
