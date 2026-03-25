import { AssetRenderer } from './AssetRenderer.js';
import { i18n } from './LocaleManager.js';
import { MaskEditor } from './MaskEditor.js';
import { PaletteManager } from './PaletteManager.js';
import { maskManager } from './MaskManager.js';
import { assetRegistry } from './AssetRegistry.js';
import { UIManager } from './UIManager.js';
import { DebounceManager } from '../utils/DebounceManager.js';
import { AssetGrid } from '../components/AssetGrid.js';
import { NatureGenerator } from '../generators/NatureGenerator.js';
import { WeaponGenerator } from '../generators/WeaponGenerator.js';
import { BuildingGenerator } from '../generators/BuildingGenerator.js';
import { createPlaceholder } from '../generators/PlaceholderGenerator.js';
import { EasternPalette as EasternPremiumPalette } from './EasternPalette.js';
import { PALLS } from './Constants.js';

/** [App] UniPixel-8 메인 클래스입니다. */
export class App {
    /** [constructor] 초기화 수행 */
    constructor() {
        this.paletteManager = new PaletteManager();
        this.renderer = new AssetRenderer('unipixel-canvas');
        this.editor = new MaskEditor('editor-container');
        this.uiManager = new UIManager(this);
        this.renderCache = new Map();
        this.zoom = 12;
        this.debounceManager = new DebounceManager(150);
        this.render = this.render.bind(this);
    }

    /** [generators] 생성기 목록 */
    get generators() { return assetRegistry.getAllGenerators(); }

    /** [selectGenerator] 생성기 선택 */
    selectGenerator(idx) { this.currentGen = this.generators[idx]; }

    /** [setParams] 파라미터 설정 */
    setParams(p) {
        if (!this.currentGen || !p) return;
        Object.entries(p).forEach(([k, v]) => {
            if (this.currentGen.params[k]) this.currentGen.params[k].value = v;
        });
    }

    /** [regenerate] E2E 테스트 호환: render 재호출 */
    async regenerate() { await this.render(); }

    /** [init] 초기화 및 등록 */
    async init() {
        this.initPalette();
        [NatureGenerator, WeaponGenerator, BuildingGenerator].forEach(G => assetRegistry.register(G, this.paletteManager, maskManager));
        ['item', 'armor', 'vfx', 'ui', 'creature', 'character', 'terrain'].forEach(t =>
            assetRegistry.register(createPlaceholder('gen_' + t, 'generators.' + t, t.toUpperCase(), '📦'))
        );
        this.currentGen = assetRegistry.getAllGenerators()[0];
        this.uiManager.initUI();
        this.uiManager.initDragDrop();
        this.grid = new AssetGrid('grid-container');

        // URL 파라미터 기반 생성기/시드 선택 (e.g. ?gen=building&seed=1)
        const urlParams = new URLSearchParams(window.location.search);
        const genParam = urlParams.get('gen');
        const seedParam = urlParams.get('seed');

        if (genParam) {
            const gens = assetRegistry.getAllGenerators();
            const target = gens.find(g => {
                const className = g.constructor.name.replace('Generator', '').toLowerCase();
                const nameKey = (g.getName?.() || '').replace('generators.', '');
                return className === genParam || nameKey === genParam;
            });
            if (target) this.currentGen = target;
        }
        if (seedParam && this.currentGen?.params?.seed) {
            this.currentGen.params.seed.value = Number.parseInt(seedParam, 10);
        }

        await this.render();

        // URL 파라미터 기반 배치 모드 (e.g. ?mode=ulw)
        if (urlParams.get('mode') === 'ulw') {
            await this._runBatchGrid(20);
        }
        // download-all-btn 이벤트 바인딩
        const dlAllBtn = document.getElementById('download-all-btn');
        if (dlAllBtn) dlAllBtn.addEventListener('click', () => this._downloadAll());
    }

    /** [initPalette] 팔레트 등록 */
    initPalette() {
        [['PICO-8', PALLS.PICO8], ['EASTERN_PREMIUM', EasternPremiumPalette], ['Cyberpunk', PALLS.Cyberpunk]].forEach(([n, d]) => this.paletteManager.registerPreset(n, d));
    }

