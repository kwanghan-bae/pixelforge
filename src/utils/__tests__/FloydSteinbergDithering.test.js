/**
 * FloydSteinbergDithering 테스트 모듈
 * 
 * 제한된 팔레트 내에서 색상을 부드럽게 표현하기 위한 디더링 알고리즘을 검증합니다.
 */

import { FloydSteinbergDithering } from '../FloydSteinbergDithering.js';
import { Layer } from '../../core/Layer.js';
import { PaletteManager } from '../../core/PaletteManager.js';

/**
 * Floyd-Steinberg 디더링의 기본적인 동작을 검증하는 테스트 스위트입니다.
 * 투명도 유지 여부 및 결과 데이터 형식의 유효성을 확인합니다.
 */
describe('FloydSteinbergDithering Basic', () => {
    test('투명 영역은 디더링 후에도 유지되어야 함', () => {
        const layer = new Layer(4, 4);
        const pm = new PaletteManager();
        const result = FloydSteinbergDithering.applyToLayer(layer, pm);
        result.buffer.forEach(hex => expect(hex).toBe('00'));
    });

    test('결과 데이터는 2자리 대문자 HEX 형식이어야 함', () => {
        const layer = new Layer(2, 2);
        layer.setPixel(0, 0, '01');
        const result = FloydSteinbergDithering.applyToLayer(layer, new PaletteManager());
        result.buffer.forEach(hex => expect(hex).toMatch(/^[0-9A-F]{2}$/));
    });
});

/**
 * 디더링 결과와 사용된 팔레트 간의 연동성을 검증하는 테스트 스위트입니다.
 * 결과 픽셀이 팔레트 범위 내에 있는지와 동일 입력에 대한 결정론적 결과를 확인합니다.
 */
describe('FloydSteinbergDithering Palette', () => {
    test('결과값이 팔레트 내 유효한 인덱스여야 함', () => {
        const layer = new Layer(3, 1);
        layer.setPixel(0, 0, '09');
        const pm = new PaletteManager();
        const result = FloydSteinbergDithering.applyToLayer(layer, pm);
        const palette = pm.getPalette();
        result.buffer.forEach(hex => {
            const idx = parseInt(hex, 16);
            if (idx > 0) expect(palette[idx]).not.toBeNull();
        });
    });

    test('동일한 입력에 대해 항상 동일한 결과 생성 (결정성)', () => {
        const layer = new Layer(8, 8);
        const pm = new PaletteManager();
        const a = FloydSteinbergDithering.applyToLayer(layer, pm);
        const b = FloydSteinbergDithering.applyToLayer(layer, pm);
        expect(a.toString()).toBe(b.toString());
    });
});

/**
 * 디더링 알고리즘의 핵심인 오차 분산(Error Distribution) 로직을 검증하는 테스트 스위트입니다.
 * 현재 픽셀에서 발생한 오차가 주변 픽셀들에 정해진 가중치 비율대로 정확히 전달되는지 확인합니다.
 */
describe('FloydSteinbergDithering Error Distribution', () => {
    test('오차가 주변 픽셀에 가중치대로 분배되는지 확인', () => {
        const errors = new Array(9 * 3).fill(0);
        FloydSteinbergDithering.distributeError(errors, 3, 3, 1, 1, 16, 8, 4);
        const idx = (1 * 3 + 2) * 3; // 오른쪽 픽셀
        expect(errors[idx]).toBeCloseTo(16 * (7 / 16));
    });
});

/**
 * 디더링 로직 내부에서 사용되는 색상 변환 유틸리티를 검증하는 테스트 스위트입니다.
 * HEX 문자열과 RGB 정수 구조체 간의 상호 변환 정확도를 확인합니다.
 */
describe('FloydSteinbergDithering Color Utilities', () => {
    test('HEX/RGB 상호 변환 정확도 확인', () => {
        expect(FloydSteinbergDithering.hexToRgb('#808080')).toEqual({ r: 128, g: 128, b: 128 });
        expect(FloydSteinbergDithering.rgbToHex(128, 128, 128)).toBe('#808080');
    });
});
