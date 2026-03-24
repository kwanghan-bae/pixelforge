
import { BaseGenerator } from './BaseGenerator.js';

/**
 * 에셋 생성이 준비되지 않았을 때 임시로 사용되는 플레이스홀더 생성기 클래스입니다.
 * 기본 배경과 'X'자 패턴을 그려 시각적으로 미구현 상태임을 나타냅니다.
 */
export class PlaceholderGenerator extends BaseGenerator {
    /**
     * @param {Object} meta - 생성기 메타데이터 (id, name, category, icon 등)
     */
    constructor(meta) {
        super();
        /** 인스턴스별 메타데이터를 저장합니다. */
        this.constructorMeta = meta;
    }

    /** 생성기의 이름을 반환합니다. */
    getName() { return this.constructorMeta.name; }
    /** 생성기의 고유 ID를 반환합니다. */
    getId() { return this.constructorMeta.id; }
    /** 생성기의 카테고리를 반환합니다. */
    getCategory() { return this.constructorMeta.category; }
    /** 생성기의 아이콘(이모지 등)을 반환합니다. */
    getIcon() { return this.constructorMeta.icon; }

    /** 생성기가 요구하는 파라미터 스키마를 반환합니다. 플레이스홀더는 파라미터가 없습니다. */
    getSchema() {
        return {};
    }

    /**
     * 플레이스홀더 이미지를 생성합니다.
     * @param {Object} renderer - 렌더링 엔진 객체
     * @param {number} width - 이미지 너비
     * @param {number} height - 이미지 높이
     * @param {Object} rng - 난수 생성기
     * @param {Object} params - 생성 파라미터
     */
    async generate(renderer, width, height, rng, params) {
        // 어두운 배경으로 채우기
        renderer.fill('111111');

        // 플레이스홀더임을 나타내는 'X'자 패턴 그리기
        const color = '555555';
        for (let i = 0; i < 32; i++) {
            renderer.drawPixel(i, i, color);
            renderer.drawPixel(31 - i, i, color);
        }
    }
}

/**
 * 특정 메타데이터를 가진 플레이스홀더 생성기 클래스를 동적으로 생성하는 팩토리 함수입니다.
 * @param {string} id - 고유 ID
 * @param {string} name - 표시 이름
 * @param {string} category - 카테고리
 * @param {string} icon - 아이콘
 * @returns {Function} PlaceholderGenerator를 상속받은 클래스
 */
export function createPlaceholder(id, name, category, icon) {
    return class extends PlaceholderGenerator {
        /** 정적 메타데이터 저장 */
        static meta = { id, name, category, icon };
        constructor() {
            super({ id, name, category, icon });
            /** 생성 시 전달받은 메타데이터를 설정합니다. */
            this.constructorMeta = { id, name, category, icon };
        }
    }
}
