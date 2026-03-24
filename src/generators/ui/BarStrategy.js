import { parseMask } from '../../data/masks.js';

/** @type {Object} UI 바(Bar) 관련 마스크 모듈 목록 */
const barModules = import.meta.glob('../../data/masks/ui/bar/*.json', { eager: true });
/** @type {Object} 파일명으로 매핑된 바 마스크 데이터 */
const BarMasks = {};
for (const path in barModules) {
    const filename = path.split('/').pop().replace('.json', '');
    BarMasks[filename] = barModules[path].default || barModules[path];
}

/**
 * BarStrategy: 체력 바, 마나 바 등 진행률 표시 UI 요소를 생성하는 전략 클래스입니다.
 */
export class BarStrategy {
    /**
     * 바 전략 생성자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (유형, 채우기 비율, 프레임) */
        this.params = {
            type: { label: "params.ui_type", value: 0, min: 0, max: 4 },
            fill: { label: "params.ui_fill", value: 75, min: 0, max: 100 },
            frame: { label: "params.frame", value: 0, min: 0, max: 2 }
        };
        /** @type {string[]} 지원하는 바 유형 목록 */
        this.types = ['hp_bar_player', 'mp_bar', 'exp_bar', 'rebirth_gauge', 'incense_timer'];
    }

    /**
     * 바 에셋을 생성합니다.
     */
    generate(renderer, width, height, rng, p) {
        const typeName = this.types[p.type % this.types.length];
        const raw = BarMasks[typeName];
        if (!raw) return;

        const frameIdx = p.frame % raw.length;
        const maskData = raw[frameIdx];
        
        const maskWidth = maskData[0].length / 2; 
        const mask = parseMask([maskData], maskWidth, maskData.length);

        const palette = this.paletteManager.getPalette();
        const offX = Math.floor((width - mask.width) / 2);
        const offY = Math.floor((height - mask.height) / 2);

        for (let y = 0; y < mask.height; y++) {
            for (let x = 0; x < mask.width; x++) {
                const val = mask.grid[y * mask.width + x];
                if (val === 0) continue;

                const drawX = offX + x;
                const drawY = offY + y;

                // 채우기 로직: 인덱스 04를 채울 수 있는 영역으로 판단
                if (val === 4) {
                    const threshold = (x / mask.width) * 100;
                    if (p.fill < threshold) continue;
                }

                const color = (palette && palette[val]) ? palette[val] : "#ff00ff";
                renderer.drawPixel(drawX, drawY, color);
            }
        }
    }
}
