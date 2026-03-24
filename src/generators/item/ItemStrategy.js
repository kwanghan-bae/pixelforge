import { Layer } from '../../core/Layer.js';
import { HexCodec } from '../../core/HexCodec.js';
// [Senior Advice] src/data/dbLoader.js 모듈은 실제로 존재하며 통합 데이터 관리 계층입니다.
import { DB } from '../../data/dbLoader.js';

/** @type {Array} 아이템 명칭 및 재질 키워드를 담고 있는 데이터베이스 */
const ItemsDB = DB.items;

/**
 * ItemStrategy: 무기 및 아이템 생성을 담당하는 전략 클래스입니다.
 * 아이템 데이터베이스의 키워드를 분석하여 재질과 형태를 결정합니다.
 */
export class ItemStrategy {
    /**
     * 아이템 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
    }

    /**
     * 아이템을 생성하고 렌더러에 그립니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} params - 파라미터
     */
    generate(renderer, width, height, rng, params) {
        const entries = ItemsDB;
        let entry = entries[0];
        if (params.itemIdx !== undefined) {
            entry = entries[params.itemIdx % entries.length];
        } else {
            entry = entries[Math.floor(rng.random() * entries.length)];
        }

        const name = (entry['이름(명칭)'] || "Unknown Item").toLowerCase();
        const keywords = (entry['핵심 디자인 키워드 (3개)'] || "").toLowerCase();

        // 1. 키워드로부터 재질(Material) 결정
        let materialRamp = 16; // 기본 무쇠 (Iron)
        if (keywords.includes('황금') || keywords.includes('gold')) materialRamp = 21; // 황동/금
        else if (keywords.includes('비취') || keywords.includes('jade')) materialRamp = 26; // 비취
        else if (keywords.includes('붉은') || keywords.includes('red')) materialRamp = 31; // 주칠
        else if (keywords.includes('청') || keywords.includes('blue')) materialRamp = 36; // 쪽빛
        else if (keywords.includes('나무') || keywords.includes('wood')) materialRamp = 61; // 나무
        else if (keywords.includes('종이') || keywords.includes('paper')) materialRamp = 56; // 종이

        // 심도 깊은 매핑 (Simdo-gipge)
        else if (keywords.includes('자주') || keywords.includes('purple')) materialRamp = 66; // 자주 명주
        else if (keywords.includes('연두') || keywords.includes('light green')) materialRamp = 71; // 연두 명주
        else if (keywords.includes('복숭아') || keywords.includes('peach')) materialRamp = 76; // 복사색
        else if (keywords.includes('호박') || keywords.includes('amber')) materialRamp = 86; // 호박 보석
        else if (keywords.includes('산호') || keywords.includes('coral')) materialRamp = 91; // 산호 보석
        else if (keywords.includes('자수정') || keywords.includes('amethyst')) materialRamp = 96; // 자수정 보석
        else if (keywords.includes('백옥') || keywords.includes('white jade')) materialRamp = 101; // 백옥 보석
        else if (keywords.includes('물') || keywords.includes('water')) materialRamp = 106; // 물/얼음
        else if (keywords.includes('불') || keywords.includes('fire')) materialRamp = 111; // 불/화염
        else if (keywords.includes('혼') || keywords.includes('spirit')) materialRamp = 116; // 영혼

        const canvasLayer = new Layer(32, 32);

        // --- 다층 구조 범용 조립 (Multi-Layer Universal Assembly) ---

        // 1. 칼날/본체 선택
        let blade = 'blade_straight_hq';
        if (name.includes('칠지도')) blade = 'blade_chiljido';
        else if (name.includes('용')) blade = 'blade_dragon_high';
        else if (name.includes('낫')) blade = 'blade_scythe_death';

        // 재질 적용하여 그리기
        this.applyPart(canvasLayer, blade, true, materialRamp);

        // 2. 코등이/장식 (용 아이템은 금색, 나머지는 재질에 맞춤)
        const guard = name.includes('용') ? 'guard_dragon' : 'guard_basic';
        const guardMat = name.includes('용') ? 21 : materialRamp;
        this.applyPart(canvasLayer, guard, true, guardMat);

        // 3. 손잡이 (기본 나무 재질)
        this.applyPart(canvasLayer, 'hilt_basic', true, 61);

        // --- 최종 셰이딩 및 렌더링 ---
        const palette = this.paletteManager.getPalette();
        renderer.putImageData(HexCodec.indicesToImageData(canvasLayer.buffer, 32, palette));
    }

    /**
     * 특정 파츠를 레이어에 그립니다.
     * @param {Layer} baseLayer - 대상 레이어
     * @param {string} partName - 파츠 이름
     * @param {boolean} usePrimaryColor - 기본 색상 사용 여부
     * @param {number} colorRampBase - 색상 램프 기준 인덱스
     */
    applyPart(baseLayer, partName, usePrimaryColor = false, colorRampBase = 16) {
        const nativeCore = require('../../../tools/mask-processor/index.js');
        if (nativeCore && nativeCore.render_item_part) {
            nativeCore.render_item_part(baseLayer.buffer, baseLayer.width, baseLayer.height, partName, colorRampBase);
        } else {
            // [JS Fallback]
            const cx = Math.floor(baseLayer.width / 2);
            if (partName.includes('blade')) {
                this.drawRect(baseLayer, cx - 2, 4, 4, 20, colorRampBase);
            } else if (partName.includes('guard')) {
                this.drawRect(baseLayer, cx - 6, 20, 12, 4, colorRampBase);
            } else if (partName.includes('hilt')) {
                this.drawRect(baseLayer, cx - 1, 24, 2, 6, 61);
            }
        }
    }

    /**
     * 레이어에 굴곡(Bend) 효과를 적용합니다.
     */
    applyBend(layer, amount) {
        const newLayer = new Layer(layer.width, layer.height);
        for (let y = 0; y < layer.height; y++) {
            const shift = Math.floor(Math.sin((y / layer.height) * Math.PI) * amount);
            for (let x = 0; x < layer.width; x++) {
                const srcX = x - shift;
                if (srcX >= 0 && srcX < layer.width) {
                    newLayer.setPixel(x, y, layer.getPixel(srcX, y));
                }
            }
        }
        return newLayer;
    }

    /**
     * 직사각형을 그립니다.
     * @param {Layer} layer - 대상 레이어
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {number} w - 너비
     * @param {number} h - 높이
     * @param {number} colorIdx - 색상 인덱스
     */
    drawRect(layer, x, y, w, h, colorIdx) {
        for (let i = x; i < x + w; i++) {
            for (let j = y; j < y + h; j++) {
                if (i >= 0 && i < layer.width && j >= 0 && j < layer.height) {
                    layer.setPixel(i, j, colorIdx.toString(16).padStart(2, '0'));
                }
            }
        }
    }
}
