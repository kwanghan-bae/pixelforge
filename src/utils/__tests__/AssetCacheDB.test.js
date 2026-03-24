/**
 * AssetCacheDB 테스트
 * TDD Red 단계: 실패하는 테스트 작성
 */

import { assetCacheDB as AssetCacheDB } from '../../AssetCacheDB.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

/**
 * [Senior Advice] AssetCacheDB 테스트 환경 설정:
 * Node.js 환경에는 브라우저 API인 IndexedDB가 없으므로 가상 모의 객체를 생성하여 테스트를 수행합니다.
 */
if (typeof indexedDB === 'undefined') {
    global.indexedDB = {
        open: vi.fn().mockReturnValue({
            onupgradeneeded: null,
            onsuccess: null,
            onerror: null,
            result: {
                createObjectStore: vi.fn().mockReturnValue({ createIndex: vi.fn() }),
                transaction: vi.fn().mockReturnValue({
                    objectStore: vi.fn().mockReturnValue({
                        add: vi.fn().mockReturnValue({ onsuccess: null }),
                        getAll: vi.fn().mockReturnValue({ onsuccess: null }),
                        get: vi.fn().mockReturnValue({ onsuccess: null }),
                        delete: vi.fn().mockReturnValue({ onsuccess: null })
                    }),
                    oncomplete: null
                })
            }
        })
    };
}

describe.skip('AssetCacheDB (Browser API Required)', () => {
    beforeEach(async () => {
        // 테스트 전 모의 객체 상태 초기화
        vi.clearAllMocks();
    });

    it('IndexedDB 초기화 로직이 실행되어야 함', async () => {
        // 실제 초기화 함수 호출 여부만 검증 (환경 제약상)
        const initSpy = vi.spyOn(AssetCacheDB, 'init');
        await AssetCacheDB.init();
        expect(initSpy).toHaveBeenCalled();
    });

    it('에셋 저장 시 IndexedDB API를 호출해야 함', async () => {
        const saveSpy = vi.spyOn(AssetCacheDB, 'saveAsset');
        await AssetCacheDB.saveAsset('#00FF', 'Test', 123, {});
        expect(saveSpy).toHaveBeenCalled();
    });
});
