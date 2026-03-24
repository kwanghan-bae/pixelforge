import { describe, it, expect } from 'vitest';
import { Upscaler } from '../Upscaler.js';
import { Layer } from '../../core/Layer.js';

/**
 * Upscaler 테스트 모듈
 * 
 * 가장 기본적인 이미지 확대 방식인 최근접 이웃(Nearest Neighbor) 2x 확장을 검증합니다.
 */
describe('Upscaler', () => {
    /**
     * scale2x 메서드 테스트
     */
    describe('scale2x', () => {
        it('레이어 크기를 정확히 2배(너비, 높이)로 확장해야 함', () => {
            const layer = new Layer(3, 2);
            const result = Upscaler.scale2x(layer);

            expect(result.width).toBe(6);
            expect(result.height).toBe(4);
        });

        it('빈 레이어(투명)는 확장 후에도 모든 픽셀이 투명 상태를 유지해야 함', () => {
            const layer = new Layer(4, 4);
            const result = Upscaler.scale2x(layer);

            for (const hex of result.buffer) {
                expect(hex).toBe('00');
            }
        });

        it('단일 픽셀이 정확히 2x2 블록으로 복제되는지 확인', () => {
            const layer = new Layer(2, 2);
            layer.setPixel(0, 0, 'FF');

            const result = Upscaler.scale2x(layer);

            // (0,0) 픽셀이 (0,0), (1,0), (0,1), (1,1) 위치로 복제됨
            expect(result.getPixel(0, 0)).toBe('FF');
            expect(result.getPixel(1, 0)).toBe('FF');
            expect(result.getPixel(0, 1)).toBe('FF');
            expect(result.getPixel(1, 1)).toBe('FF');

            // 다른 위치는 투명 상태 유지
            expect(result.getPixel(2, 0)).toBe('00');
            expect(result.getPixel(3, 3)).toBe('00');
        });
    });
});
