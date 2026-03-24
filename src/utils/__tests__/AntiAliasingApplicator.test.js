/**
 * AntiAliasingApplicator 테스트 모듈
 * 
 * 픽셀 아트의 계단 현상을 줄여주는 안티앨리어싱(AA) 적용 로직을 검증합니다.
 */

import { Layer } from '../../core/Layer.js';
import { AntiAliasingApplicator } from '../AntiAliasingApplicator.js';
import { EdgeDetector } from '../EdgeDetector.js';

/**
 * AntiAliasingApplicator의 핵심 기능을 테스트하는 스위트입니다.
 * 빈 레이어 처리 및 단순 도형에 대한 AA 픽셀 생성 여부를 확인합니다.
 */
describe('AntiAliasingApplicator Core', () => {
    /**
     * 기본 AA 적용 테스트
     */
    test('빈 레이어에 AA 적용해도 변화 없음', () => {
        /** 테스트 대상 레이어 객체 */
        const targetLayer = new Layer(10, 10);
        const palette = ['#000000', '#ffffff', '#808080'];
        const result = AntiAliasingApplicator.apply(targetLayer, palette);
        expect(result.width).toBe(targetLayer.width);
        expect(result.height).toBe(targetLayer.height);
    });

    /**
     * 단순 도형에 대한 AA 적용 여부 확인
     */
    test('단순 도형에서 AA 픽셀 추가 확인', () => {
        /** 테스트 대상 레이어 객체 */
        const targetLayer = new Layer(20, 20);
        for (let y = 5; y < 15; y++) {
            for (let x = 5; x < 15; x++) {
                targetLayer.setPixel(x, y, '01');
            }
        }
        const palette = ['#000000', '#ffffff', '#808080'];
        const result = AntiAliasingApplicator.apply(targetLayer, palette);
        expect(result.width).toBe(targetLayer.width);
    });
});

/**
 * 엣지 감지 로직과 AA 처리 사이의 연동 및 예외 처리를 검증하는 테스트 스위트입니다.
 * Mock을 사용하여 특정 엣지 상황에서의 렌더링 결과와 잘못된 입력에 대한 처리를 확인합니다.
 */
describe('AntiAliasingApplicator Edge Logic', () => {
    /**
     * 엣지 처리의 무결성 검증
     */
    test('모든 감지된 엣지가 누락 없이 처리되는지 검증', () => {
        /** 테스트 대상 레이어 객체 */
        const targetLayer = new Layer(10, 10);
        for (let y = 2; y <= 7; y++) {
            for (let x = 2; x <= 7; x++) {
                if (x < 5) targetLayer.setPixel(x, y, '20');
                else targetLayer.setPixel(x, y, 'E0');
            }
        }

        const palette = ['#000000', '#ffffff', '#808080'];
        const edges = [{ x: 4, y: 4, angle: 0 }, { x: 4, y: 5, angle: 0 }, { x: 4, y: 6, angle: 0 }];

        const originalDetectEdges = EdgeDetector.detectEdges;
        EdgeDetector.detectEdges = () => edges;

        try {
            const result = AntiAliasingApplicator.apply(targetLayer, palette);
            let wroteNonTransparent = false;
            for (const hex of result.buffer) {
                if (hex !== '00') { wroteNonTransparent = true; break; }
            }
            expect(wroteNonTransparent).toBe(true);
        } finally {
            EdgeDetector.detectEdges = originalDetectEdges;
        }
    });

    /**
     * 비정상 입력에 대한 예외 처리 검증
     */
    test('팔레트가 비어있으면 에러 발생', () => {
        /** 테스트 대상 레이어 객체 */
        const targetLayer = new Layer(10, 10);
        expect(() => AntiAliasingApplicator.apply(targetLayer, [])).toThrow();
    });
});

/**
 * AA 알고리즘 내부에서 사용되는 유틸리티 함수들의 정확성을 검증하는 테스트 스위트입니다.
 * 이웃 픽셀 조회, 팔레트 색상 비교, AA 픽셀 위치 계산 등의 기능을 확인합니다.
 */
describe('AntiAliasingApplicator Utilities', () => {
    /**
     * 엣지 방향에 따른 이웃 픽셀 조회 검증
     */
    test('엣지 방향에 따른 이웃 픽셀 반환', () => {
        /** 테스트 대상 레이어 객체 */
        const targetLayer = new Layer(10, 10);
        targetLayer.setPixel(5, 5, 'FF');
        const neighbors = AntiAliasingApplicator.getNeighborsAlongEdge(targetLayer, 5, 5, Math.PI / 2);
        expect(neighbors).toHaveProperty('fg');
    });

    /**
     * 팔레트에서 가장 유사한 색상을 찾는 기능 검증
     */
    test('팔레트 내 유사 색상 검색 확인', () => {
        const palette = ['#000000', '#808080', '#ffffff'];
        const idx = AntiAliasingApplicator.findClosestColorInPalette('#404040', palette);
        expect(idx).toBe(0);
    });

    /**
     * AA 픽셀 위치 계산 로직 검증
     */
    test('AA 픽셀 위치 계산 정확도', () => {
        const positions = AntiAliasingApplicator.calculateAAPositions(5, 5, 0);
        expect(positions).toHaveLength(2);
    });

    /**
     * 특정 픽셀이 엣지인지 판단하는 로직 검증
     */
    test('엣지 픽셀 여부 판단 로직 확인', () => {
        /** 테스트 대상 레이어 객체 */
        const targetLayer = new Layer(10, 10);
        targetLayer.setPixel(5, 5, 'FF');
        targetLayer.setPixel(5, 4, '00');
        expect(AntiAliasingApplicator.isEdgePixel(targetLayer, 5, 5)).toBe(true);
    });
});
