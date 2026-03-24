/**
 * Asset Cache Database: IndexedDB를 이용한 에셋 캐싱 모듈.
 * 생성된 에셋 데이터를 브라우저 로컬 저장소에 보관하여 재사용성을 높입니다.
 */

import { HexCodec } from './core/HexCodec.js';

/** @type {string} 데이터베이스 이름 */
const DB_NAME = 'UniPixelAssetCache';
/** @type {string} 오브젝트 스토어 이름 */
const STORE_NAME = 'assets';
/** @type {number} 데이터베이스 버전 */
const DB_VERSION = 1;

/**
 * AssetCacheDB 클래스: IndexedDB와의 통신을 담당합니다.
 */
class AssetCacheDB {
    /**
     * AssetCacheDB 생성자
     */
    constructor() {
        /** @type {IDBDatabase|null} 데이터베이스 인스턴스 */
        this.db = null;
        /** @type {Promise|null} 초기화 진행 상태를 담는 Promise */
        this.initPromise = null;
    }

    /**
     * IndexedDB 초기화 및 데이터베이스 연결
     */
    async init() {
        if (this.initPromise) return this.initPromise;

        this.initPromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                    console.log('[AssetCacheDB] ObjectStore 생성 완료');
                }
            };
            
            request.onsuccess = (event) => {
                this.db = event.target.result;
                console.log('[AssetCacheDB] IndexedDB 연결 성공');
                resolve(this.db);
            };
            
            request.onerror = (event) => {
                console.error('[AssetCacheDB] IndexedDB 에러:', event.target.error);
                reject(event.target.error);
            };
            
            request.onblocked = () => {
                console.warn('[AssetCacheDB] IndexedDB 차단됨');
            };
        });

        return this.initPromise;
    }

    /**
     * 생성된 에셋을 데이터베이스에 저장합니다.
     * @param {string} hexData - 에셋의 16진수 데이터
     * @param {string} name - 에셋 이름
     * @param {number} seed - 생성 시 사용된 시드 값
     * @param {Object} params - 생성 파라미터
     */
    async saveAsset(hexData, name, seed, params) {
        if (!this.db) await this.init();
        
        const transaction = this.db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        
        const id = `${name}_${Date.now()}`;
        const asset = {
            id,
            name,
            seed,
            hexData,
            params,
            timestamp: Date.now()
        };
        
        return new Promise((resolve, reject) => {
            const request = store.add(asset);
            request.onsuccess = () => resolve(id);
            request.onerror = () => reject(request.error);
        });
    }

    /**
     * 저장된 모든 에셋 목록을 가져옵니다. (최신순 정렬)
     */
    async getAllAssets() {
        if (!this.db) await this.init();
        
        const transaction = this.db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();
        
        return new Promise((resolve, reject) => {
            request.onsuccess = () => {
                const assets = request.result;
                resolve(assets.sort((a, b) => b.timestamp - a.timestamp));
            };
            request.onerror = () => reject(request.error);
        });
    }

    /**
     * 특정 ID의 에셋 정보를 조회합니다.
     */
    async getAsset(id) {
        if (!this.db) await this.init();
        
        const transaction = this.db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.get(id);
        
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    /**
     * 특정 ID의 에셋을 삭제합니다.
     */
    async deleteAsset(id) {
        if (!this.db) await this.init();
        
        const transaction = this.db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(id);
        
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }
}

/** @type {AssetCacheDB} 싱글톤 AssetCacheDB 인스턴스 */
export const assetCacheDB = new AssetCacheDB();
