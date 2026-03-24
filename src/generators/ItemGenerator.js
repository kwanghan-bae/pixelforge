import { Generator } from '../core/Generator.js';
import { ItemStrategy } from './item/ItemStrategy.js';

/**
 * ItemGenerator 클래스는 일반 아이템(소모품, 재료 등) 에셋 생성을 총괄하는 제너레이터입니다.
 * 내부적으로 ItemStrategy를 사용하여 다양한 형태의 아이템을 생성합니다.
 */
export class ItemGenerator extends Generator {
    /**
     * ItemGenerator 인스턴스를 초기화합니다.
     * 
     * @param {PaletteManager} paletteManager - 아이템 색상 적용을 위한 팔레트 관리 객체
     */
    constructor(paletteManager) {
        super("generators.item", 64, 64);
        
        /** 
         * 아이템 생성의 실제 로직을 수행하는 전략 객체입니다.
         * @type {ItemStrategy} 
         */
        this.strategy = new ItemStrategy(paletteManager);
        
        /**
         * 제너레이터에서 사용할 파라미터 설정입니다. 전략 객체로부터 가져옵니다.
         * @type {Object}
         */
        this.params = this.strategy.params;
    }

    /**
     * 제너레이터의 고유 이름을 반환합니다.
     * 
     * @returns {string} 제너레이터 식별 이름 ("generators.item")
     */
    getName() {
        return "generators.item";
    }

    /**
     * 아이템 에셋을 실제로 생성(렌더링)합니다.
     * 
     * @param {Object} r - 렌더러 객체
     * @param {number} w - 에셋의 너비
     * @param {number} h - 에셋의 높이
     * @param {Object} rng - 난수 생성기 객체
     * @param {Object} p - 생성 옵션 파라미터
     * @returns {Promise<void>|void} 생성 프로세스 완료
     */
    generate(r, w, h, rng, p) {
        return this.strategy.generate(r, w, h, rng, p);
    }
}
