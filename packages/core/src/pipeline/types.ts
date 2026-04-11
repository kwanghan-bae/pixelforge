import type { ILayer } from '../types/layer.js';
import type { IPalette } from '../types/palette.js';

export interface PostProcessConfig {
  shading?: boolean;
  outline?: boolean;
  ao?: boolean;
  dithering?: boolean;
  highlights?: boolean;
  lightDirection?: 'top-left' | 'top-center';
  palette: IPalette;
}

export interface PipelineEffect {
  name: string;
  process(layer: ILayer, palette: IPalette, config: PostProcessConfig): ILayer;
}
