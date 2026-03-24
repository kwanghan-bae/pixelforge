/**
 * 에셋 생성을 위한 최상위 추상 베이스 클래스입니다.
 * 모든 구체적인 제너레이터(Armor, Building 등)는 이 클래스를 상속받아야 합니다.
 */
export class BaseGenerator {
    /**
     * 제너레이터의 메타데이터 정의입니다.
     * @type {Object}
     * @property {string} id - 제너레이터의 고유 식별자
     * @property {string} name - 사용자에게 표시될 제너레이터 이름
     * @property {string} category - 제너레이터가 속한 카테고리
     * @property {string} icon - UI에서 사용할 이모지 아이콘
     */
    static meta = {
        id: 'base_gen',
        name: 'Base Generator',
        category: 'NONE',
        icon: '❓'
    };

    /**
     * BaseGenerator 인스턴스를 초기화합니다.
     */
    constructor() {
        /**
         * 제너레이터에서 사용할 파라미터 객체입니다.
         * @type {Object}
         */
        this.params = {};
    }

    /**
     * 제너레이터의 이름을 반환합니다.
     * @returns {string} 제너레이터 이름
     */
    getName() {
        return this.constructor.meta.name;
    }

    /**
     * 제너레이터의 고유 ID를 반환합니다.
     * @returns {string} 제너레이터 ID
     */
    getId() {
        return this.constructor.meta.id;
    }

    /**
     * 제너레이터의 카테고리를 반환합니다.
     * @returns {string} 제너레이터 카테고리
     */
    getCategory() {
        return this.constructor.meta.category;
    }

    /**
     * 제너레이터의 아이콘을 반환합니다.
     * @returns {string} 제너레이터 아이콘
     */
    getIcon() {
        return this.constructor.meta.icon;
    }

    /**
     * 제너레이터에서 사용하는 파라미터 스키마를 정의합니다.
     * 서브클래스에서 오버라이드하여 구체적인 스키마를 정의해야 합니다.
     * @returns {Object} 파라미터 스키마 정의 객체
     */
    getSchema() {
        return {};
    }

    /**
     * 실제 에셋 생성 로직을 수행합니다.
     * 서브클래스에서 반드시 구현(오버라이드)해야 하는 추상 메서드입니다.
     * 
     * @param {Object} renderer - 에셋을 그릴 렌더러 객체
     * @param {number} width - 생성할 에셋의 너비
     * @param {number} height - 생성할 에셋의 높이
     * @param {Object} rng - 난수 생성을 위한 Random Number Generator 객체
     * @param {Object} params - 생성 시 사용할 파라미터 값들
     * @throws {Error} 서브클래스에서 구현되지 않았을 경우 에러를 발생시킵니다.
     * @returns {Promise<void>}
     */
    async generate(renderer, width, height, rng, params) {
        throw new Error("generate() not implemented");
    }
}
