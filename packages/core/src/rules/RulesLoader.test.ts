import { describe, it, expect } from 'vitest';
import { RulesLoader } from './RulesLoader.js';
import type { CategoryRules } from './RulesLoader.js';

const mockRules: CategoryRules = {
  category: 'weapon',
  sampleCount: 10,
  silhouette: { aspectRatio: { mean: 0.25, std: 0.08 }, centerOfMass: { x: 0.5, y: 0.4 }, fillRatio: { mean: 0.15, std: 0.05 } },
  shading: { highlightPosition: { x: 0.45, y: 0.2 }, shadowDirection: 'bottom-right', brightnessSteps: 3, edgeDarkenRatio: 0.7 },
  color: { dominantHues: [210, 35], saturationRange: [0.2, 0.6], contrastRatio: 2.8, paletteClusterCount: 5 },
  structure: { parts: { blade: { heightRatio: 0.6, widthRatio: 0.15 } } },
  resolutions: { '16': { minPartWidth: 1, outlineWidth: 0 }, '32': { minPartWidth: 2, outlineWidth: 1 }, '64': { minPartWidth: 3, outlineWidth: 1 } },
};

describe('RulesLoader', () => {
  it('returns defaults when no rules loaded', () => {
    const loader = new RulesLoader();
    const rules = loader.get('weapon');
    expect(rules.category).toBe('weapon');
    expect(rules.sampleCount).toBe(0);
  });

  it('returns loaded rules', () => {
    const loader = new RulesLoader();
    loader.load('weapon', mockRules);
    const rules = loader.get('weapon');
    expect(rules.sampleCount).toBe(10);
    expect(rules.structure.parts['blade']!.heightRatio).toBe(0.6);
  });

  it('getPartRatio returns value with rng variation', () => {
    const loader = new RulesLoader();
    loader.load('weapon', mockRules);
    const ratio = loader.getPartRatio('weapon', 'blade', 'heightRatio');
    expect(ratio).toBeCloseTo(0.6, 0);
  });
});
