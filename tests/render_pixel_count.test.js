import { describe, it, expect, beforeEach, beforeAll } from 'vitest';
import { ArmorStrategy } from '../src/generators/armor/ArmorStrategy.js';
import { BuildingStrategy } from '../src/generators/building/BuildingStrategy.js';
import { ItemStrategy } from '../src/generators/item/ItemStrategy.js';
import { ModularVFXStrategy as VFXStrategy } from '../src/generators/vfx/ModularVFXStrategy.js';
import { NatureGenerator } from '../src/generators/NatureGenerator.js';
import { TerrainGenerator } from '../src/generators/TerrainGenerator.js';
import { MockRenderer } from './mocks/MockRenderer.js';
import { PaletteManager } from '../src/core/PaletteManager.js';
import { RNG } from '../src/utils/RNG.js';
import { maskManager } from '../src/core/MaskManager.js';

/**
 * 생성기들에 대한 종합적인 픽셀 렌더링 확인 테스트 스위트입니다.
 */
describe('Generator Comprehensive Coverage Check', () => {
    /** @type {MockRenderer} */
    let renderer;
    /** @type {PaletteManager} */
    let paletteManager;
    /** @type {RNG} */
    let rng;

    /**
     * 모든 테스트 시작 전 마스크 데이터를 로드합니다.
     */
    beforeAll(async () => {
        await maskManager.loadAll();
    });

    /**
     * 각 테스트 실행 전에 렌더러, 팔레트 매니저, RNG를 초기화합니다.
     */
    beforeEach(() => {
        renderer = new MockRenderer(64, 64);
        paletteManager = new PaletteManager();
        // 테스트용 더미 256색 팔레트 등록
        const dummyPalette = new Array(256).fill("#ffffff");
        dummyPalette[0] = null;
        paletteManager.registerPreset('default', dummyPalette);
        paletteManager.setPalette('default');
        
        rng = new RNG(12345);
    });

    /**
     * 이미지 데이터에서 투명하지 않은 픽셀의 개수를 셉니다.
     * @param {Uint8ClampedArray} data - 이미지 RGBA 데이터입니다.
     * @returns {number} 픽셀 개수입니다.
     */
    const countPixels = (data) => {
        let count = 0;
        for (let i = 3; i < data.length; i += 4) {
            if (data[i] > 0) count++;
        }
        return count;
    };

    /**
     * ArmorStrategy가 픽셀을 정상적으로 그리는지 확인합니다.
     */
    it('ArmorStrategy should draw pixels', async () => {
        const strategy = new ArmorStrategy(paletteManager);
        await strategy.generate(renderer, 32, 32, rng, { head: 1, body: 1, primaryColor: 0, pattern: 0 });
        expect(countPixels(renderer.data)).toBeGreaterThan(0);
    });

    /**
     * BuildingStrategy가 픽셀을 정상적으로 그리는지 확인합니다.
     */
    it('BuildingStrategy should draw pixels', async () => {
        const strategy = new BuildingStrategy(paletteManager);
        await strategy.generate(renderer, 32, 32, rng, { style: 0, weather: 0, size: 1 });
        expect(countPixels(renderer.data)).toBeGreaterThan(0);
    });

    /**
     * ItemStrategy가 픽셀을 정상적으로 그리는지 확인합니다.
     */
    it('ItemStrategy should draw pixels', () => {
        const strategy = new ItemStrategy(paletteManager);
        strategy.generate(renderer, 32, 32, rng, { itemIdx: 0 });
        expect(countPixels(renderer.data)).toBeGreaterThan(0);
    });

    /**
     * VFXStrategy가 픽셀을 정상적으로 그리는지 확인합니다.
     */
    it('VFXStrategy should draw pixels', () => {
        const strategy = new VFXStrategy(paletteManager);
        // 강도(Intensity)가 0보다 크면 마스크 없이도 입자가 생성되거나 번짐 효과가 발생해야 함
        strategy.generate(renderer, 32, 32, rng, { skillIdx: 0, frame: 0, intensity: 100 });
        expect(countPixels(renderer.data)).toBeGreaterThan(0);
    });

    /**
     * NatureGenerator가 픽셀을 정상적으로 그리는지 확인합니다.
     */
    it('NatureGenerator should draw pixels', () => {
        const gen = new NatureGenerator(paletteManager);
        gen.generate(renderer, 64, 64, rng, { type: 0, depth: 3, len: 10, spread: 25, decay: 75, foliage: 4 });
        expect(countPixels(renderer.data)).toBeGreaterThan(0);
    });

    /**
     * TerrainGenerator가 픽셀을 정상적으로 그리는지 확인합니다.
     */
    it('TerrainGenerator should draw pixels', () => {
        const gen = new TerrainGenerator(paletteManager);
        gen.generate(renderer, 64, 64, rng, { mapIdx: 0, season: 1, weather: 0, seed: 1 });
        expect(countPixels(renderer.data)).toBeGreaterThan(0);
    });
});
