import { describe, it, expect } from 'vitest';
import { aggregate } from './aggregator.js';
import type { SpriteAnalysis, CategoryRules } from './analyzers/types.js';

describe('Aggregator', () => {
  const samples: SpriteAnalysis[] = [
    { aspectRatio: 0.3, centerOfMassX: 0.5, centerOfMassY: 0.4, fillRatio: 0.15,
      brightnessHistogram: [], highlightX: 0.4, highlightY: 0.2,
      dominantHues: [210, 35], saturation: 0.4, contrast: 2.5, parts: { blade: { heightRatio: 0.6, widthRatio: 0.15 } } },
    { aspectRatio: 0.2, centerOfMassX: 0.5, centerOfMassY: 0.35, fillRatio: 0.12,
      brightnessHistogram: [], highlightX: 0.45, highlightY: 0.25,
      dominantHues: [210, 40], saturation: 0.5, contrast: 3.0, parts: { blade: { heightRatio: 0.65, widthRatio: 0.12 } } },
  ];

  it('computes mean and std for silhouette', () => {
    const result = aggregate('weapon', samples);
    expect(result.silhouette.aspectRatio.mean).toBeCloseTo(0.25, 1);
    expect(result.silhouette.aspectRatio.std).toBeGreaterThan(0);
  });

  it('sets sample count', () => {
    const result = aggregate('weapon', samples);
    expect(result.sampleCount).toBe(2);
  });

  it('aggregates structure parts', () => {
    const result = aggregate('weapon', samples);
    expect(result.structure.parts['blade']).toBeDefined();
    expect(result.structure.parts['blade']!.heightRatio).toBeCloseTo(0.625, 1);
  });

  it('includes resolution configs', () => {
    const result = aggregate('weapon', samples);
    expect(result.resolutions['16']).toBeDefined();
    expect(result.resolutions['32']).toBeDefined();
    expect(result.resolutions['64']).toBeDefined();
  });
});
