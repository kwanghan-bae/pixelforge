import { loadMask, parseMask } from '../../data/masks.js';
import { Layer } from '../../core/Layer.js';

/**
 * BuildingStrategy: 건물(가옥) 생성을 위한 전략 클래스입니다.
 * 기단, 벽면, 지붕 순서로 레이어를 합성하고 날씨 효과를 추가하여 최종 에셋을 생성합니다.
 */
export class BuildingStrategy {
    /**
     * 건물 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (스타일, 날씨, 크기) */
        this.params = {
            style: { label: "params.build_type", value: 0, min: 0, max: 2 },
            weather: { label: "params.ui_type", value: 0, min: 0, max: 2 }, // 0:없음, 1:비, 2:눈
            size: { label: "params.scale", value: 1, min: 1, max: 2 }
        };
    }

    /**
     * 건물 에셋을 생성합니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    async generate(renderer, width, height, rng, p) {
        const canvasLayer = new Layer(width, height);
        const palette = this.paletteManager.getPalette();

        // 1단계: 기단 (Foundation)
        await this.applyPart(canvasLayer, 'foundation', 'foundation_stone');

        // 2단계: 벽면 (Wall)
        await this.applyPart(canvasLayer, 'wall', p.style === 1 ? 'mid' : 'wall_mud_plain');

        // 3단계: 지붕 (Roof)
        await this.applyPart(canvasLayer, 'roof', p.style === 0 ? 'slope' : 'paljak');

        // 4단계: 실시간 날씨 효과 시뮬레이션 적용
        canvasLayer.applyWeather(p.weather, 30, rng);

        // 5단계: 최종 렌더링
        for (let y = 0; y < canvasLayer.height; y++) {
            for (let x = 0; x < canvasLayer.width; x++) {
                const hex = canvasLayer.getPixel(x, y);
                if (hex === '00' || hex === 0) continue;
                let colorIdx = Number.parseInt(hex, 16);
                const drawColor = (palette && palette[colorIdx]) ? palette[colorIdx] : (typeof hex === 'string' && hex.startsWith('#') ? hex : "#fff");
                renderer.drawPixel(x, y, drawColor);
            }
        }

        // 아무것도 그려지지 않았을 경우를 대비한 대체 점
        renderer.drawPixel(width / 2, height / 2, palette ? palette[1] : "#fff");
    }

    /**
     * 특정 부위의 마스크를 로드하여 레이어에 합성합니다.
     * @param {Layer} baseLayer - 대상 레이어
     * @param {string} subCategory - 하위 카테고리 (foundation, wall, roof 등)
     * @param {string} partName - 파츠 이름
     */
    async applyPart(baseLayer, subCategory, partName) {
        try {
            const maskData = await loadMask('building', subCategory, partName);
            if (!maskData) return;

            const { grid, width, height } = parseMask(maskData, 32, 32);
            
            const partLayer = new Layer(width, height);
            for (let i = 0; i < grid.length; i++) {
                const x = i % width;
                const y = Math.floor(i / width);
                if (grid[i] !== 0) {
                    partLayer.setPixel(x, y, grid[i].toString(16).padStart(2, '0'));
                }
            }
            baseLayer.merge(partLayer);
        } catch (e) {
            console.error(`[BuildingStrategy] ${partName} 적용 중 오류 발생:`, e);
        }
    }
}
