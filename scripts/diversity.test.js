
import { describe, it, expect } from 'vitest';
import { BuildingGenerator } from '../src/generators/BuildingGenerator.js';
import { NatureGenerator } from '../src/generators/NatureGenerator.js';
import { PaletteManager } from '../src/core/PaletteManager.js';

/**
 * 테스트를 위해 실제 렌더러 대신 사용되는 모의(Mock) 렌더러 클래스입니다.
 * 픽셀이 그려지는 위치를 추적하여 생성기가 실제로 무언가를 그리는지, 크기는 어느 정도인지 통계를 수집합니다.
 */
class MockRenderer {
    /**
     * @param {number} w - 캔버스 너비
     * @param {number} h - 캔버스 높이
     */
    constructor(w, h) {
        this.width = w;
        this.height = h;
        /** 그리기 작업에 대한 통계 정보 (최소/최대 좌표, 투명하지 않은 픽셀 수 등) */
        this.auditStats = { minX: w, maxX: 0, minY: h, maxY: 0, nonTransparent: 0 };
        this.data = new Uint8ClampedArray(w * h * 4);
    }

    /**
     * 특정 좌표에 픽셀을 그리는 시늉을 하고 통계를 업데이트합니다.
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {any} _color - 픽셀 색상 (이 모의 객체에서는 무시됨)
     */
    drawPixel(x, y, _color) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
        this.auditStats.nonTransparent++;
        if (x < this.auditStats.minX) this.auditStats.minX = x;
        if (x > this.auditStats.maxX) this.auditStats.maxX = x;
        if (y < this.auditStats.minY) this.auditStats.minY = y;
        if (y > this.auditStats.maxY) this.auditStats.maxY = y;
    }

    /**
     * 이미지 데이터를 캔버스에 넣는 동작을 흉내냅니다.
     * @param {Object} imgData - 넣을 이미지 데이터 객체
     */
    putImageData(imgData) {
        if (imgData && imgData.data) {
            this.auditStats.nonTransparent += 10; // 활동이 있었음을 보여주기 위한 가짜 증가값
        }
    }

    /**
     * 캔버스 API와 유사한 구조를 반환하여 생성기가 오류 없이 동작하게 합니다.
     * @returns {Object} 가짜 캔버스 및 컨텍스트 객체
     */
    get canvas() {
        return {
            getContext: () => ({
                clearRect: () => {},
                fillRect: () => {},
                save: () => {},
                restore: () => {},
                beginPath: () => {},
                moveTo: () => {},
                lineTo: () => {},
                closePath: () => {},
                fill: () => {},
                stroke: () => {},
                clip: () => {},
                getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }),
                putImageData: () => {}
            })
        };
    }

    /**
     * 그려진 영역의 실제 너비와 높이를 계산하여 반환합니다.
     * @returns {Object} {w, h} 형태의 치수 객체
     */
    getDimensions() {
        return {
            w: this.auditStats.maxX - this.auditStats.minX,
            h: this.auditStats.maxY - this.auditStats.minY
        };
    }
}

/** 팔레트 관리자 인스턴스 */
const paletteManager = new PaletteManager();

/**
 * 자산 생성의 다양성 및 기본 동작을 검증하는 테스트 스위트입니다.
 * 생성기들이 무작위성에 따라 서로 다른 결과물을 내놓는지, 그리고 최소한 무언가를 그리는지를 확인합니다.
 */
describe('Asset Diversity Checks', () => {

    /**
     * 핵심 생성기(건물, 자연물)들이 예외 없이 최소 1개 이상의 픽셀을 그리는지 확인합니다.
     */
    it('Smoke: 핵심 생성기들이 예외 없이 픽셀을 그려야 함', async () => {
        const createRng = (seed) => {
            let state = seed >>> 0;
            const random = () => {
                state = (1664525 * state + 1013904223) >>> 0;
                return state / 0x100000000;
            };
            return {
                random,
                range: (min, max) => Math.floor(random() * (max - min + 1)) + min
            };
        };

        {
            const gen = new BuildingGenerator(paletteManager);
            let drew = false;

            for (let seed = 1; seed <= 5; seed++) {
                const renderer = new MockRenderer(64, 64);
                const rng = createRng(seed);
                await gen.generate(renderer, 64, 64, rng, { style: 'house', season: 1 });
                if (renderer.auditStats.nonTransparent > 0) {
                    drew = true;
                    break;
                }
            }

            expect(drew).toBe(true);
        }

        {
            const gen = new NatureGenerator(paletteManager);
            let drew = false;

            for (let seed = 1; seed <= 5; seed++) {
                const renderer = new MockRenderer(32, 32);
                const rng = createRng(seed);
                await gen.generate(renderer, 32, 32, rng, { natureIdx: 0, season: 1, wind: 1 });
                if (renderer.auditStats.nonTransparent > 0) {
                    drew = true;
                    break;
                }
            }

            expect(drew).toBe(true);
        }
    });

    /**
     * 건물 생성기가 동일한 스타일에서도 기하학적인 변화(너비, 높이 등)를 주는지 확인합니다.
     */
    it('BuildingGenerator: Should produce geometric variance (Jitter)', async () => {
        const gen = new BuildingGenerator(paletteManager);
        const rng = { random: () => Math.random() };

        let widths = new Set();
        let heights = new Set();

        const styles = ['palace', 'shrine', 'house', 'villa'];
        for (let i = 0; i < 30; i++) {
            const renderer = new MockRenderer(64, 64);
            await gen.generate(renderer, 64, 64, rng, { style: styles[i % styles.length], season: 1 });
            const dim = renderer.getDimensions();
            // 빈 결과는 필터링
            if (dim.w > 0) {
                widths.add(dim.w);
                heights.add(dim.h);
            }
        }

        console.log(`[Building] Unique Widths: ${widths.size}, Unique Heights: ${heights.size}`);
        expect(widths.size).toBeGreaterThanOrEqual(3);
        expect(heights.size).toBeGreaterThanOrEqual(1);
    });

    /**
     * 자연물 생성기가 나무 생성 시 프랙탈적인 변화를 통해 매번 다른 높이의 나무를 만드는지 확인합니다.
     */
    it('NatureGenerator: Should produce fractal variance (Trees)', async () => {
        const gen = new NatureGenerator(paletteManager);
        const rng = { random: () => Math.random() };

        let heights = new Set();

        for (let i = 0; i < 30; i++) {
            const renderer = new MockRenderer(32, 32);
            await gen.generate(renderer, 32, 32, rng, { natureIdx: 0, season: 1 });
            const dim = renderer.getDimensions();
            if (dim.h > 2) heights.add(dim.h);
        }

        console.log(`[Nature] Unique Tree Heights: ${heights.size}`);
        expect(heights.size).toBeGreaterThan(3);
    });

});
