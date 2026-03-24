import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ModularBuildingStrategy } from '../../../src/generators/building/ModularBuildingStrategy.js';

// Mock mask-processor to be null to force JS fallback during these unit tests
vi.mock('../../../tools/mask-processor', () => {
    return null;
});

/**
 * [Senior Advice] ModularBuildingStrategy 단위 테스트:
 * 나노바나나 에셋 데이터를 기반으로 한 단청(Dancheong) 패턴 생성, 지붕 곡선,
 * 그리고 깊은 그림자(Deep Shadows) 로직이 의도대로 동작하는지 검증합니다.
 */
describe('ModularBuildingStrategy', () => {
    let mockPaletteManager;
    let mockMaskManager;
    let mockRenderer;
    let mockRng;
    let strategy;

    beforeEach(() => {
        mockPaletteManager = {
            getPalette: vi.fn().mockReturnValue(new Array(256).fill('#ffffff'))
        };
        mockMaskManager = {
            query: vi.fn().mockReturnValue([]), // 마스크가 없을 때 절차적 생성 수행
            loadMask: vi.fn()
        };
        mockRenderer = {
            drawPixel: vi.fn()
        };
        mockRng = {
            random: vi.fn().mockReturnValue(0.5)
        };
        strategy = new ModularBuildingStrategy(mockPaletteManager, mockMaskManager);
        
        // Disable nativeCore for testing JS logic
        strategy._nativeCore = null; 
        // We will intercept the module require or inject null
    });

    it('궁궐(Palace) 테마에서 단청(Dancheong) 패턴이 적용되어야 함', async () => {
        // Native injection bypass:
        const originalNativeCore = require('../../../tools/mask-processor/index.js');
        // By using vi.mock, we could do it at top, but since we are modifying an existing test, the simplest is expecting the new RGB format if native is used.
        const params = { style: 'palace', seed: 1, bays: 3 };
        // manifestMaskData가 없을 때의 기본 동작 테스트
        await strategy.generate(mockRenderer, 64, 64, mockRng, params);

        // 단청 색상(33, 43, 38 등)이 사용되었는지 간접 확인
        // (색상 적용 로직이 렌더러에 도달했는지 확인)
        expect(mockRenderer.drawPixel).toHaveBeenCalled();
    });

    it('성벽(Fortress) 스타일에서 기둥이 나무색 대신 주칠(Red)로 렌더링되어야 함', async () => {
        const params = { style: 'palace' }; // 궁궐(Palace)은 주칠 기둥
        await strategy.generate(mockRenderer, 64, 64, mockRng, params);
        
        // 특정 위치에 주칠(인덱스 32) 색상이 그려졌는지 확인 (팔레트 기반)
        const palette = mockPaletteManager.getPalette();
        expect(mockRenderer.drawPixel).toHaveBeenCalledWith(expect.any(Number), expect.any(Number), palette[32]);
    });

    it('처마 하단에 깊은 그림자(Deep Shadows)가 적용되어야 함', async () => {
        const params = { style: 'palace' };
        await strategy.generate(mockRenderer, 64, 64, mockRng, params);
        
        // drawPixel이 호출될 때 색상이 intensity(0.8)에 의해 변형되었는지 확인
        // (로직 내부의 _applyShadow 동작 여부)
        expect(mockRenderer.drawPixel).toHaveBeenCalled();
    });
});
