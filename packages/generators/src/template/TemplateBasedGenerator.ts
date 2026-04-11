// packages/generators/src/template/TemplateBasedGenerator.ts
import type {
  GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG,
  GeneratorCategory,
} from '@pixelforge/core';
import { VariationEngine } from '@pixelforge/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

interface TemplateData {
  id: string;
  pixels: Uint8Array<ArrayBuffer>;
  size: number;
}

const CATEGORY_ICONS: Record<string, string> = {
  weapon: '⚔️', building: '🏰', terrain: '🏞️', nature: '🌲',
  character: '🧑', creature: '🐉', armor: '🛡️', item: '🧪',
  vfx: '✨', ui: '🖼️', equipment: '💍', props: '🪣',
};

export class TemplateBasedGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta;
  private templates: TemplateData[];

  constructor(category: string, categoryEnum: GeneratorCategory, templates: TemplateData[]) {
    super();
    this.meta = {
      id: `gen_${category}`,
      name: `generators.${category}`,
      category: categoryEnum,
      icon: CATEGORY_ICONS[category] ?? '📦',
    };
    this.templates = templates;
  }

  getSchema(): ParamSchema {
    return {
      seed: { type: 'number', value: 42, label: 'Seed', min: 1, max: 99999 },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    if (this.templates.length === 0) return;

    // Pick a template based on seed
    const templateIdx = rng.range(0, this.templates.length - 1);
    const template = this.templates[templateIdx]!;

    // Apply random variation
    const varied = VariationEngine.randomVariation(
      template.pixels, template.size, template.size, rng,
    );

    // Create layer and copy pixels
    const layer = ctx.createLayer();
    const scale = Math.floor(ctx.width / template.size);
    const offsetX = Math.floor((ctx.width - template.size * scale) / 2);
    const offsetY = Math.floor((ctx.height - template.size * scale) / 2);

    if (scale <= 1) {
      // Direct copy (same size or smaller)
      for (let y = 0; y < template.size && y < ctx.height; y++) {
        for (let x = 0; x < template.size && x < ctx.width; x++) {
          const px = varied[y * template.size + x] ?? 0;
          if (px !== 0) layer.setPixel(x + offsetX, y + offsetY, px);
        }
      }
    } else {
      // Scale up with nearest-neighbor
      for (let y = 0; y < template.size; y++) {
        for (let x = 0; x < template.size; x++) {
          const px = varied[y * template.size + x] ?? 0;
          if (px === 0) continue;
          for (let sy = 0; sy < scale; sy++) {
            for (let sx = 0; sx < scale; sx++) {
              layer.setPixel(offsetX + x * scale + sx, offsetY + y * scale + sy, px);
            }
          }
        }
      }
    }

    // Apply PostProcess
    ctx.commitLayer(this.postProcess(layer, params));
  }
}
