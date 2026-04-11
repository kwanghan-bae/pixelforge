import type { ILayer } from '../types/layer.js';
import type { IRNG } from '../types/rng.js';
import { PIXEL_COLORS, WEATHER_TYPE, type WeatherType } from '../types/constants.js';

export class LayerEffects {
  static applyBleed(layer: ILayer, rng: IRNG, probability = 0.3, bleedColor = PIXEL_COLORS.INK_BLEED): ILayer {
    const newBuffer = new Uint8Array(layer.buffer);
    for (let y = 1; y < layer.height - 1; y++) {
      for (let x = 1; x < layer.width - 1; x++) {
        const idx = y * layer.width + x;
        if (layer.buffer[idx] !== 0 && rng.next() < probability) {
          const neighbors = [idx - 1, idx + 1, idx - layer.width, idx + layer.width];
          for (const n of neighbors) {
            if (newBuffer[n] === 0) newBuffer[n] = bleedColor;
          }
        }
      }
    }
    layer.buffer.set(newBuffer);
    return layer;
  }

  static applyWeather(layer: ILayer, type: WeatherType, intensity: number, rng: IRNG): ILayer {
    if (type === WEATHER_TYPE.NONE || intensity === 0) return layer;
    const count = Math.floor((layer.width * layer.height) * (intensity / 1000));
    if (type === WEATHER_TYPE.RAIN) {
      for (let i = 0; i < count; i++) {
        const x = rng.range(0, layer.width - 1);
        const y = rng.range(0, layer.height - 1);
        this.drawSumiLine(layer, rng, x, y, x - 1, y + 2, PIXEL_COLORS.RAIN_SNOW, 0);
      }
    } else if (type === WEATHER_TYPE.SNOW) {
      for (let i = 0; i < count * 2; i++) {
        layer.setPixel(rng.range(0, layer.width - 1), rng.range(0, layer.height - 1), PIXEL_COLORS.RAIN_SNOW);
      }
    }
    return layer;
  }

  static drawSumiLine(
    layer: ILayer, rng: IRNG, x0: number, y0: number, x1: number, y1: number,
    colorIndex: number, dryFactor = 0.2,
  ): ILayer {
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let cx = x0, cy = y0, step = 0;
    while (true) {
      if (rng.next() > (step / 50) * dryFactor) layer.setPixel(cx, cy, colorIndex);
      if (cx === x1 && cy === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; cx += sx; }
      if (e2 < dx) { err += dx; cy += sy; }
      step++;
    }
    return layer;
  }

  static drawCircle(
    layer: ILayer, cx: number, cy: number, radius: number,
    colorIndex: number, filled = false,
  ): ILayer {
    for (let y = -radius; y <= radius; y++) {
      for (let x = -radius; x <= radius; x++) {
        const d = Math.sqrt(x * x + y * y);
        if (filled ? d <= radius : Math.abs(d - radius) < 0.8) layer.setPixel(cx + x, cy + y, colorIndex);
      }
    }
    return layer;
  }

  static applyPaperTexture(layer: ILayer, rng: IRNG, intensity = 0.1): ILayer {
    for (let i = 0; i < layer.buffer.length; i++) {
      if (layer.buffer[i] !== 0 && rng.next() < intensity) {
        layer.buffer[i] = rng.next() > 0.5 ? PIXEL_COLORS.PAPER_NOISE_1 : PIXEL_COLORS.PAPER_NOISE_2;
      }
    }
    return layer;
  }

  static applyJitter(layer: ILayer, rng: IRNG, probability = 0.1): ILayer {
    for (let i = 0; i < layer.buffer.length; i++) {
      const val = layer.buffer[i] ?? 0;
      if (val !== 0 && rng.next() < probability) {
        const offsetX = rng.range(0, 2) - 1;
        const offsetY = rng.range(0, 2) - 1;
        const targetIdx = i + offsetY * layer.width + offsetX;
        if (targetIdx >= 0 && targetIdx < layer.buffer.length) {
          layer.buffer[targetIdx] = val;
        }
      }
    }
    return layer;
  }
}
