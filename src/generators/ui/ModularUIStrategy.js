import { Layer } from '../../core/Layer.js';

/**
 * ModularUIStrategy: 모듈형 UI 요소(아이콘, 슬롯, 위젯 등) 생성을 담당하는 전략 클래스입니다.
 */
export class ModularUIStrategy {
    /**
     * 모듈형 UI 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (아이템 인덱스, 스타일) */
        this.params = {
            itemIdx: { label: "params.ui_idx", value: 0, min: 0, max: 999 },
            style: { label: "params.style", value: 0, min: 0, max: 5 }
        };
    }

    /**
     * UI 에셋을 생성합니다.
     */
    generate(renderer, width, height, rng, p, manifestItem = null, maskData = null) {
        const layer = new Layer(width, height);
        const palette = this.paletteManager.getPalette();

        // 마스크 데이터가 있는 경우 해당 데이터를 렌더링하고, 없으면 기본 슬롯을 그립니다.
        const finalMask = maskData || (manifestItem && manifestItem.layers ? manifestItem : null);

        if (finalMask && finalMask.layers) {
            finalMask.layers.forEach(l => {
                const colorIdx = l.colorIndex;
                l.pixels.forEach(([px, py]) => {
                    const tx = px;
                    const ty = py;
                    if (tx >= 0 && tx < width && ty >= 0 && ty < height) {
                        layer.setPixel(tx, ty, colorIdx.toString(16).padStart(2, '0'));
                    }
                });
            });
        } else {
            this.drawDefaultSlot(layer, width, height);
        }

        // 최종 렌더링
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const hex = layer.getPixel(x, y);
                if (hex === '00') continue;
                const color = palette[Number.parseInt(hex, 16)] || "#ffffff";
                renderer.drawPixel(x, y, color);
            }
        }
    }

    /**
     * 마스크가 없을 경우 기본 UI 슬롯 형태를 그립니다.
     */
    drawDefaultSlot(layer, width, height) {
        const cx = 32, cy = 32, r = 10;
        for (let y = cy - r; y <= cy + r; y++) {
            for (let x = cx - r; x <= cx + r; x++) {
                if (x === cx - r || x === cx + r || y === cy - r || y === cy + r) {
                    layer.setPixel(x, y, "10"); // 황동/나무 느낌의 테두리
                }
            }
        }
    }
}
