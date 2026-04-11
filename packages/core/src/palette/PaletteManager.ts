import type { IPalette, RGB } from '../types/palette.js';
import { HexCodec } from '../engine/HexCodec.js';
import { createEasternPalette } from './EasternPalette.js';

type PaletteChangeListener = (colors: ReadonlyArray<string | null>) => void;

export class PaletteManager implements IPalette {
  private presets = new Map<string, (string | null)[]>();
  private currentColors: (string | null)[];
  private listeners: PaletteChangeListener[] = [];
  private rgbCache = new Map<number, RGB>();

  constructor() {
    this.currentColors = createEasternPalette();
  }

  getColors(): ReadonlyArray<string | null> {
    return this.currentColors;
  }

  registerPreset(name: string, palette: (string | null)[]): void {
    this.presets.set(name, palette);
  }

  getPresets(): string[] {
    return [...this.presets.keys()];
  }

  setPalette(name: string): void {
    const preset = this.presets.get(name);
    if (preset) {
      this.currentColors = preset;
      this.rgbCache.clear();
      this.notify();
    }
  }

  toRgb(index: number): RGB {
    const cached = this.rgbCache.get(index);
    if (cached) return cached;
    const hex = this.currentColors[index];
    const rgb = hex ? HexCodec.hexToRgb(hex) : { r: 0, g: 0, b: 0 };
    this.rgbCache.set(index, rgb);
    return rgb;
  }

  findNearest(r: number, g: number, b: number): number {
    let minDist = Infinity;
    let index = 1;
    for (let i = 1; i < this.currentColors.length; i++) {
      const hex = this.currentColors[i];
      if (!hex) continue;
      const c = this.toRgb(i);
      const dist = (c.r - r) ** 2 + (c.g - g) ** 2 + (c.b - b) ** 2;
      if (dist < minDist) { minDist = dist; index = i; }
    }
    return index;
  }

  subscribe(callback: PaletteChangeListener): () => void {
    this.listeners.push(callback);
    return () => {
      const idx = this.listeners.indexOf(callback);
      if (idx >= 0) this.listeners.splice(idx, 1);
    };
  }

  private notify(): void {
    for (const fn of this.listeners) {
      fn(this.currentColors);
    }
  }
}
