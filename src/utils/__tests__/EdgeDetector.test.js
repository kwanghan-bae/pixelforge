/**
 * EdgeDetector 테스트 모듈
 * 
 * 레이어 내 픽셀 데이터의 경계면(Edge)을 감지하고 강도와 각도를 계산하는 로직을 검증합니다.
 */

import { Layer } from '../../core/Layer.js';
import { EdgeDetector } from '../EdgeDetector.js';

/**
 * EdgeDetector의 엣지 감지 정확도를 검증하는 테스트 스위트입니다.
 * 수평선, 원형 등 다양한 도형 패턴에서 엣지 포인트들이 올바르게 추출되는지 확인합니다.
 */
describe('EdgeDetector Detection', () => {
    test('단순 수평선에서 엣지 감지', () => {
        const layer = new Layer(10, 10);
        for (let x = 0; x < 10; x++) layer.setPixel(x, 5, 'FF');
        const edges = EdgeDetector.detectEdges(layer);
        expect(edges.length).toBeGreaterThan(0);
    });

    test('원형 도형에서 엣지 감지', () => {
        const layer = new Layer(10, 10);
        for (let y = 0; y < 10; y++) {
            for (let x = 0; x < 10; x++) {
                if (Math.sqrt(Math.pow(x - 5, 2) + Math.pow(y - 5, 2)) < 3) layer.setPixel(x, y, 'FF');
            }
        }
        const edges = EdgeDetector.detectEdges(layer);
        expect(edges.length).toBeGreaterThan(5);
    });
});

/**
 * EdgeDetector의 상태 관리 및 데이터 무결성을 검증하는 테스트 스위트입니다.
 * 빈 입력 처리 및 결과 객체의 속성(강도, 각도 등)이 올바르게 포함되어 있는지 확인합니다.
 */
describe('EdgeDetector States', () => {
    test('빈 레이어일 경우 엣지가 감지되지 않음', () => {
        const layer = new Layer(10, 10);
        const edges = EdgeDetector.detectEdges(layer);
        expect(edges.length).toBe(0);
    });

    test('엣지 포인트 객체의 필수 속성 확인', () => {
        const layer = new Layer(10, 10);
        layer.setPixel(5, 5, 'FF');
        const edges = EdgeDetector.detectEdges(layer);
        edges.forEach(edge => {
            expect(edge).toHaveProperty('strength');
            expect(edge).toHaveProperty('angle');
        });
    });
});

/**
 * EdgeDetector 내부에서 사용되는 색상 명도(Intensity) 계산 로직을 검증하는 테스트 스위트입니다.
 * HEX 값에서 0~255 범위의 수치로 정확하게 변환되는지 확인합니다.
 */
describe('EdgeDetector Intensity', () => {
    test('HEX 색상 인덱스에서 intensity 추출 정확도', () => {
        expect(EdgeDetector.getIntensity('FF')).toBe(255);
        expect(EdgeDetector.getIntensity('00')).toBe(0);
        expect(EdgeDetector.getIntensity('80')).toBe(128);
    });
});
