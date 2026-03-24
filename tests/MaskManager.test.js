import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MaskManager } from '../src/core/MaskManager.js';

/**
 * MaskManager 클래스 테스트 스위트
 * 마스크 데이터 로드(브라우저/Node), 쿼리 필터링 및 태그 추출 기능을 검증합니다.
 * 브라우저 환경을 시뮬레이션하기 위해 global.fetch를 모킹합니다.
 */
describe('MaskManager', () => {
    let maskManager;

    beforeEach(() => {
        maskManager = new MaskManager();
        // Reset global fetch mock if any
        global.fetch = vi.fn();
    });

    it('loadAll() (Browser) - manifest를 로드하고 등록해야 함', async () => {
        maskManager.isNode = false;
        const mockManifest = [
            { path: 'm.json', tags: { c: 'a', t: 'b' } }
        ];
        
        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => mockManifest
        });

        await maskManager.loadAll();

        expect(maskManager.isLoaded).toBe(true);
        expect(maskManager.masks.has('m')).toBe(true);
    });

    it('register()는 마스크를 등록하고 인덱싱해야 함', () => {
        const maskData = { meta: { region: 'k1' }, layers: [] };
        maskManager.register('a/b/c.json', maskData);

        expect(maskManager.masks.size).toBe(1);
        const entry = maskManager.masks.get('a.b.c');
        expect(entry).toBeDefined();
        expect(entry.tags.category).toBe('a');
    });

    it('query()는 다양한 조건으로 마스크를 필터링해야 함', () => {
        maskManager.register('a/b/c.json', { meta: { region: 'k1' } });
        maskManager.register('a/d/e.json', { meta: { region: 'k1' } });
        maskManager.register('x/y/z.json', { meta: { region: 'k2' } });

        // Category + Type
        expect(maskManager.query({ category: 'a', type: 'b' }).length).toBe(1);
        // Category only
        expect(maskManager.query({ category: 'a' }).length).toBe(2);
    });

    it('loadMask()는 이미 로드된 데이터를 반환하거나 새로 로드해야 함', async () => {
        const data = { v: 1 };
        maskManager.register('m.json', data);
        
        const result = await maskManager.loadMask('m');
        expect(result).toBe(data);
    });

    it('getRandom()은 조건에 맞는 마스크 데이터를 반환해야 함', () => {
        const data = { id: 1 };
        maskManager.register('a/b/c.json', data);
        
        const result = maskManager.getRandom({ category: 'a', type: 'b' });
        expect(result).toBe(data);
    });
});