    /** [render] 렌더링 및 캐시 관리 */
    async render() {
        if (!this.currentGen) return;
        this.setLS(true);
        try {
            const k = this._getCacheKey();
            if (this.renderCache.has(k)) {
                this.renderer.putImageData(this.renderCache.get(k));
            } else {
                await this.currentGen.generate(this.renderer, 64, 64, Math, this.mapParams(this.currentGen.params));
                // bufferCanvas 먼저 확인 (drawPixel 방식), 없으면 main canvas (직접 그리기 방식, e.g. BuildingGenerator)
                let imageData = this.renderer.getImageData();
                const hasPixels = imageData.data.some((v, i) => i % 4 === 3 && v > 0);
                if (!hasPixels) {
                    imageData = this.renderer.ctx.getImageData(0, 0, this.renderer.canvas.width, this.renderer.canvas.height);
                }
                this.renderCache.set(k, imageData);
                this._enforceCacheLimit();
                this.renderer.putImageData(imageData);
            }
        } catch (e) {
            console.error('[RenderError]', e);
        } finally {
            this.setLS(false);
        }
    }

    /** [setLS] 로딩 상태 UI 반영 */
    setLS(l) {
        const b = document.getElementById('regenerate-btn'), o = document.getElementById('loading-overlay');
        if (o) o.classList.toggle('hidden', !l);
        if (b) { b.disabled = l; b.innerText = l ? '⏳...' : i18n.t('ui.generate'); }
    }

    /** [mapParams] 파라미터 맵 변환 */
    mapParams(p) {
        const r = {};
        Object.keys(p).forEach(k => { r[k] = p[k].value; });
        return r;
    }

    /** [updateZoom] 줌 업데이트 */
    updateZoom(d) {
        this.zoom = Math.max(1, Math.min(20, this.zoom + d));
        const z = document.getElementById('zoom-level');
        if (z) z.innerText = (this.zoom * 100) + "%";
    }

    /** [_getCacheKey] 고유한 캐시 키를 생성합니다. */
    _getCacheKey() { return `${this.currentGen.constructor.name}_${JSON.stringify(this.mapParams(this.currentGen.params))}_${this.viewMode || 'SIDE'}`; }


    /** [_enforceCacheLimit] 캐시 제한 관리 */
    _enforceCacheLimit() { while (this.renderCache.size > 50) this.renderCache.delete(this.renderCache.keys().next().value); }

    /** [_runBatchGrid] 배치 모드: count개 에셋을 랜덤 시드로 생성하여 그리드에 추가 */
    async _runBatchGrid(count) {
        if (!this.currentGen || !this.grid) return;
        for (let i = 0; i < count; i++) {
            // 랜덤 시드로 파라미터 설정
            const params = this.mapParams(this.currentGen.params);
            params.seed = Math.floor(Math.random() * 99999) + 1;
            try {
                await this.currentGen.generate(this.renderer, 64, 64, Math, params);
            } catch (e) {
                console.error('[BatchError]', e);
            }
            // 캔버스 스냅샷을 32x32 캔버스로 복제하여 그리드에 추가
            const snapshot = document.createElement('canvas');
            snapshot.width = 32;
            snapshot.height = 32;
            const sCtx = snapshot.getContext('2d');
            sCtx.drawImage(this.renderer.canvas, 0, 0, 32, 32);
            this.grid.addAsset(snapshot);
        }
    }

    /** [_downloadAll] 그리드의 모든 에셋을 PNG로 다운로드 */
    _downloadAll() {
        const items = document.querySelectorAll('#grid-container .grid-item');
        items.forEach((item, i) => {
            const a = document.createElement('a');
            a.download = `asset_${i}.png`;
            a.href = item.toDataURL?.('image/png') || '';
            if (a.href) a.click();
        });
    }

    /** [download] PNG 다운로드 */
    download() {
        const a = document.createElement('a');
        a.download = `asset.png`;
        a.href = this.renderer.getExportDataURL();
        a.click();
    }
}
