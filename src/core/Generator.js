import { maskManager } from './MaskManager.js';

/**
 * 에셋 생성을 위한 기본 클래스
 * 모든 세부 생성기(Generator)는 이 클래스를 상속받아 구현됩니다.
 */
export class Generator {
    /**
     * 생성기 인스턴스를 초기화합니다.
     * @param {string} name - 생성기 이름
     * @param {number} defaultWidth - 기본 너비 (기본값: 32)
     * @param {number} defaultHeight - 기본 높이 (기본값: 32)
     * @param {PaletteManager} paletteManager - 팔레트 관리자 인스턴스
     */
    constructor(name, defaultWidth = 32, defaultHeight = 32, paletteManager = null) {
        this.name = name;
        this.width = defaultWidth;
        this.height = defaultHeight;
        this.paletteManager = paletteManager;
        this.params = {};
    }

    /**
     * 생성기의 이름을 반환합니다.
     * @returns {string} 생성기 이름
     */
    getName() {
        return this.name || "generators.base";
    }

    /**
     * 현재 팔레트를 반환합니다.
     * @returns {Array|null} 색상 배열 또는 null
     */
    getPalette() {
        return this.paletteManager ? this.paletteManager.getPalette() : null;
    }


    /**
     * 마스크 매니저를 통해 마스크를 가져옵니다.
     */
    getMask(query) {
        return maskManager.getRandom(query);
    }

    generate(renderer, width, height, rng, params) {
        console.warn("Generate method not implemented");
    }

    drawLine(renderer, x1, y1, x2, y2, thickness, color) {
        const steps = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)));
        if (steps === 0) return;

        const dx = (x2 - x1) / steps;
        const dy = (y2 - y1) / steps;

        for (let i = 0; i <= steps; i++) {
            const px = x1 + dx * i;
            const py = y1 + dy * i;

            const r = Math.floor(thickness / 2);
            for (let ty = -r; ty <= r; ty++) {
                for (let tx = -r; tx <= r; tx++) {
                    renderer.drawPixel(px + tx, py + ty, color);
                }
            }
        }
    }
}