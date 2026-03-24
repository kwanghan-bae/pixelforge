import { parseMask } from '../../data/masks.js';

/** @type {Object} UI 프레임 관련 마스크 모듈 목록 */
const frameModules = import.meta.glob('../../data/masks/ui/frame/*.json', { eager: true });
/** @type {Object} 파일명으로 매핑된 프레임 마스크 데이터 */
const FrameMasks = {};
for (const path in frameModules) {
    const filename = path.split('/').pop().replace('.json', '');
    FrameMasks[filename] = frameModules[path].default || frameModules[path];
}

/**
 * UIFrameStrategy: 팝업 창, 메뉴 배경 등 UI 프레임을 생성하는 전략 클래스입니다.
 */
export class UIFrameStrategy {
    /**
     * 프레임 전략 생성자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (유형) */
        this.params = {
            type: { label: "params.frame_type", value: 0, min: 0, max: 0 }
        };
        /** @type {string[]} 지원하는 프레임 유형 목록 */
        this.types = ['window_base'];
    }

    /**
     * 프레임 에셋을 생성합니다.
     */
    generate(renderer, width, height, rng, p) {
        const typeName = this.types[p.type % this.types.length];
        const raw = FrameMasks[typeName];
        if (!raw) return;

        const maskData = raw[0];
        const mask = parseMask([maskData], 32, 32);

        const palette = this.paletteManager.getPalette();
        const offX = Math.floor((width - 32) / 2);
        const offY = Math.floor((height - 32) / 2);

        for (let y = 0; y < mask.height; y++) {
            for (let x = 0; x < mask.width; x++) {
                const val = mask.grid[y * mask.width + x];
                if (val === 0) continue;
                const color = palette[val] || "#ff00ff";
                renderer.drawPixel(offX + x, offY + y, color);
            }
        }
    }
}
