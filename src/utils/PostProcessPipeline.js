import { AntiAliasingApplicator } from './AntiAliasingApplicator.js';
import { FloydSteinbergDithering } from './FloydSteinbergDithering.js';
import { Upscaler } from './Upscaler.js';

/**
 * 생성된 에셋에 후처리 효과를 적용하는 파이프라인 클래스입니다.
 */
export class PostProcessPipeline {
    /**
     * 레이어에 후처리 효과를 적용합니다.
     */
    static apply(layer, options = {}, palette) {
        let result = layer;

        // 1. 안티앨리어싱 (Anti-Aliasing) 적용
        if (options.enableAA) {
            AntiAliasingApplicator.apply(result, palette);
        }

        // 2. 디더링 (Dithering) 적용
        if (options.enableDithering) {
            FloydSteinbergDithering.apply(result, palette);
        }

        // 3. 업스케일 (Upscale) 적용
        if (options.upscale) {
            result = Upscaler.hq2x(result);
        }

        return result;
    }
}
