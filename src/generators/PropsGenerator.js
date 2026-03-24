import { Generator } from '../core/Generator.js';

/**
 * 게임 내 소모품 및 아이템(물약, 비급서, 보석 등) 에셋을 생성하는 생성기 클래스입니다.
 * 저장된 마스크 데이터를 불러와 팔레트 색상을 입히고 무작위 변이(색상 변동 등)를 적용합니다.
 */
export class PropsGenerator extends Generator {
    /**
     * @param {Object} paletteManager - 팔레트 정보를 관리하는 매니저 객체
     */
    constructor(paletteManager) {
        /** 생성기 ID, 기본 너비(32), 기본 높호(32), 팔레트 매니저를 설정합니다. */
        super("generators.props", 32, 32, paletteManager);
        /** 생성 시 사용자가 조절할 수 있는 파라미터들입니다. */
        this.params = {
            /** 생성 시드의 값입니다. (1-100) */
            seed: { label: "ui.seed", value: 1, min: 1, max: 100 },
            /** 아이템의 종류입니다. (0: 물약, 1: 비급서, 2: 보석) */
            type: { label: "ui.type", value: 0, min: 0, max: 2 },
        };
        /** 지원하는 아이템 타입 목록입니다. */
        this.types = ['potion', 'scroll', 'gem'];
    }

    /**
     * 설정된 파라미터에 따라 아이템 에셋을 생성합니다.
     * @param {Object} renderer - 렌더링 엔진 객체
     * @param {number} width - 캔버스 너비
     * @param {number} height - 캔버스 높이
     * @param {Object} rng - 난수 생성기
     * @param {Object} params - 실제 적용할 파라미터 값
     */
    generate(renderer, width, height, rng, params) {
        // 캔버스 초기화
        renderer.clear();

        /** 선택된 아이템 타입을 가져옵니다. */
        const type = this.types[(params.type || 0) % this.types.length];

        // MaskManager에서 'item' 카테고리의 해당 타입 마스크를 조회합니다.
        const mask = this.getMask({ category: 'item', type: type });

        if (!mask) {
            console.warn(`[PropsGenerator] No mask found for item/${type}`);
            return;
        }

        /** 사용할 팔레트 정보를 가져옵니다. */
        const palette = this.getPalette();

        // 캔버스 내 배치 오프셋 (현재는 0,0)
        const offsetX = 0;
        const offsetY = 0;

        /** 전체적인 색상 변동 폭을 결정합니다. */
        const colorVar = Math.floor(rng.random() * 7) - 3;

        if (mask.layers) {
            // 마스크의 각 레이어를 순회하며 픽셀을 그립니다.
            mask.layers.forEach(layer => {
                /** 팔레트에서 레이어 기본 색상을 선택합니다. (변동 폭 적용) */
                let idx = (layer.colorIndex + colorVar + palette.length) % palette.length;
                const color = palette[idx] || "#ffff00";
                
                layer.pixels.forEach(p => {
                    const x = p[0] + offsetX;
                    const y = p[1] + offsetY;

                    let finalColorIdx = idx;
                    // 15% 확률로 개별 픽셀에 미세한 색상 변동을 주어 질감을 풍부하게 만듭니다.
                    if (rng.random() < 0.15) {
                        finalColorIdx = (idx + (rng.random() > 0.5 ? 1 : -1) + palette.length) % palette.length;
                    }
                    const jColor = palette[finalColorIdx] || color;

                    renderer.drawPixel(x, y, jColor);
                });
            });
        }
    }
}
