import { Layer } from '../../core/Layer.js';
import { PostProcessPipeline } from '../../utils/PostProcessPipeline.js';

/**
 * ModularCharacterStrategy: 모듈형 캐릭터 생성 전략 클래스입니다.
 * 캐릭터의 외형(신체, 의상, 머리 등)을 마스크 레이어 기반으로 조합하여 생성합니다.
 */
export class ModularCharacterStrategy {
    /**
     * 캐릭터 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     * @param {MaskManager} maskManager - 마스크 관리자
     */
    constructor(paletteManager, maskManager) {
        this.paletteManager = paletteManager;
        this.maskManager = maskManager;
        /** @type {Object} 생성 파라미터 (캐릭터 인덱스, 스타일, 변형) */
        this.params = {
            characterIdx: { label: "params.character_idx", value: 0, min: 0, max: 999 },
            style: { label: "params.style", value: 0, min: 0, max: 6 },
            variant: { label: "params.variant", value: 0, min: 0, max: 4 }
        };
    }

    /**
     * 캐릭터 에셋을 생성하는 메인 로직입니다.
     */
    async generate(renderer, width, height, rng, p, manifestItem = null, maskData = null) {
        let body = new Layer(width, height);
        const palette = this.paletteManager.getPalette();

        const keywords = manifestItem ? (typeof manifestItem.name === 'object' ? manifestItem.name.kor : manifestItem.name + ' ' + (manifestItem.description || '')).toLowerCase() : '';
        const name = manifestItem ? (typeof manifestItem.name === 'object' ? manifestItem.name.kor : manifestItem.name) : '영웅';

        // 마스크 데이터가 직접 전달된 경우 해당 데이터 사용, 아니면 무작위 선택
        if (maskData && maskData.layers) {
            // applyMask 로직은 내부 부품 렌더링으로 대체됨
        } else {
            const characterMask = await this.selectCharacterMask(keywords, rng);
            if (characterMask) {
                const bodyOffsetX = Math.floor((width - 64) / 2);
                const bodyOffsetY = Math.floor((height - 64) / 2);

                for (const layer of characterMask.data.layers) {
                    this._renderLayer(body, layer, bodyOffsetX, bodyOffsetY);
                }
            } else {
                this.drawProceduralCharacter(body, width, height, rng, palette);
            }
        }

        // 키워드에 따른 추가 아이템 합성 (예: 각궁, 천부인 등)
        if (keywords.includes('각궁') || name.includes('주몽')) {
            // 활 추가 로직 (생략 가능 또는 별도 구현)
        }

        // 사후 처리 파이프라인 적용 (안티앨리어싱 등)
        try {
            body = PostProcessPipeline.apply(body, {
                palette,
                paletteManager: this.paletteManager,
                params: p
            });
        } catch (error) {
            console.error('[CharDebug] PostProcessPipeline 실패:', error);
        }

        // 최종 렌더링
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const hex = body.getPixel(x, y);
                if (hex === '00') continue;

                let colorIdx = Number.parseInt(hex, 16);

                // 무작위 색상 지터링
                if (rng.random() < 0.1) {
                    colorIdx += Math.floor(rng.random() * 3) - 1;
                    colorIdx = Math.max(0, Math.min(255, colorIdx));
                }

                const color = palette[colorIdx] || "#ffffff";
                renderer.drawPixel(x, y, color);
            }
        }
    }

    /**
     * 키워드를 기반으로 적절한 캐릭터 마스크를 선택합니다.
     */
    async selectCharacterMask(keywords, rng) {
        if (!this.maskManager) return null;

        let parts = this.maskManager.query({ category: 'character' });
        if (parts.length === 0) return null;

        const selectedEntry = parts[Math.floor(rng.random() * parts.length)];

        if (!selectedEntry.data) {
            try {
                await this.maskManager.loadMask(selectedEntry.id);
            } catch (error) {
                console.error(`[CharDebug] 마스크 ${selectedEntry.id} 로드 실패:`, error);
                return null;
            }
        }

        if (!selectedEntry.data || !selectedEntry.data.layers) return null;
        return selectedEntry;
    }

    /**
     * 특정 레이어 데이터를 대상 레이어에 그립니다.
     */
    _renderLayer(baseLayer, layerData, offsetX, offsetY) {
        if (!layerData || !layerData.pixels) return;

        const colorIdx = layerData.colorIndex;
        for (const pixel of layerData.pixels) {
            const px = offsetX + pixel[0];
            const py = offsetY + pixel[1];
            if (px >= 0 && px < baseLayer.width && py >= 0 && py < baseLayer.height) {
                baseLayer.setPixel(px, py, colorIdx.toString(16).padStart(2, '0'));
            }
        }
    }

    /**
     * 마스크가 없을 경우 절차적으로 캐릭터 형태를 그립니다.
     */
    drawProceduralCharacter(layer, width, height, rng, palette) {
        const cx = Math.floor(width / 2);
        const cy = Math.floor(height / 2);

        // 몸통
        this.drawRect(layer, cx - 6, cy - 10, 12, 20, 61);
        // 머리/얼굴
        this.drawRect(layer, cx - 5, cy - 18, 10, 8, 65);
        // 눈
        layer.setPixel(cx - 2, cy - 15, '10');
        layer.setPixel(cx + 2, cy - 15, '10');
        // 머리카락
        this.drawRect(layer, cx - 6, cy - 20, 12, 4, 16);
        // 의상
        this.drawRect(layer, cx - 7, cy - 8, 14, 14, 36);
    }

    /**
     * 절차적으로 캐릭터의 특정 파츠를 그립니다.
     */
    drawProceduralPart(layer, type, rng, palette) {
        const cx = Math.floor(layer.width / 2);
        const cy = Math.floor(layer.height / 2);
        let color = 16;

        if (type === 'body') {
            this.drawRect(layer, cx - 6, cy - 10, 12, 20, 61);
        } else if (type === 'face') {
            this.drawRect(layer, cx - 5, cy - 18, 10, 8, 65);
            layer.setPixel(cx - 2, cy - 15, '10');
            layer.setPixel(cx + 2, cy - 15, '10');
        } else if (type === 'hair') {
            this.drawRect(layer, cx - 6, cy - 20, 12, 4, 16);
        } else if (type === 'outfit') {
            this.drawRect(layer, cx - 7, cy - 8, 14, 14, 36);
        }
    }

    /**
     * 직사각형을 그립니다.
     */
    drawRect(layer, x, y, w, h, colorIdx) {
        for (let i = x; i < x + w; i++) {
            for (let j = y; j < y + h; j++) {
                if (i >= 0 && i < layer.width && j >= 0 && j < layer.height) {
                    layer.setPixel(i, j, colorIdx.toString(16).padStart(2, '0'));
                }
            }
        }
    }
}
