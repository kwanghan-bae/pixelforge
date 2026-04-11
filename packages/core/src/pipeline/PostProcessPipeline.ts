import type { ILayer } from '../types/layer.js';
import type { PipelineEffect, PostProcessConfig } from './types.js';

const EFFECT_CONFIG_MAP: Record<string, keyof PostProcessConfig> = {
  shading: 'shading',
  outline: 'outline',
  ao: 'ao',
  dithering: 'dithering',
  highlights: 'highlights',
};

export class PostProcessPipeline {
  private effects: PipelineEffect[];

  constructor(effects: PipelineEffect[]) {
    this.effects = effects;
  }

  apply(layer: ILayer, config: PostProcessConfig): ILayer {
    let result = layer;
    for (const effect of this.effects) {
      const configKey = EFFECT_CONFIG_MAP[effect.name];
      if (configKey !== undefined && config[configKey] === false) continue;
      result = effect.process(result, config.palette, config);
    }
    return result;
  }
}
