export interface CategoryRules {
  category: string;
  sampleCount: number;
  silhouette: { aspectRatio: { mean: number; std: number }; centerOfMass: { x: number; y: number }; fillRatio: { mean: number; std: number } };
  shading: { highlightPosition: { x: number; y: number }; shadowDirection: string; brightnessSteps: number; edgeDarkenRatio: number };
  color: { dominantHues: number[]; saturationRange: [number, number]; contrastRatio: number; paletteClusterCount: number };
  structure: { parts: Record<string, { heightRatio: number; widthRatio: number }> };
  resolutions: Record<string, { minPartWidth: number; outlineWidth: number }>;
}

function defaultRules(category: string): CategoryRules {
  return {
    category, sampleCount: 0,
    silhouette: { aspectRatio: { mean: 1, std: 0.2 }, centerOfMass: { x: 0.5, y: 0.5 }, fillRatio: { mean: 0.3, std: 0.1 } },
    shading: { highlightPosition: { x: 0.3, y: 0.2 }, shadowDirection: 'bottom-right', brightnessSteps: 3, edgeDarkenRatio: 0.7 },
    color: { dominantHues: [0], saturationRange: [0.3, 0.7], contrastRatio: 2.0, paletteClusterCount: 5 },
    structure: { parts: {} },
    resolutions: { '16': { minPartWidth: 1, outlineWidth: 0 }, '32': { minPartWidth: 2, outlineWidth: 1 }, '64': { minPartWidth: 3, outlineWidth: 1 } },
  };
}

export class RulesLoader {
  private cache = new Map<string, CategoryRules>();

  load(category: string, rules: CategoryRules): void {
    this.cache.set(category, rules);
  }

  get(category: string): CategoryRules {
    return this.cache.get(category) ?? defaultRules(category);
  }

  getPartRatio(category: string, partName: string, field: 'heightRatio' | 'widthRatio'): number {
    const rules = this.get(category);
    const part = rules.structure.parts[partName];
    return part ? part[field] : 0.3;
  }

  getResolution(category: string, size: number): { minPartWidth: number; outlineWidth: number } {
    const rules = this.get(category);
    return rules.resolutions[String(size)] ?? rules.resolutions['32'] ?? { minPartWidth: 2, outlineWidth: 1 };
  }
}
