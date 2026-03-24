/**
 * AssetRegistry: 프로젝트의 모든 에셋 제너레이터를 관리하는 중앙 등록소입니다.
 * 카테고리별 검색 및 ID 기반 제너레이터 조회를 지원합니다.
 */
export class AssetRegistry {
    /**
     * 에셋 등록소 생성자
     */
    constructor() {
        /** @type {Map<string, Object[]>} 카테고리명 -> 제너레이터 인스턴스 배열 */
        this.categories = new Map();
        /** @type {Map<string, Object>} 제너레이터 ID -> 제너레이터 인스턴스 */
        this.generators = new Map();
    }

    /**
     * 새로운 제너레이터 클래스를 등록소에 등록합니다.
     * @param {Function} GeneratorClass - 등록할 제너레이터 클래스
     * @param {...any} args - 클래스 생성자에 전달할 인자
     */
    register(GeneratorClass, ...args) {
        if (!GeneratorClass.meta) {
            console.warn(`[AssetRegistry] ${GeneratorClass.name} 등록 건너뜀: 메타데이터(meta)가 없습니다.`);
            return;
        }

        const instance = new GeneratorClass(...args);
        const meta = GeneratorClass.meta;

        // 카테고리별 등록
        if (!this.categories.has(meta.category)) {
            this.categories.set(meta.category, []);
        }
        this.categories.get(meta.category).push(instance);

        // ID별 등록
        this.generators.set(meta.id, instance);

        console.log(`[AssetRegistry] 등록 완료: ${meta.name} (${meta.id})`);
    }

    /**
     * 등록된 모든 카테고리 목록을 반환합니다.
     * @returns {string[]} 카테고리명 배열
     */
    getAllCategories() {
        return Array.from(this.categories.keys());
    }

    /**
     * 특정 카테고리에 속한 제너레이터 목록을 반환합니다.
     * @param {string} category - 조회할 카테고리명
     * @returns {Object[]} 제너레이터 인스턴스 배열
     */
    getByCategory(category) {
        return this.categories.get(category) || [];
    }

    /**
     * 특정 ID를 가진 제너레이터를 반환합니다.
     * @param {string} id - 제너레이터 ID
     * @returns {Object|undefined} 제너레이터 인스턴스
     */
    getGenerator(id) {
        return this.generators.get(id);
    }

    /**
     * 등록된 모든 제너레이터 인스턴스를 반환합니다.
     * @returns {Object[]} 모든 제너레이터 인스턴스 배열
     */
    getAllGenerators() {
        return Array.from(this.generators.values());
    }
}

// 싱글톤 인스턴스 내보내기
export const assetRegistry = new AssetRegistry();
