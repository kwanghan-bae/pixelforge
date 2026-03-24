/**
 * RNG (Random Number Generator): 시드(Seed) 기반의 난수 생성기입니다.
 * 동일한 시드 값을 사용하면 항상 동일한 난수 시퀀스를 생성하여 결과의 재현성을 보장합니다.
 */
export class RNG {
    /**
     * 난수 생성기 생성자
     * @param {number} seed - 초기 시드 값
     */
    constructor(seed) {
        this.seed = seed || 123456;
    }

    /**
     * 0과 1 사이의 난수를 생성합니다. (LCG 방식)
     * @returns {number} 0.0 ~ 1.0 사이의 난수
     */
    random() {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280;
    }

    /**
     * 특정 범위 내의 정수 난수를 생성합니다.
     * @param {number} min - 최소값 (포함)
     * @param {number} max - 최대값 (포함)
     * @returns {number} min ~ max 사이의 정수
     */
    range(min, max) {
        return Math.floor(this.random() * (max - min + 1)) + min;
    }
}
