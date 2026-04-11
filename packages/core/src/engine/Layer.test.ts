import { describe, it, expect } from 'vitest';
import { Layer } from './Layer.js';

describe('Layer', () => {
  describe('constructor', () => {
    it('creates a buffer of width * height', () => {
      const layer = new Layer(8, 8);
      expect(layer.buffer.length).toBe(64);
      expect(layer.width).toBe(8);
      expect(layer.height).toBe(8);
    });
    it('initializes all pixels to 0', () => {
      const layer = new Layer(4, 4);
      expect(layer.buffer.every((v) => v === 0)).toBe(true);
    });
  });

  describe('setPixel / getPixel', () => {
    it('sets and gets a pixel value', () => {
      const layer = new Layer(8, 8);
      layer.setPixel(3, 4, 0x0a);
      expect(layer.getPixel(3, 4)).toBe(0x0a);
    });
    it('ignores out-of-bounds setPixel', () => {
      const layer = new Layer(8, 8);
      layer.setPixel(-1, 0, 5);
      layer.setPixel(8, 0, 5);
      layer.setPixel(0, -1, 5);
      layer.setPixel(0, 8, 5);
      expect(layer.buffer.every((v) => v === 0)).toBe(true);
    });
    it('returns 0 for out-of-bounds getPixel', () => {
      const layer = new Layer(8, 8);
      expect(layer.getPixel(-1, 0)).toBe(0);
      expect(layer.getPixel(8, 0)).toBe(0);
    });
  });

  describe('merge', () => {
    it('overlays non-transparent pixels', () => {
      const base = new Layer(4, 4);
      base.fill(1);
      const top = new Layer(4, 4);
      top.setPixel(2, 2, 5);
      base.merge(top);
      expect(base.getPixel(2, 2)).toBe(5);
      expect(base.getPixel(0, 0)).toBe(1);
    });
    it('merges with offset', () => {
      const base = new Layer(8, 8);
      const top = new Layer(2, 2);
      top.fill(3);
      base.merge(top, 3, 3);
      expect(base.getPixel(3, 3)).toBe(3);
      expect(base.getPixel(4, 4)).toBe(3);
      expect(base.getPixel(2, 2)).toBe(0);
      expect(base.getPixel(5, 5)).toBe(0);
    });
    it('clips at boundaries', () => {
      const base = new Layer(4, 4);
      const top = new Layer(4, 4);
      top.fill(7);
      base.merge(top, 2, 2);
      expect(base.getPixel(3, 3)).toBe(7);
      expect(base.getPixel(1, 1)).toBe(0);
    });
  });

  describe('fill', () => {
    it('fills entire buffer', () => {
      const layer = new Layer(4, 4);
      layer.fill(0x0f);
      expect(layer.buffer.every((v) => v === 0x0f)).toBe(true);
    });
  });

  describe('clone', () => {
    it('produces independent copy', () => {
      const layer = new Layer(4, 4);
      layer.setPixel(1, 1, 10);
      const cloned = layer.clone();
      expect(cloned.getPixel(1, 1)).toBe(10);
      cloned.setPixel(1, 1, 20);
      expect(layer.getPixel(1, 1)).toBe(10);
    });
  });

  describe('applyMask', () => {
    it('clears pixels where mask is transparent', () => {
      const layer = new Layer(4, 4);
      layer.fill(5);
      const mask = new Layer(4, 4);
      mask.setPixel(0, 0, 1);
      mask.setPixel(1, 1, 1);
      layer.applyMask(mask);
      expect(layer.getPixel(0, 0)).toBe(5);
      expect(layer.getPixel(1, 1)).toBe(5);
      expect(layer.getPixel(2, 2)).toBe(0);
    });
  });

  describe('drawRect', () => {
    it('fills rectangular region', () => {
      const layer = new Layer(8, 8);
      layer.drawRect(2, 2, 3, 3, 4);
      expect(layer.getPixel(2, 2)).toBe(4);
      expect(layer.getPixel(4, 4)).toBe(4);
      expect(layer.getPixel(1, 1)).toBe(0);
      expect(layer.getPixel(5, 5)).toBe(0);
    });
    it('clips at boundaries', () => {
      const layer = new Layer(4, 4);
      layer.drawRect(-1, -1, 6, 6, 2);
      expect(layer.getPixel(0, 0)).toBe(2);
      expect(layer.getPixel(3, 3)).toBe(2);
    });
  });

  describe('drawLine', () => {
    it('draws a horizontal line', () => {
      const layer = new Layer(8, 8);
      layer.drawLine(1, 3, 6, 3, 5);
      for (let x = 1; x <= 6; x++) expect(layer.getPixel(x, 3)).toBe(5);
      expect(layer.getPixel(0, 3)).toBe(0);
    });
    it('draws a vertical line', () => {
      const layer = new Layer(8, 8);
      layer.drawLine(3, 1, 3, 6, 5);
      for (let y = 1; y <= 6; y++) expect(layer.getPixel(3, y)).toBe(5);
    });
  });

  describe('drawCircle', () => {
    it('draws filled circle', () => {
      const layer = new Layer(16, 16);
      layer.drawCircle(8, 8, 3, 5, true);
      expect(layer.getPixel(8, 8)).toBe(5);
      expect(layer.buffer.filter((v) => v !== 0).length).toBeGreaterThan(20);
    });
    it('draws unfilled ring', () => {
      const layer = new Layer(16, 16);
      layer.drawCircle(8, 8, 4, 5, false);
      expect(layer.getPixel(8, 8)).toBe(0);
      expect(layer.buffer.filter((v) => v !== 0).length).toBeGreaterThan(10);
    });
  });
});
