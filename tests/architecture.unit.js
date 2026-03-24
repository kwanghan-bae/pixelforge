import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

/**
 * 테스트 어설션을 위한 유틸리티 객체입니다.
 * @param {*} val - 검증할 값입니다.
 * @returns {Object} 어설션 메서드를 포함하는 객체입니다.
 */
const expect = (val) => ({
    /**
     * 값이 항목을 포함하는지 확인합니다.
     * @param {*} item - 포함 여부를 확인할 항목입니다.
     */
    toContain: (item) => assert.ok(val.includes(item), `Expected ${val} to contain ${item}`),
    /**
     * 값의 길이를 확인합니다.
     * @param {number} len - 기대하는 길이입니다.
     */
    toHaveLength: (len) => assert.equal(val.length, len, `Expected length ${len}, got ${val.length}`),
    /**
     * 값이 특정 클래스의 인스턴스인지 확인합니다.
     * @param {Function} cls - 기대하는 클래스입니다.
     */
    toBeInstanceOf: (cls) => assert.ok(val instanceof cls, `Expected instance of ${cls.name}`),
    /**
     * 값이 기대하는 값과 동일한지 확인합니다.
     * @param {*} expected - 기대하는 값입니다.
     */
    toBe: (expected) => assert.equal(val, expected)
});

// 에셋 레지스트리 및 기본 생성자 임포트
import { AssetRegistry } from '../src/core/AssetRegistry.js';
import { BaseGenerator } from '../src/generators/BaseGenerator.js';

/**
 * 범용 에셋 아키텍처(Universal Asset Architecture)에 대한 테스트 스위트입니다.
 */
describe('Universal Asset Architecture', () => {
    /** @type {AssetRegistry} */
    let registry;

    /**
     * 테스트를 위한 모의(Mock) 생성자 클래스입니다.
     */
    class MockGenerator extends BaseGenerator {
        /**
         * 생성자의 메타데이터입니다.
         * @type {Object}
         */
        static meta = {
            id: 'gen_mock',
            name: 'Mock Gen',
            category: 'MOCK_CAT',
            icon: '🧪'
        };

        /**
         * 생성자의 파라미터 스키마를 반환합니다.
         * @returns {Object} 스키마 객체입니다.
         */
        getSchema() {
            return {
                testParam: { label: 'Test', value: 1 }
            };
        }

        /**
         * 모의 에셋을 생성합니다.
         * @async
         * @returns {Promise<Object>} 생성된 에셋 정보입니다.
         */
        async generate() {
            return { width: 32, height: 32 };
        }
    }

    /**
     * 각 테스트 실행 전에 실행되는 초기화 함수입니다.
     */
    beforeEach(() => {
        // 테스트 격리를 위해 매번 새로운 레지스트리 인스턴스를 생성합니다.
        registry = new AssetRegistry();
    });

    /**
     * 생성자를 등록하고 카테고리별로 조회할 수 있는지 확인합니다.
     */
    it('should register a generator and retrieve it by category', () => {
        registry.register(MockGenerator);

        const cats = registry.getAllCategories();
        expect(cats).toContain('MOCK_CAT');

        const gens = registry.getByCategory('MOCK_CAT');
        expect(gens).toHaveLength(1);
        expect(gens[0]).toBeInstanceOf(MockGenerator);
        expect(gens[0].getName()).toBe('Mock Gen');
    });

    /**
     * 동적 인스턴스 생성을 지원하는지 확인합니다.
     */
    it('should support dynamic instantiation', () => {
        registry.register(MockGenerator);
        const genInstance = registry.getGenerator('gen_mock');
        expect(genInstance).toBeInstanceOf(MockGenerator);
        expect(genInstance.getSchema().testParam.value).toBe(1);
    });

    /**
     * 동일한 카테고리에 여러 생성자를 등록할 수 있는지 확인합니다.
     */
    it('should handle multiple generators in same category', () => {
        /**
         * 두 번째 모의 생성자 클래스입니다.
         */
        class MockGen2 extends BaseGenerator {
            /** @type {Object} */
            static meta = { id: 'gen_mock_2', name: 'Mock 2', category: 'MOCK_CAT' };
        }
        registry.register(MockGenerator);
        registry.register(MockGen2);

        const gens = registry.getByCategory('MOCK_CAT');
        expect(gens).toHaveLength(2);
    });
});
