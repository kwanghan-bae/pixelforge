import { describe, it, expect } from 'vitest';
import { Upscaler } from '../Upscaler.js';
import { Layer } from '../../core/Layer.js';

/**
 * HQ2xUpscaler 테스트 모듈
 * 
 * 이미지의 픽셀을 정교하게 2배로 확장하는 HQ2x 알고리즘을 검증합니다.
 */
describe('Upscaler', () => {
    /**
     * hq2x 메서드 테스트
     */
    describe('hq2x', () => {
        it('레이어 크기를 정확히 2배(너비, 높이)로 확장해야 함', () => {
            const layer = new Layer(3, 2);
            const result = Upscaler.hq2x(layer);

            expect(result.width).toBe(6);
            expect(result.height).toBe(4);
        });

        it('빈 레이어(투명)는 확장 후에도 모든 픽셀이 투명 상태를 유지해야 함', () => {
            const layer = new Layer(4, 4);
            const result = Upscaler.hq2x(layer);

            for (const hex of result.buffer) {
                expect(hex).toBe('00');
            }
        });

        it('특정 패턴(예: 대각선)에서 픽셀 보간이 올바르게 일어나는지 확인', () => {
            const layer = new Layer(3, 3);

            layer.setPixel(1, 1, '10');
            layer.setPixel(1, 0, '20');
            layer.setPixel(0, 1, '20');

            const result = Upscaler.hq2x(layer);

            // 주변 픽셀과의 관계에 따라 중앙 픽셀의 확장 결과가 달라져야 함
            const c = result.getPixel(2, 2);
            expect(c).not.toBe('10');
        });
    });
});
