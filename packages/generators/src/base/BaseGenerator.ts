import type {
  IGenerator, GeneratorMeta, ParamSchema, ParamValues,
  IRenderContext, IRNG, INativeCore, IPalette, PostProcessConfig,
} from '@pixelforge/core';
import { getNativeCore, HexCodec, PaletteManager, createDefaultPipeline, type ILayer } from '@pixelforge/core';

export abstract class BaseGenerator implements IGenerator {
  abstract readonly meta: GeneratorMeta;
  abstract getSchema(): ParamSchema;
  abstract generate(ctx: IRenderContext, rng: IRNG, params: ParamValues): Promise<void>;

  protected palette: IPalette = new PaletteManager();

  protected getNative(): INativeCore | null {
    return getNativeCore();
  }

  protected getClosestColor(r: number, g: number, b: number, palette: IPalette): number {
    return palette.findNearest(r, g, b);
  }

  protected adjustBrightness(hex: string, percent: number): string {
    const { r, g, b } = HexCodec.hexToRgb(hex);
    const adj = (val: number) => Math.min(255, Math.max(0, Math.floor(val * (1 + percent / 100))));
    const toHex = (v: number) => v.toString(16).padStart(2, '0');
    return `#${toHex(adj(r))}${toHex(adj(g))}${toHex(adj(b))}`;
  }

  /** Apply default post-processing pipeline to a layer */
  protected postProcess(layer: ILayer, params?: ParamValues, overrides?: Partial<PostProcessConfig>): ILayer {
    const pipeline = createDefaultPipeline();
    const pal = (params?.['__palette'] as IPalette | undefined) ?? this.palette;
    return pipeline.apply(layer, {
      palette: pal,
      shading: true,
      outline: true,
      ao: true,
      dithering: false,
      highlights: false,
      ...overrides,
    });
  }
}
