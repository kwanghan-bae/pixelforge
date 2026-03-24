import { describe, it, expect, vi } from 'vitest';
import { Layer } from '../../core/Layer.js';
import { PostProcessPipeline } from '../PostProcessPipeline.js';
import { AntiAliasingApplicator } from '../AntiAliasingApplicator.js';
import { FloydSteinbergDithering } from '../FloydSteinbergDithering.js';
import { Upscaler } from '../Upscaler.js';

/**
 * [Senior Advice] PostProcessPipeline 통합 테스트:
 * 각 후처리 단계(AA, Dither, Upscale)가 올바른 순서와 파라미터로 호출되는지 검증합니다.
 */
describe('PostProcessPipeline Integration', () => {
    it('모든 옵션이 비활성화된 경우 원본 레이어를 반환', () => {
        const layer = new Layer(2, 2);
        const result = PostProcessPipeline.apply(layer, {
            enableAA: false,
            enableDithering: false,
            upscale: false
        }, ['#000']);
        expect(result).toBe(layer);
    });

    it('AA → Dither → Upscale 순서로 정확히 호출되는지 확인', () => {
        const layer = new Layer(2, 2);
        const calls = [];

        // 실제 호출되는 메서드들을 스파이로 등록
        const aaSpy = vi.spyOn(AntiAliasingApplicator, 'apply').mockImplementation(() => { calls.push('aa'); });
        const ditherSpy = vi.spyOn(FloydSteinbergDithering, 'apply').mockImplementation(() => { calls.push('dither'); });
        const scaleSpy = vi.spyOn(Upscaler, 'hq2x').mockImplementation((l) => { calls.push('scale2x'); return l; });

        try {
            PostProcessPipeline.apply(layer, {
                enableAA: true,
                enableDithering: true,
                upscale: true
            }, ['#000']);
            
            expect(calls).toEqual(['aa', 'dither', 'scale2x']);
        } finally {
            [aaSpy, ditherSpy, scaleSpy].forEach(s => s.mockRestore());
        }
    });
});
