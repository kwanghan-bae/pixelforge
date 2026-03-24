import { describe, it, expect, vi, beforeEach } from 'vitest';
import { DebounceManager } from '../src/utils/DebounceManager.js';

describe('DebounceManager', () => {
    let debounceManager;
    let mockFn;

    beforeEach(() => {
        vi.useFakeTimers();
        debounceManager = new DebounceManager();
        mockFn = vi.fn();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('지정된 지연 시간 후에만 함수를 실행해야 함', () => {
        debounceManager.debounce('test-key', mockFn, 100);

        expect(mockFn).not.toHaveBeenCalled();

        vi.advanceTimersByTime(100);

        expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('지연 시간 내에 여러 호출이 들어오면 마지막 호출만 실행해야 함', () => {
        debounceManager.debounce('test-key', mockFn, 100);
        debounceManager.debounce('test-key', mockFn, 100);
        debounceManager.debounce('test-key', mockFn, 100);

        vi.advanceTimersByTime(100);

        expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('서로 다른 키는 독립적으로 동작해야 함', () => {
        const mockFn2 = vi.fn();

        debounceManager.debounce('key1', mockFn, 100);
        debounceManager.debounce('key2', mockFn2, 100);

        vi.advanceTimersByTime(100);

        expect(mockFn).toHaveBeenCalledTimes(1);
        expect(mockFn2).toHaveBeenCalledTimes(1);
    });

    it('지연 시간이 지나기 전에 같은 키로 호출하면 타이머가 취소되어야 함', () => {
        debounceManager.debounce('test-key', mockFn, 100);

        vi.advanceTimersByTime(50);
        expect(mockFn).not.toHaveBeenCalled();

        debounceManager.debounce('test-key', mockFn, 100);

        vi.advanceTimersByTime(50);
        expect(mockFn).not.toHaveBeenCalled();

        vi.advanceTimersByTime(50);
        expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('이미 완료된 타이머는 내부 맵에서 제거되어야 함', () => {
        debounceManager.debounce('test-key', mockFn, 100);
        vi.advanceTimersByTime(100);

        expect(debounceManager.timers.size).toBe(0);
    });

    it('지연 시간을 지정하지 않으면 기본값(100ms)을 사용해야 함', () => {
        debounceManager.debounce('test-key', mockFn);

        vi.advanceTimersByTime(100);

        expect(mockFn).toHaveBeenCalledTimes(1);
    });
});
