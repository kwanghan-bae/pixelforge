/**
 * 마스크 데이터를 관리하고 로드하는 클래스
 */
export class MaskManager {
    /**
     * [constructor] 메서드는 MaskManager 인스턴스를 생성하고 초기화합니다.
     */
    constructor() {
        this.masks = new Map();
        this.loadingMasks = new Map();
        this.indices = { byType: new Map(), byStyle: new Map(), byRegion: new Map() };
        this.isLoaded = false;
        this.isNode = typeof process !== 'undefined' && process.versions != null && process.versions.node != null;
    }

    /**
     * [loadAll] 메서드는 모든 마스크 데이터를 로드합니다.
     */
    async loadAll() {
        if (this.isLoaded) return;
        if (!this.isNode) await this._loadAllBrowser();
        else await this._loadAllNode();
    }

    /**
     * [_loadAllBrowser] 메서드는 브라우저 환경에서 마스크 매니페스트를 로드합니다.
     */
    async _loadAllBrowser() {
        try {
            const response = await globalThis.fetch('/mask_manifest.json');
            const manifest = await response.json();
            manifest.forEach(item => this.register(item.path, null, null, item.tags));
            this.isLoaded = true;
        } catch (e) { console.warn("[MaskManager] Failed to load manifest:", e); }
    }

    /**
     * [_loadAllNode] 메서드는 Node.js 환경에서 마스크 디렉토리를 스캔하여 로드합니다.
     */
    async _loadAllNode() {
        try {
            const fs = await import('fs');
            const path = await import('path');
            const masksDir = path.join(process.cwd(), 'src', 'data', 'masks');
            if (fs.existsSync(masksDir)) {
                this._scanDirectory(fs, path, masksDir, masksDir);
                this.isLoaded = true;
            }
        } catch (e) { console.warn("MaskManager: Node load failed.", e); }
    }

    /**
     * [_scanDirectory] 메서드는 디렉토리를 재귀적으로 스캔하여 마스크 파일을 등록합니다.
     */
    _scanDirectory(fs, path, dir, baseDir) {
        fs.readdirSync(dir).forEach(file => {
            const fullPath = path.join(dir, file);
            if (fs.statSync(fullPath).isDirectory()) this._scanDirectory(fs, path, fullPath, baseDir);
            else if (file.endsWith('.json')) {
                const relativePath = 'src/data/masks/' + path.relative(baseDir, fullPath).replace(/\\/g, '/');
                this.register(relativePath, null, fullPath, null);
            }
        });
    }

    /**
     * [loadMask] 메서드는 ID 또는 경로로 특정 마스크를 로드합니다.
     */
    async loadMask(idOrPath) {
        const entry = this.masks.get(idOrPath);
        if (entry) return entry.data || this._loadByEntry(entry);
        throw new Error(`Mask not found: ${idOrPath}`);
    }

    /**
     * [_fetchData] 메서드는 마스크 데이터를 실제 소스에서 가져옵니다.
     */
    async _fetchData(entry) {
        if (!this.isNode) {
            const response = await globalThis.fetch(`/masks/${entry.path}`);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();
        }
        const fs = await import('fs');
        return JSON.parse(fs.readFileSync(entry.fullPath, 'utf-8'));
    }

    /**
     * [_loadByEntry] 메서드는 마스크 엔트리 정보를 바탕으로 실제 데이터를 로드합니다.
     */
    async _loadByEntry(entry) {
        if (this.loadingMasks.has(entry.id)) return this.loadingMasks.get(entry.id);
        const promise = (async () => {
            try {
                const maskData = await this._fetchData(entry);
                entry.data = maskData;
                if (!entry.tags) {
                    entry.tags = extractMaskTags(maskData, entry.id);
                    this._addToIndex(entry);
                }
                return maskData;
            } finally { this.loadingMasks.delete(entry.id); }
        })();
        this.loadingMasks.set(entry.id, promise);
        return promise;
    }

    /**
     * [register] 메서드는 새로운 마스크를 시스템에 등록합니다.
     */
    register(relativePath, data, fullPath = null, precomputedTags = null) {
        if (!relativePath) return;
        const { id, cleanPath } = generateMaskId(relativePath);
        const entry = { id, path: cleanPath, fullPath: fullPath || relativePath, data, 
            tags: precomputedTags || (data ? extractMaskTags(data, id) : null) };
        this.masks.set(id, entry);
        if (entry.tags) this._addToIndex(entry);
    }

    /**
     * [_addToIndex] 메서드는 마스크 엔트리를 검색 인덱스에 추가합니다.
     */
    _addToIndex(entry) {
        const typeKey = `${entry.tags.category}.${entry.tags.type}`;
        if (!this.indices.byType.has(typeKey)) this.indices.byType.set(typeKey, []);
        this.indices.byType.get(typeKey).push(entry);
    }

    /**
     * [getRandom] 메서드는 쿼리 조건에 맞는 무작위 마스크 데이터를 반환합니다.
     */
    getRandom(query) {
        const candidates = this.query(query);
        return candidates.length > 0 ? candidates[Math.floor(Math.random() * candidates.length)].data : null;
    }

    /**
     * [query] 메서드는 조건에 맞는 마스크 엔트리 목록을 검색합니다.
     */
    query(query) {
        const initial = getInitialCandidates(this.masks, this.indices, query);
        return query.region ? initial.filter(item => item.tags?.region === query.region) : initial;
    }
}

/**
 * [generateMaskId] 경로로부터 ID를 생성합니다.
 */
function generateMaskId(relativePath) {
    let cleanPath = relativePath.startsWith('src/data/masks/') ? relativePath.replace('src/data/masks/', '') : relativePath;
    return { id: cleanPath.replace(/\.json$/i, '').replace(/\//g, '.'), cleanPath };
}

/**
 * [extractMaskTags] 마스크 태그를 추출합니다.
 */
function extractMaskTags(data, id) {
    const parts = id.split('.');
    return { category: parts[0], type: parts[1], region: data?.meta?.region || 'common', style: data?.meta?.style || 'standard' };
}

/**
 * [getInitialCandidates] 초기 후보군을 필터링합니다.
 */
function getInitialCandidates(masks, indices, query) {
    if (query.category && query.type) return indices.byType.get(`${query.category}.${query.type}`) || [];
    if (query.category) return Array.from(masks.values()).filter(i => i.tags?.category === query.category);
    return Array.from(masks.values());
}

export const maskManager = new MaskManager();
