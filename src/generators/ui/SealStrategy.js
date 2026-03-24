import { parseMask } from '../../data/masks.js';

/** @type {Object} 인장(Seal) 관련 마스크 모듈 목록 */
const sealModules = import.meta.glob('../../data/masks/ui/seal/*.json', { eager: true });
/** @type {Object} 파일명으로 매핑된 인장 마스크 데이터 */
const SealMasks = {};
for (const path in sealModules) {
    const filename = path.split('/').pop().replace('.json', '');
    SealMasks[filename] = sealModules[path].default || sealModules[path];
}

/**
 * SealStrategy: 낙관이나 도장(인장) 형태의 UI 요소를 생성하는 전략 클래스입니다.
 * 인장 특유의 번짐 효과와 전통적인 붉은색 계열을 사용하여 렌더링합니다.
 */
export class SealStrategy {
    /**
     * 인장 전략 생성자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (유형) */
        this.params = {
            type: { label: "params.seal_type", value: 0, min: 0, max: 0 }
        };
        /** @type {string[]} 지원하는 인장 유형 목록 */
        this.types = ['royal_seal'];
    }

    /**
     * 인장 에셋을 생성합니다.
     */
    generate(renderer, width, height, rng, p) {
        const typeName = this.types[p.type % this.types.length];
        const raw = SealMasks[typeName];
        if (!raw) return;

        const mask = parseMask(raw[0], 32, 32);
        const palette = this.paletteManager.getPalette();
        const offX = Math.floor((width - 32) / 2);
        const offY = Math.floor((height - 32) / 2);

        // 인장은 보통 홍색(Persimmon Red) 계열을 사용함
        const sealColor = palette[12] || "#d95030";

        for (let y = 0; y < mask.height; y++) {
            for (let x = 0; x < mask.width; x++) {
                const val = mask.grid[y * mask.width + x];
                if (val === 0) continue;
                
                // 실제 인장을 찍은 듯한 거친 느낌을 주기 위해 무작위 노이즈 추가
                if (rng.random() < 0.1) continue; 

                renderer.drawPixel(offX + x, offY + y, sealColor);
            }
        }
    }
}
