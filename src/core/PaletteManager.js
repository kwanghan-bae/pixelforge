/**
 * [PaletteManager] 클래스는 애플리케이션의 색상 팔레트를 관리하며,
 * 프리셋 등록, 선택 및 변경 알림(Observer 패턴)을 담당합니다.
 */
export class PaletteManager {
    /**
     * [constructor] PaletteManager 생성자입니다. 기본 팔레트를 생성하고 리스너 목록을 초기화합니다.
     */
    constructor() {
        /** @type {Object} 등록된 팔레트 프리셋 맵 */
        this.presets = {};
        /** @type {string[]} 현재 활성화된 팔레트 배열 */
        this.currentPalette = this._generateDefaultPalette();
        /** @type {Function[]} 팔레트 변경 시 호출될 리스너 목록 */
        this.listeners = [];
    }

    /**
     * [_generateDefaultPalette] 256색 기본 팔레트를 절차적으로 생성합니다.
     */
    _generateDefaultPalette() {
        const p = new Array(256).fill('#000000');
        p[0] = null; // 투명색

        // 1-15: 기본 색상
        const baseColors = [
            '#000000', '#7f0000', '#007f00', '#7f7f00', '#00007f', '#7f007f', '#007f7f', '#c0c0c0',
            '#808080', '#ff0000', '#00ff00', '#ffff00', '#0000ff', '#ff00ff', '#00ffff'
        ];
        for (let i = 0; i < baseColors.length; i++) {
            p[i + 1] = baseColors[i];
        }

        // 16-231: 6x6x6 RGB 큐브 (안전한 컬러 스테핑)
        let colorIdx = 16;
        const colorSteps = [0, 95, 135, 175, 215, 255];
        for (const r of colorSteps) {
            for (const g of colorSteps) {
                for (const b of colorSteps) {
                    const rs = r.toString(16).padStart(2, '0');
                    const gs = g.toString(16).padStart(2, '0');
                    const bs = b.toString(16).padStart(2, '0');
                    p[colorIdx++] = `#${rs}${gs}${bs}`;
                }
            }
        }

        // 232-255: 그레이스케일
        for (let i = 0; i < 24; i++) {
            const val = (8 + i * 10).toString(16).padStart(2, '0');
            p[232 + i] = `#${val}${val}${val}`;
        }

        return p;
    }

    /** [getPresets] 모든 프리셋 이름 반환 */
    getPresets() { return Object.keys(this.presets); }

    /** [setPalette] 특정 팔레트로 변경 */
    setPalette(name) {
        if (this.presets[name]) {
            this.currentPalette = this.presets[name];
            this.notify();
        }
    }

    /** [registerPreset] 새로운 프리셋 등록 */
    registerPreset(name, palette) { this.presets[name] = palette; }

    /** [getPalette] 현재 팔레트 반환 */
    getPalette() { return this.currentPalette; }

    /** [subscribe] 팔레트 변경 구독 */
    subscribe(callback) { this.listeners.push(callback); }

    /** [notify] 모든 리스너에게 변경 사실 전파 */
    notify() {
        const list = this.listeners;
        for (let i = 0; i < list.length; i++) {
            const func = list[i];
            if (typeof func === 'function') {
                func(this.currentPalette);
            }
        }
    }

    /** [findNearestIndex] RGB 값에 가장 가까운 인덱스 검색 */
    findNearestIndex(r, g, b) {
        let minDist = Infinity;
        let index = 0;
        for (let i = 1; i < this.currentPalette.length; i++) {
            const hex = this.currentPalette[i];
            if (!hex) continue;
            const t = this.hexToRgb(hex);
            if (!t) continue;
            const dist = Math.pow(t.r - r, 2) + Math.pow(t.g - g, 2) + Math.pow(t.b - b, 2);
            if (dist < minDist) { minDist = dist; index = i; }
        }
        return index;
    }

    /** [hexToRgb] Hex 코드를 RGB로 변환 */
    hexToRgb(hex) {
        if (!hex) return null;
        let c = hex.startsWith('#') ? hex.substring(1) : hex;
        if (c.length === 3) c = c.split('').map(x => x + x).join('');
        const n = Number.parseInt(c, 16);
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }
}
