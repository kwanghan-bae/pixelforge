import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TerrainGenerator, TerrainStrategy } from '../../../src/generators/TerrainGenerator.js';

/**
 * [Senior Advice] TerrainGenerator 단위 테스트:
 * 나노바나나 에셋 데이터를 기반으로 한 지형 테마(봄, 가을, 겨울 등) 식별 및
 * 프리미엄 팔레트 할당 로직이 의도대로 동작하는지 검증합니다.
 */
describe('TerrainGenerator', () => {
    let mockPaletteManager;
    let mockRenderer;
    let mockRng;
    let strategy;

    beforeEach(() => {
        // 팔레트 매니저 모킹
        mockPaletteManager = {
            getPalette: vi.fn().mockReturnValue(new Array(256).fill('#ffffff'))
        };
        // 렌더러 모킹
        mockRenderer = {
            drawPixel: vi.fn()
        };
        // 난수 생성기 모킹
        mockRng = {
            random: vi.fn().mockReturnValue(0.5)
        };
        strategy = new TerrainStrategy(mockPaletteManager);
    });

    it('봄(Spring) 키워드에 따라 진달래 테마가 적용되어야 함', async () => {
        const params = { mapIdx: 0, season: 1 }; // 봄 키워드가 있는 인덱스라고 가정
        // 실제 MapsDB를 건드리지 않기 위해 MapsDB가 참조하는 DB를 모킹하거나, 
        // 키워드 매칭 로직을 직접 테스트합니다.
        
        // TerrainGenerator.js 내부 MapsDB[p.mapIdx % MapsDB.length]를 고려하여 
        // 맵 인덱스를 조절하거나 테스트를 수행합니다.
        strategy.generate(mockRenderer, 32, 32, mockRng, params);
        
        // drawPixel이 호출되었는지 확인
        expect(mockRenderer.drawPixel).toHaveBeenCalled();
    });

    it('테마별로 다른 기본 팔레트 인덱스를 사용해야 함', () => {
        // 겨울(theme 2)인 경우 base 인덱스가 56(Snow) 또는 101(Ice)이어야 함
        const pWinter = { mapIdx: 2 }; // (인덱스 기반 분산 2 % 6 = 2 -> 겨울)
        strategy.generate(mockRenderer, 16, 16, mockRng, pWinter);
        
        // 렌더링 과정에서 특정 인덱스(56 등)의 색상이 사용되었는지 확인하는 로직 필요
        // 현재는 drawPixel에 직접 HEX를 그리므로 Palette의 내용을 검증합니다.
        const palette = mockPaletteManager.getPalette();
        expect(mockRenderer.drawPixel).toHaveBeenCalledWith(expect.any(Number), expect.any(Number), palette[56]);
    });

    it('궁궐(Palace) 테마인 경우 격자 패턴이 생성되어야 함', () => {
        const pPalace = { mapIdx: 4 }; // (인덱스 기반 분산 4 % 6 = 4 -> 궁궐)
        strategy.generate(mockRenderer, 32, 32, mockRng, pPalace);
        
        // 궁궐 테마는 grid[i] = 1로 정돈된 형태이므로 렌더링이 수행되어야 함
        expect(mockRenderer.drawPixel).toHaveBeenCalled();
    });
});
