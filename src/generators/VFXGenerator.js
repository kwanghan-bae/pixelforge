import { Generator } from '../core/Generator.js';
import { ModularVFXStrategy } from './vfx/ModularVFXStrategy.js';

/**
 * VFXGenerator 클래스는 파티클, 마법 효과 등 시각 효과(VFX) 에셋 생성을 총괄하는 제너레이터입니다.
 * 내부적으로 ModularVFXStrategy를 사용하여 다양한 형태의 특수 효과를 생성합니다.
 */
export class VFXGenerator extends Generator {
    /**
     * VFXGenerator 인스턴스를 초기화합니다.
     * 
     * @param {PaletteManager} paletteManager - VFX 색상 적용을 위한 팔레트 관리 객체
     */
    constructor(paletteManager) {
        super("generators.vfx", 64, 64);
        
        /** 
         * VFX 생성의 실제 로직을 수행하는 전략 객체입니다.
         * @type {ModularVFXStrategy} 
         */
        this.strategy = new ModularVFXStrategy(paletteManager);
        
        /**
         * 제너레이터에서 사용할 파라미터 설정입니다. 전략 객체로부터 가져옵니다.
         * @type {Object}
         */
        this.params = this.strategy.params;
    }

    /**
     * 제너레이터의 고유 이름을 반환합니다.
     * 
     * @returns {string} 제너레이터 식별 이름 ("generators.vfx")
     */
    getName() {
        return "generators.vfx";
    }

    /**
     * VFX 에셋을 실제로 생성(렌더링)합니다.
     * 
     * @param {Object} r - 렌더러 객체
     * @param {number} w - 에셋의 너비
     * @param {number} h - 에셋의 높이
     * @param {Object} rng - 난수 생성기 객체
     * @param {Object} p - 생성 옵션 파라미터
     * @param {Object} [manifestItem=null] - 매니페스트 아이템 데이터 (선택 사항)
     * @param {Object} [maskData=null] - 마스크 데이터 (선택 사항)
     * @returns {Promise<void>|void} 생성 프로세스 완료
     */
    generate(r, w, h, rng, p, manifestItem = null, maskData = null) {
        return this.strategy.generate(r, w, h, rng, p, manifestItem, maskData);
    }
}
