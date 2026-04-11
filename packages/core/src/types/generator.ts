import type { GeneratorCategory } from './constants.js';
import type { IRenderContext } from './renderer.js';
import type { IRNG } from './rng.js';

export interface GeneratorMeta {
  readonly id: string;
  readonly name: string;
  readonly category: GeneratorCategory;
  readonly icon: string;
}

export interface ParamDef {
  type: 'number' | 'select' | 'boolean' | 'range';
  value: number | string | boolean;
  label: string;
  options?: ReadonlyArray<{ value: string; label: string }>;
  min?: number;
  max?: number;
  step?: number;
}

export type ParamSchema = Record<string, ParamDef>;
export type ParamValues = Record<string, unknown>;

export interface IGenerator {
  readonly meta: GeneratorMeta;
  getSchema(): ParamSchema;
  generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void>;
}
