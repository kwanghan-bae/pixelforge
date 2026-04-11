import { describe, it, expect } from 'vitest';
import { Layer } from './Layer.js';
import { LayerEffects } from './LayerEffects.js';
import { RNG } from './RNG.js';
import { PIXEL_COLORS, WEATHER_TYPE } from '../types/constants.js';

describe('LayerEffects', () => {
  describe('applyBleed', () => {
    it('adds bleed pixels around non-transparent pixels', () => {
      const layer = new Layer(8, 8);
      layer.setPixel(4, 4, 1);
      LayerEffects.applyBleed(layer, new RNG(42), 1.0, PIXEL_COLORS.INK_BLEED);
      const neighbors = [
        layer.getPixel(3, 4), layer.getPixel(5, 4),
        layer.getPixel(4, 3), layer.getPixel(4, 5),
      ];
      expect(neighbors.some((v) => v === PIXEL_COLORS.INK_BLEED)).toBe(true);
    });
    it('does not modify transparent-only layers', () => {
      const layer = new Layer(4, 4);
      const before = new Uint8Array(layer.buffer);
      LayerEffects.applyBleed(layer, new RNG(42), 1.0, PIXEL_COLORS.INK_BLEED);
      expect(layer.buffer).toEqual(before);
    });
  });

  describe('drawSumiLine', () => {
    it('draws pixels along path', () => {
      const layer = new Layer(16, 16);
      LayerEffects.drawSumiLine(layer, new RNG(42), 0, 0, 15, 0, 1, 0);
      let count = 0;
      for (let x = 0; x < 16; x++) { if (layer.getPixel(x, 0) !== 0) count++; }
      expect(count).toBe(16);
    });
  });

  describe('applyWeather', () => {
    it('adds rain particles', () => {
      const layer = new Layer(32, 32);
      layer.fill(1);
      LayerEffects.applyWeather(layer, WEATHER_TYPE.RAIN, 500, new RNG(42));
      expect(layer.buffer.filter((v) => v === PIXEL_COLORS.RAIN_SNOW).length).toBeGreaterThan(0);
    });
    it('does nothing for NONE', () => {
      const layer = new Layer(8, 8);
      layer.fill(1);
      const before = new Uint8Array(layer.buffer);
      LayerEffects.applyWeather(layer, WEATHER_TYPE.NONE, 500, new RNG(1));
      expect(layer.buffer).toEqual(before);
    });
  });

  describe('applyPaperTexture', () => {
    it('modifies some pixels', () => {
      const layer = new Layer(16, 16);
      layer.fill(5);
      LayerEffects.applyPaperTexture(layer, new RNG(42), 1.0);
      expect(layer.buffer.filter((v) => v !== 5 && v !== 0).length).toBeGreaterThan(0);
    });
  });
});
