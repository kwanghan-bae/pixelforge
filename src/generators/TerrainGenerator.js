import { Layer } from '../core/Layer.js';
/**
 * [Senior Advice] DB 리소스 로딩 안내:
 * 다음 import 구문은 프로젝트 루트 기준 src/data/dbLoader.js 파일을 정확히 참조하고 있습니다.
 * 이 모듈은 지형 생성에 필요한 maps.json 데이터를 통합 관리하는 안전한 리소스 핸들러입니다.
 */
import { DB } from '../data/dbLoader.js';
import { maskManager } from '../core/MaskManager.js';
import { HexCodec } from '../core/HexCodec.js';

/** @type {Array} 지형 레이아웃 정보를 담고 있는 데이터베이스 (src/data/db/maps.json 기반) */
const MapsDB = DB.maps || [];

let nativeCore = null;
try {
    nativeCore = require('../../tools/mask-processor/index.js');
} catch (e) {}

/**
 * TerrainStrategy: 지형 생성을 위한 세부 전략을 담당하는 클래스입니다.
 * 셀룰러 오토마타(Cellular Automata) 알고리즘을 사용하여 섬 형태의 지형을 생성합니다.
 */
export class TerrainStrategy {
    /**
     * 지형 전략 생성자
     * @param {PaletteManager} paletteManager - 색상 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (지형 인덱스, 시드 등) */
        this.params = {
            mapIdx: { label: "params.creature_idx", value: 0, min: 0, max: 349 },
            seed: { label: "params.seed", value: 1, min: 1, max: 100 }
        };
    }

    /**
     * 지형을 생성하고 렌더러에 그립니다.
     * @param {AssetRenderer} renderer - 렌더러 인스턴스
     * @param {number} width - 생성 너비
     * @param {number} height - 생성 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    async generate(renderer, width, height, rng, p) {
        // 1. JSON 프리셋 기반 렌더링 확인 (나노바나나 등에서 생성된 데이터)
        const candidates = maskManager.query({ category: 'terrain' });
        if (candidates && candidates.length > 0) {
            // mapIdx와 seed를 이용해 결정론적으로 마스크 선택
            const seedNum = (p.mapIdx || 0) + (p.seed || 0);
            const idx = seedNum % candidates.length;
            const maskEntry = candidates[idx];
            
            let maskData = maskEntry.data;
            if (!maskData) {
                try {
                    maskData = await maskManager.loadMask(maskEntry.id);
                } catch (e) {
                    console.error("Failed to load terrain mask", e);
                }
            }

            if (maskData && maskData.layers) {
                const palette = this.paletteManager.getPalette();
                for (const layer of maskData.layers) {
                    const colorIdx = layer.colorIndex || 0;
                    const drawColor = (palette && palette[colorIdx]) ? palette[colorIdx] : "#000";
                    
                    if (layer.pixels) {
                        for (const pixel of layer.pixels) {
                            const px = pixel[0]; // X 좌표
                            const py = pixel[1]; // Y 좌표
                            renderer.drawPixel(px, py, drawColor);
                        }
                    }
                }
                
                // 마스크 렌더링이 성공하면 기존 생성(셀룰러 오토마타) 생략
                return;
            }
        }

        // 2. 생태계(Biome) 및 테마 결정 (FallBack: 나노바나나 데이터 기반 고도화)
        const entry = MapsDB[p.mapIdx % MapsDB.length] || {};
        const keywords = (entry['핵심 디자인 키워드 (3개)'] || "").toLowerCase();
        const detail = (entry['시각적 디테일 (나노바나나)'] || "").toLowerCase();

        // 테마 식별: 0:평원(봄), 1:가을, 2:겨울, 3:신비(Mystic), 4:궁궐(Palace), 5:해안(Maritime)
        let theme = 0;
        if (keywords.includes('봄') || detail.includes('진달래')) theme = 0;
        else if (keywords.includes('가을') || keywords.includes('단풍')) theme = 1;
        else if (keywords.includes('겨울') || keywords.includes('눈')) theme = 2;
        else if (keywords.includes('신비') || detail.includes('안개')) theme = 3;
        else if (keywords.includes('궁궐') || detail.includes('석조')) theme = 4;
        else if (keywords.includes('해안') || keywords.includes('바다')) theme = 5;
        else theme = p.mapIdx % 6;

        // Native Acceleration for Theme-based Generation
        if (nativeCore && nativeCore.generateTerrainIndices) {
            try {
                const indices = nativeCore.generateTerrainIndices(width, height, p.seed || 1, theme);
                const palette = this.paletteManager.getPalette();
                renderer.putImageData(HexCodec.indicesToImageData(indices, width, palette));
                return; // Early exit if native generation succeeded
            } catch (e) {
                console.warn("Native terrain generation failed, falling back to JS", e);
            }
        }

        // 3. JS Fallback Grid Initialization (Original logic)
        const gridW = Math.floor(width / 16);
        const gridH = Math.floor(height / 16);
        const grid = new Int8Array(gridW * gridH).fill(0);

        for (let i = 0; i < grid.length; i++) {
            const x = i % gridW;
            const y = Math.floor(i / gridW);
            
            if (theme === 4) {
                grid[i] = 1; 
            } else {
                const dx = x - gridW / 2;
                const dy = y - gridH / 2;
                const dist = Math.sqrt(dx * dx + dy * dy);
                let threshold = (theme === 3 || theme === 5) ? 0.35 : 0.45;
                if (Math.random() > threshold + (dist * 0.05)) grid[i] = 1;
            }
        }

        if (theme !== 4) {
            for (let pass = 0; pass < 3; pass++) {
                const temp = new Int8Array(grid);
                for (let y = 0; y < gridH; y++) {
                    for (let x = 0; x < gridW; x++) {
                        let walls = 0;
                        for (let ny = y - 1; ny <= y + 1; ny++) {
                            for (let nx = x - 1; nx <= x + 1; nx++) {
                                if (nx < 0 || ny < 0 || nx >= gridW || ny >= gridH) walls++;
                                else if (grid[ny * gridW + nx] === 1) walls++;
                            }
                        }
                        if (walls > 4) temp[y * gridW + x] = 1;
                        else if (walls < 4) temp[y * gridW + x] = 0;
                    }
                }
                grid.set(temp);
            }
        }

        // 4. Final JS Rendering
        const palette = this.paletteManager.getPalette();
        for (let y = 0; y < gridH; y++) {
            for (let x = 0; x < gridW; x++) {
                const type = grid[y * gridW + x];
                const px = x * 16;
                const py = y * 16;
                const nN = (y > 0 && grid[(y - 1) * gridW + x] === type) ? 1 : 0;

                for (let dy = 0; dy < 16; dy++) {
                    for (let dx = 0; dx < 16; dx++) {
                        const globalX = px + dx;
                        const globalY = py + dy;
                        let colorIdx = 0;

                        if (type === 0) {
                            let base = 36;
                            if (theme === 2) base = 101;
                            if (theme === 3) base = 81;
                            const wave = Math.sin(globalX * 0.15 + globalY * 0.1) + Math.cos(globalY * 0.2);
                            colorIdx = base + Math.max(0, Math.min(4, Math.floor((wave + 2) / 4 * 5)));
                        } else {
                            let base = 41;
                            if (theme === 1) base = 76;
                            if (theme === 2) base = 56;
                            if (theme === 3) base = 66;
                            if (theme === 4) base = 16;
                            if (theme === 5) base = 61;
                            const noise = (Math.sin(globalX * 1.5) * Math.cos(globalY * 1.5) > 0.5) ? 1 : 0;
                            let shade = 2 + noise;
                            if (theme === 4 && (globalX % 16 === 0 || globalY % 16 === 0)) shade = 0;
                            if (nN === 0 && dy < 2) shade = 0;
                            colorIdx = base + Math.max(0, Math.min(4, shade));
                        }
                        const drawColor = (palette && palette[colorIdx]) ? palette[colorIdx] : "#000";
                        renderer.drawPixel(globalX, globalY, drawColor);
                    }
                }
            }
        }
    }
}

/**
 * TerrainGenerator: 지형 에셋 생성을 총괄하는 클래스입니다.
 */
export class TerrainGenerator {
    /**
     * 지형 제너레이터 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.name = "generators.terrain";
        this.width = 64;
        this.height = 64;
        /** @type {TerrainStrategy} 지형 생성 알고리즘 전략 */
        this.strategy = new TerrainStrategy(paletteManager);
        this.params = this.strategy.params;
    }

    /**
     * 지형 제너레이터의 이름을 반환합니다.
     * @returns {string} 제너레이터 이름
     */
    getName() { return this.name; }

    /**
     * 지형 에셋을 생성합니다.
     * @param {AssetRenderer} r - 렌더러
     * @param {number} w - 너비
     * @param {number} h - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    async generate(r, w, h, rng, p) { await this.strategy.generate(r, w, h, rng, p); }
}
