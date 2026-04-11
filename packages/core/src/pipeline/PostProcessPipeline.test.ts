import { describe, it, expect } from 'vitest';
import { Layer } from '../engine/Layer.js';
import { PaletteManager } from '../palette/PaletteManager.js';
import { PostProcessPipeline } from './PostProcessPipeline.js';
import type { PipelineEffect } from './types.js';

describe('PostProcessPipeline', () => {
  const palette = new PaletteManager();

  it('applies effects in order', () => {
    const order: string[] = [];
    const mockEffect = (name: string): PipelineEffect => ({
      name,
      process(layer) { order.push(name); return layer; },
    });
    const pipeline = new PostProcessPipeline([mockEffect('a'), mockEffect('b'), mockEffect('c')]);
    const layer = new Layer(4, 4);
    layer.fill(5);
    pipeline.apply(layer, { palette });
    expect(order).toEqual(['a', 'b', 'c']);
  });

  it('returns processed layer', () => {
    const flipEffect: PipelineEffect = {
      name: 'flip',
      process(layer) {
        const clone = new Layer(layer.width, layer.height);
        clone.buffer.set(layer.buffer);
        clone.setPixel(0, 0, 99);
        return clone;
      },
    };
    const pipeline = new PostProcessPipeline([flipEffect]);
    const layer = new Layer(4, 4);
    const result = pipeline.apply(layer, { palette });
    expect(result.getPixel(0, 0)).toBe(99);
  });

  it('skips disabled effects', () => {
    const called: string[] = [];
    const pipeline = new PostProcessPipeline([
      { name: 'shading', process(l) { called.push('shading'); return l; } },
      { name: 'outline', process(l) { called.push('outline'); return l; } },
    ]);
    const layer = new Layer(4, 4);
    layer.fill(1);
    pipeline.apply(layer, { palette, shading: false, outline: true });
    expect(called).toEqual(['outline']);
  });
});
