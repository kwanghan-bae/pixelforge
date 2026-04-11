import { describe, it, expect } from 'vitest';
import { MockRenderContext } from './MockRenderContext.js';

describe('MockRenderContext', () => {
  it('creates with given dimensions', () => {
    const ctx = new MockRenderContext(64, 64);
    expect(ctx.width).toBe(64);
    expect(ctx.height).toBe(64);
  });

  it('createLayer returns matching dimensions', () => {
    const ctx = new MockRenderContext(32, 32);
    const layer = ctx.createLayer();
    expect(layer.width).toBe(32);
    expect(layer.height).toBe(32);
  });

  it('commitLayer composites onto output', () => {
    const ctx = new MockRenderContext(8, 8);
    const layer = ctx.createLayer();
    layer.setPixel(4, 4, 5);
    ctx.commitLayer(layer);
    expect(ctx.getComposited().getPixel(4, 4)).toBe(5);
  });

  it('commitLayer supports offset', () => {
    const ctx = new MockRenderContext(16, 16);
    const layer = ctx.createLayer();
    layer.setPixel(0, 0, 3);
    ctx.commitLayer(layer, { x: 5, y: 5 });
    expect(ctx.getComposited().getPixel(5, 5)).toBe(3);
    expect(ctx.getComposited().getPixel(0, 0)).toBe(0);
  });

  it('clear resets all pixels', () => {
    const ctx = new MockRenderContext(8, 8);
    const layer = ctx.createLayer();
    layer.fill(1);
    ctx.commitLayer(layer);
    ctx.clear();
    expect(ctx.getNonTransparentPixelCount()).toBe(0);
  });

  it('getNonTransparentPixelCount counts correctly', () => {
    const ctx = new MockRenderContext(4, 4);
    const layer = ctx.createLayer();
    layer.setPixel(0, 0, 1);
    layer.setPixel(1, 1, 2);
    layer.setPixel(2, 2, 3);
    ctx.commitLayer(layer);
    expect(ctx.getNonTransparentPixelCount()).toBe(3);
  });

  it('toImageData returns RGBA data', () => {
    const ctx = new MockRenderContext(2, 2);
    const imgData = ctx.toImageData();
    expect(imgData.width).toBe(2);
    expect(imgData.height).toBe(2);
    expect(imgData.data.length).toBe(16);
  });

  it('toBuffer returns raw buffer', () => {
    const ctx = new MockRenderContext(4, 4);
    expect(ctx.toBuffer().length).toBe(16);
  });
});
