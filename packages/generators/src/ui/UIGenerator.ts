// packages/generators/src/ui/UIGenerator.ts
import type { GeneratorMeta, ParamSchema, ParamValues, IRenderContext, IRNG } from '@pixelforge/core';
import { BaseGenerator } from '../base/BaseGenerator.js';

export class UIGenerator extends BaseGenerator {
  readonly meta: GeneratorMeta = {
    id: 'gen_ui', name: 'generators.ui', category: 'UI', icon: '🖼️',
  };

  getSchema(): ParamSchema {
    return {
      element: {
        type: 'select', value: 'button', label: 'Element',
        options: [
          { value: 'button', label: 'Button' }, { value: 'frame', label: 'Frame' },
          { value: 'healthbar', label: 'Health Bar' }, { value: 'icon_border', label: 'Icon Border' },
        ],
      },
      seed: { type: 'number', value: 42, label: 'Seed' },
    };
  }

  async generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void> {
    const layer = ctx.createLayer();
    const w = ctx.width;
    const h = ctx.height;
    const element = (params['element'] as string) ?? 'button';

    const bgColor = rng.range(6, 8);
    const borderColor = rng.range(1, 3);
    const highlightColor = 8;
    const accentColor = rng.pick([9, 40, 68, 55]);

    if (element === 'button') {
      const bw = Math.floor(w * 0.7);
      const bh = Math.floor(h * 0.3);
      const x0 = Math.floor((w - bw) / 2);
      const y0 = Math.floor((h - bh) / 2);
      // Body
      layer.drawRect(x0, y0, bw, bh, bgColor);
      // Border
      layer.drawRect(x0, y0, bw, 1, highlightColor);
      layer.drawRect(x0, y0 + bh - 1, bw, 1, borderColor);
      layer.drawRect(x0, y0, 1, bh, highlightColor);
      layer.drawRect(x0 + bw - 1, y0, 1, bh, borderColor);
      // Center dot (simulating text)
      layer.setPixel(Math.floor(w / 2), Math.floor(h / 2), 1);
    } else if (element === 'frame') {
      const margin = 4;
      // Outer border
      layer.drawRect(margin, margin, w - margin * 2, 2, borderColor);
      layer.drawRect(margin, h - margin - 2, w - margin * 2, 2, borderColor);
      layer.drawRect(margin, margin, 2, h - margin * 2, borderColor);
      layer.drawRect(w - margin - 2, margin, 2, h - margin * 2, borderColor);
      // Corner decorations
      for (const [cx, cy] of [[margin, margin], [w - margin - 3, margin], [margin, h - margin - 3], [w - margin - 3, h - margin - 3]]) {
        layer.drawRect(cx!, cy!, 3, 3, accentColor);
      }
      // Inner fill (semi-transparent bg)
      layer.drawRect(margin + 3, margin + 3, w - margin * 2 - 6, h - margin * 2 - 6, bgColor);
    } else if (element === 'healthbar') {
      const barW = Math.floor(w * 0.8);
      const barH = Math.floor(h * 0.15);
      const x0 = Math.floor((w - barW) / 2);
      const y0 = Math.floor((h - barH) / 2);
      // Background
      layer.drawRect(x0, y0, barW, barH, 1);
      // Fill (random health amount)
      const fillPct = rng.range(20, 100) / 100;
      const fillW = Math.floor(barW * fillPct);
      const fillColor = fillPct > 0.5 ? 40 : fillPct > 0.25 ? 55 : 9;
      layer.drawRect(x0, y0, fillW, barH, fillColor);
      // Border
      layer.drawRect(x0, y0, barW, 1, borderColor);
      layer.drawRect(x0, y0 + barH - 1, barW, 1, borderColor);
    } else {
      // Icon border (square frame)
      const size = Math.min(w, h) - 8;
      const x0 = Math.floor((w - size) / 2);
      const y0 = Math.floor((h - size) / 2);
      // Outer
      layer.drawRect(x0, y0, size, size, bgColor);
      // Border
      layer.drawRect(x0, y0, size, 1, highlightColor);
      layer.drawRect(x0, y0 + size - 1, size, 1, borderColor);
      layer.drawRect(x0, y0, 1, size, highlightColor);
      layer.drawRect(x0 + size - 1, y0, 1, size, borderColor);
      // Inner
      layer.drawRect(x0 + 2, y0 + 2, size - 4, size - 4, rng.range(1, 3));
    }

    ctx.commitLayer(this.postProcess(layer, params, { ao: false }));
  }
}
