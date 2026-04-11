export type { PostProcessConfig, PipelineEffect } from './types.js';
export { PostProcessPipeline } from './PostProcessPipeline.js';
export { autoShading } from './AutoShading.js';
export { selOutline } from './SelOutline.js';
export { ambientOcclusion } from './AmbientOcclusion.js';
export { dithering } from './Dithering.js';
export { subPixelHighlight } from './SubPixelHighlight.js';

import { PostProcessPipeline } from './PostProcessPipeline.js';
import { autoShading } from './AutoShading.js';
import { selOutline } from './SelOutline.js';
import { ambientOcclusion } from './AmbientOcclusion.js';
import { dithering } from './Dithering.js';
import { subPixelHighlight } from './SubPixelHighlight.js';

/** Create default pipeline with all 5 effects in recommended order */
export function createDefaultPipeline(): PostProcessPipeline {
  return new PostProcessPipeline([
    autoShading,
    selOutline,
    ambientOcclusion,
    dithering,
    subPixelHighlight,
  ]);
}
