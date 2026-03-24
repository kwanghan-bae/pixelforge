import { Generator } from '../core/Generator.js';
import { ModularArmorStrategy } from './armor/ModularArmorStrategy.js';

/**
 * EquipmentGenerator 클래스는 각종 장비(Equipment) 에셋 생성을 총괄하는 제너레이터입니다.
 * 현재는 주로 방어구를 처리하며, 내부적으로 ModularArmorStrategy를 사용합니다.
 */
export class EquipmentGenerator extends Generator {
    /**
     * EquipmentGenerator 인스턴스를 초기화합니다.
     * 
     * @param {PaletteManager} paletteManager - 장비 색상 적용을 위한 팔레트 관리 객체
     */
    constructor(paletteManager) {
        super("generators.equipment", 64, 64);
        
        /** 
         * 장비 생성의 실제 로직을 수행하는 전략 객체입니다.
         * @type {ModularArmorStrategy} 
         */
        this.strategy = new ModularArmorStrategy(paletteManager);
        
        /**
         * 제너레이터에서 사용할 파라미터 설정입니다. 전략 객체로부터 가져옵니다.
         * @type {Object}
         */
        this.params = this.strategy.params;
    }

    /**
     * 제너레이터의 고유 이름을 반환합니다.
     * 
     * @returns {string} 제너레이터 식별 이름 ("generators.equipment")
     */
    getName() {
        return "generators.equipment";
    }

    /**
     * 장비 에셋을 실제로 생성(렌더링)합니다.
     * 
     * @param {Object} r - 렌더러 객체
     * @param {number} w - 에셋의 너비
     * @param {number} h - 에셋의 높이
     * @param {Object} rng - 난수 생성기 객체
     * @param {Object} p - 생성 옵션 파라미터
     * @param {Object} [manifestMaskData=null] - 마스크 매니페스트 데이터 (선택 사항)
     */
    generate(r, w, h, rng, p, manifestMaskData = null) {
        this.strategy.generate(r, w, h, rng, p, manifestMaskData);
    }
}
