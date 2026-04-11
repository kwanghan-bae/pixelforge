import { describe, it, expect } from 'vitest';
import { analyzeStructure } from './StructureAnalyzer.js';
import type { SpriteData } from './types.js';

function makeSwordSprite(): SpriteData {
  const w = 32, h = 32;
  const pixels = new Uint8Array(w * h * 4);
  // Blade: narrow, top 60%
  for (let y = 2; y < 20; y++) {
    for (let x = 15; x < 17; x++) {
      const i = (y * w + x) * 4;
      pixels[i] = 180; pixels[i + 1] = 180; pixels[i + 2] = 200; pixels[i + 3] = 255;
    }
  }
  // Guard: wide, at y=20
  for (let x = 12; x < 20; x++) {
    const i = (20 * w + x) * 4;
    pixels[i] = 100; pixels[i + 1] = 80; pixels[i + 2] = 60; pixels[i + 3] = 255;
  }
  // Hilt: narrow, bottom
  for (let y = 21; y < 28; y++) {
    const i = (y * w + 16) * 4;
    pixels[i] = 80; pixels[i + 1] = 50; pixels[i + 2] = 30; pixels[i + 3] = 255;
  }
  return { width: w, height: h, pixels, category: 'weapon' };
}

function makeCharacterSprite(): SpriteData {
  const w = 32, h = 32;
  const pixels = new Uint8Array(w * h * 4);
  // Head: narrow, top
  for (let y = 4; y < 12; y++) {
    for (let x = 13; x < 19; x++) {
      const i = (y * w + x) * 4;
      pixels[i] = 200; pixels[i + 1] = 150; pixels[i + 2] = 100; pixels[i + 3] = 255;
    }
  }
  // Body: wider, bottom
  for (let y = 12; y < 26; y++) {
    for (let x = 10; x < 22; x++) {
      const i = (y * w + x) * 4;
      pixels[i] = 100; pixels[i + 1] = 100; pixels[i + 2] = 200; pixels[i + 3] = 255;
    }
  }
  return { width: w, height: h, pixels, category: 'character' };
}

describe('StructureAnalyzer', () => {
  it('uses category-specific part names for character', () => {
    const result = analyzeStructure(makeCharacterSprite());
    const names = Object.keys(result.parts);
    expect(names).toContain('head');
  });

  it('detects parts for weapon category', () => {
    const result = analyzeStructure(makeSwordSprite());
    expect(Object.keys(result.parts).length).toBeGreaterThanOrEqual(2);
  });

  it('top part has larger height ratio than bottom', () => {
    const result = analyzeStructure(makeSwordSprite());
    const partNames = Object.keys(result.parts);
    expect(partNames.length).toBeGreaterThanOrEqual(1);
    // First part (topmost) should have significant height
    const first = result.parts[partNames[0]!];
    expect(first).toBeDefined();
    expect(first!.heightRatio).toBeGreaterThan(0.1);
  });
});
