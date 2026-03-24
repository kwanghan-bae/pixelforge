import { parseMask } from '../../data/masks.js';
import { Layer } from '../../core/Layer.js';
// [Senior Advice] src/data/dbLoader.js 모듈은 실제로 존재하며 프로젝트의 모든 JSON DB를 통합 로드합니다.
import { DB } from '../../data/dbLoader.js';

/** @type {Array} 몬스터 외형 및 특성 정보를 담고 있는 데이터베이스 */
const MonstersDB = DB.monsters;
/** @type {Array} 캐릭터 직업 및 디자인 키워드를 담고 있는 데이터베이스 */
const CharactersDB = DB.characters;

/**
 * CreatureStrategy: 몬스터 및 캐릭터(크리처) 생성을 담당하는 전략 클래스입니다.
 * 외부 데이터베이스(JSON)의 키워드를 기반으로 외형을 조합합니다.
 */
export class CreatureStrategy {
    /**
     * 크리처 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (카테고리, 인덱스) */
        this.params = {
            category: { label: "params.creature_cat", value: 0, min: 0, max: 1 },
            index: { label: "params.creature_idx", value: 0, min: 0, max: 499 }
        };
    }

    /**
     * 크리처를 생성하고 렌더러에 그립니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 파라미터
     */
    generate(renderer, width, height, rng, p) {
        const db = p.category === 0 ? MonstersDB : CharactersDB;
        const entry = db[p.index % db.length] || {};
        const keywords = (entry['핵심 디자인 키워드 (3개)'] || "").toLowerCase();

        const canvasLayer = new Layer(32, 32);

        // --- 다층 구조 범용 조합 (Multi-Layer Universal Composition) ---

        // 1. 신체 (Body)
        this.applyPart(canvasLayer, keywords.includes('짐승') ? 'base_beast' : 'base_human');

        // 2. 의상 (Outfit)
        if (keywords.includes('철갑')) this.applyPart(canvasLayer, 'outfit_armor_heavy');
        else if (keywords.includes('비단')) this.applyPart(canvasLayer, 'robe_silk_hq');

        // 3. 머리 및 얼굴 (Hair & Head)
        if (keywords.includes('상투')) this.applyPart(canvasLayer, 'hair_topknot');
        else if (keywords.includes('탈')) this.applyPart(canvasLayer, 'head_mask_hahoetal');

        // 4. 액세서리 (Accessories)
        if (keywords.includes('날개')) this.applyPart(canvasLayer, 'parts_wings_small');
        if (keywords.includes('붓')) this.applyPart(canvasLayer, 'held_brush');

        // 최종 렌더링
        const palette = this.paletteManager.getPalette();
        const offX = Math.floor((width - 32) / 2);
        const offY = Math.floor((height - 32) / 2);

        for (let y = 0; y < 32; y++) {
            for (let x = 0; x < 32; x++) {
                const hex = canvasLayer.getPixel(x, y);
                if (hex === '00') continue;
                const colorIdx = Number.parseInt(hex, 16);
                renderer.drawPixel(offX + x, offY + y, palette[colorIdx] || "#fff");
            }
        }
    }

    /**
     * 특정 파츠 마스크를 레이어에 합성합니다.
     * @param {Layer} baseLayer - 대상 레이어
     * @param {string} partName - 파츠 이름
     */
    applyPart(baseLayer, partName) {
        // TODO: MaskManager 또는 CreatureMasks에서 파츠 마스크를 찾는 로직 구현 필요
        // 현재는 예시 구조만 유지함
        console.log(`[CreatureStrategy] 파츠 적용 시도: ${partName}`);
    }
}
