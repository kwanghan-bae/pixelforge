import type { SpriteAnalysis, CategoryRules, PartInfo } from './analyzers/types.js';

function mean(arr: number[]): number {
  if (arr.length === 0) return 0;
  return arr.reduce((s, v) => s + v, 0) / arr.length;
}

function std(arr: number[]): number {
  if (arr.length < 2) return 0;
  const m = mean(arr);
  return Math.sqrt(arr.reduce((s, v) => s + (v - m) ** 2, 0) / (arr.length - 1));
}

function topN(arr: number[], n: number): number[] {
  const freq = new Map<number, number>();
  for (const v of arr) freq.set(v, (freq.get(v) ?? 0) + 1);
  return [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(e => e[0]);
}

function avgParts(samples: SpriteAnalysis[]): Record<string, PartInfo> {
  const partSums = new Map<string, { hSum: number; wSum: number; count: number }>();
  for (const s of samples) {
    for (const [name, info] of Object.entries(s.parts)) {
      const existing = partSums.get(name) ?? { hSum: 0, wSum: 0, count: 0 };
      existing.hSum += info.heightRatio;
      existing.wSum += info.widthRatio;
      existing.count++;
      partSums.set(name, existing);
    }
  }
  const result: Record<string, PartInfo> = {};
  for (const [name, { hSum, wSum, count }] of partSums) {
    result[name] = { heightRatio: hSum / count, widthRatio: wSum / count };
  }
  return result;
}

export function aggregate(category: string, samples: SpriteAnalysis[]): CategoryRules {
  const allHues = samples.flatMap(s => s.dominantHues);

  return {
    category,
    sampleCount: samples.length,
    silhouette: {
      aspectRatio: { mean: mean(samples.map(s => s.aspectRatio)), std: std(samples.map(s => s.aspectRatio)) },
      centerOfMass: { x: mean(samples.map(s => s.centerOfMassX)), y: mean(samples.map(s => s.centerOfMassY)) },
      fillRatio: { mean: mean(samples.map(s => s.fillRatio)), std: std(samples.map(s => s.fillRatio)) },
    },
    shading: {
      highlightPosition: { x: mean(samples.map(s => s.highlightX)), y: mean(samples.map(s => s.highlightY)) },
      shadowDirection: 'bottom-right',
      brightnessSteps: Math.round(mean(samples.map(s => s.brightnessHistogram?.length ?? 3))),
      edgeDarkenRatio: 0.7,
    },
    color: {
      dominantHues: topN(allHues, 5),
      saturationRange: [
        Math.min(...samples.map(s => s.saturation)),
        Math.max(...samples.map(s => s.saturation)),
      ],
      contrastRatio: mean(samples.map(s => s.contrast)),
      paletteClusterCount: Math.round(mean(samples.map(s => Object.keys(s.parts).length + 3))),
    },
    structure: { parts: avgParts(samples) },
    resolutions: {
      '16': { minPartWidth: 1, outlineWidth: 0 },
      '32': { minPartWidth: 2, outlineWidth: 1 },
      '64': { minPartWidth: 3, outlineWidth: 1 },
    },
  };
}
