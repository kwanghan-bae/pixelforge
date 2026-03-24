/**
 * DebounceManager
 * 함수 호출을 지연시켜 빈번한 호출을 방지합니다.
 */
export class DebounceManager {
    constructor() {
        this.timers = new Map();
    }

    /**
     * 지정된 지연 시간 후에 함수를 실행합니다.
     * 지연 시간 내에 같은 키로 다시 호출하면 이전 타이머를 취소합니다.
     *
     * @param {string} key - 타이머 식별용 키
     * @param {Function} fn - 실행할 함수
     * @param {number} delay - 지연 시간 (ms), 기본값 100ms
     */
    debounce(key, fn, delay = 100) {
        if (this.timers.has(key)) {
            clearTimeout(this.timers.get(key));
        }

        const timer = setTimeout(() => {
            fn();
            this.timers.delete(key);
        }, delay);

        this.timers.set(key, timer);
    }

    /**
     * 모든 타이머를 정리합니다.
     */
    clear() {
        for (const timer of this.timers.values()) {
            clearTimeout(timer);
        }
        this.timers.clear();
    }
}
