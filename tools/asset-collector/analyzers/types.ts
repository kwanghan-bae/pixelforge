export interface SpriteData {
  width: number;
  height: number;
  /** RGBA pixel buffer (width * height * 4 bytes) */
  pixels: Uint8Array;
  category: string;
}

export interface SilhouetteRules {
  aspectRatio: { mean: number; std: number };
  centerOfMass: { x: number; y: number };
  fillRatio: { mean: number; std: number };
}

export interface ShadingRules {
  highlightPosition: { x: number; y: number };
  shadowDirection: string;
  brightnessSteps: number;
  edgeDarkenRatio: number;
}

export interface ColorRules {
  dominantHues: number[];
  saturationRange: [number, number];
  contrastRatio: number;
  paletteClusterCount: number;
}

export interface PartInfo {
  heightRatio: number;
  widthRatio: number;
}

export interface StructureRules {
  parts: Record<string, PartInfo>;
}

export interface ResolutionConfig {
  minPartWidth: number;
  outlineWidth: number;
}

export interface CategoryRules {
  category: string;
  sampleCount: number;
  silhouette: SilhouetteRules;
  shading: ShadingRules;
  color: ColorRules;
  structure: StructureRules;
  resolutions: Record<string, ResolutionConfig>;
}

/** Single-sprite analysis result (before aggregation) */
export interface SpriteAnalysis {
  aspectRatio: number;
  centerOfMassX: number;
  centerOfMassY: number;
  fillRatio: number;
  brightnessHistogram: number[];
  highlightX: number;
  highlightY: number;
  dominantHues: number[];
  saturation: number;
  contrast: number;
  parts: Record<string, PartInfo>;
}
