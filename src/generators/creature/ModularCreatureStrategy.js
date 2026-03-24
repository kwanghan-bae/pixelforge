import { Layer } from '../../core/Layer.js';
import { HexCodec } from '../../core/HexCodec.js';

/**
 * ModularCreatureStrategy: 모듈형 크리처 생성 전략 클래스입니다.
 * 신체, 머리, 눈, 팔다리 등이 레이어로 구성된 마스크를 사용하여 다양한 크리처를 조합 생성합니다.
 */
export class ModularCreatureStrategy {
    /**
     * 모듈형 크리처 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     * @param {MaskManager} maskManager - 마스크 관리자
     */
    constructor(paletteManager, maskManager) {
        this.paletteManager = paletteManager;
        this.maskManager = maskManager;
        /** @type {Object} 생성 파라미터 (시드, 아키타입) */
        this.params = {
            seed: { label: "Seed", value: 0, min: 0, max: 9999 },
            archetype: { label: "Archetype", value: "beast", options: ["beast", "humanoid", "spirit", "demon"] }
        };
    }

    /**
     * 크리처 에셋을 생성하는 메인 로직입니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     * @param {Object|null} manifestMaskData - 매니페스트 마스크 데이터
     */
    async generate(renderer, width, height, rng, p, manifestMaskData = null) {
        const fullLayer = new Layer(width, height);
        const palette = this.paletteManager.getPalette();

        const manifest = manifestMaskData?.meta || {};
        const name = manifest.name || "";
        const desc = manifest.description || "";
        const isGumiho = name.includes('구미호') || desc.includes('구미호');
        const isDokkaebi = name.includes('도깨비') || desc.includes('도깨비');

        let archetype = p.archetype;
        if (isDokkaebi) archetype = 'humanoid';
        if (isGumiho) archetype = 'beast';

        // 크리처 마스크 로드 시도
        const creatureMask = await this._loadRandomCreatureMask(rng);
        if (!creatureMask) {
            console.warn('[CreatureDebug] 사용 가능한 크리처 마스크가 없어 절차적 폴백을 사용합니다.');
            this._drawProceduralCreature(fullLayer, width, height, archetype, rng);
        } else {
            const bodyOffsetX = Math.floor((width - 32) / 2);
            const bodyOffsetY = Math.floor((height - 32) / 2);

            // 각 레이어(부위)별 렌더링
            for (const layer of creatureMask.data.layers) {
                const offsetX = layer.offset ? layer.offset[0] || 0 : 0;
                const offsetY = layer.offset ? layer.offset[1] || 0 : 0;
                this._renderLayer(fullLayer, layer, bodyOffsetX + offsetX, bodyOffsetY + offsetY);
            }

            // 도깨비일 경우 뿔 추가
            if (isDokkaebi) {
                const hornMask = await this._loadRandomCreatureMask(rng);
                if (hornMask && hornMask.data && hornMask.data.layers) {
                    for (const layer of hornMask.data.layers) {
                        if (layer.name === 'horn') {
                            this._renderLayer(fullLayer, layer, bodyOffsetX, bodyOffsetY - 2);
                        }
                    }
                }
            }

            // 구미호일 경우 꼬리 추가
            if (isGumiho) {
                const tailMask = await this._loadRandomCreatureMask(rng);
                if (tailMask && tailMask.data && tailMask.data.layers) {
                    for (let i = 0; i < 9; i++) {
                        const jitterX = (i - 4) * 2;
                        const jitterY = Math.abs(i - 4);
                        this._renderLayer(fullLayer, tailMask, bodyOffsetX + jitterX, bodyOffsetY + jitterY);
                    }
                }
            }
        }

        // 최종 출력 (High Performance Rendering)
        renderer.putImageData(HexCodec.indicesToImageData(fullLayer.buffer, width, palette));
    }

    /**
     * 무작위 크리처 마스크를 로드합니다.
     * @param {RNG} rng - 난수 생성기
     * @returns {Promise<Object|null>} 로드된 마스크 엔트리
     */
    async _loadRandomCreatureMask(rng) {
        let parts = this.maskManager.query({ category: 'creature' });
        if (parts.length === 0) return null;

        const selectedEntry = parts[Math.floor(rng.random() * parts.length)];

        if (!selectedEntry.data) {
            try {
                await this.maskManager.loadMask(selectedEntry.id);
            } catch (error) {
                console.error(`[CreatureDebug] 마스크 ${selectedEntry.id} 로드 실패:`, error);
                return null;
            }
        }

        if (!selectedEntry.data || !selectedEntry.data.layers) return null;
        return selectedEntry;
    }

    /**
     * 단일 레이어 데이터를 대상 레이어에 그립니다.
     * @param {Layer} baseLayer - 대상 레이어
     * @param {Object} layerData - 레이어 픽셀 데이터
     * @param {number} offsetX - x 오프셋
     * @param {number} offsetY - y 오프셋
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
     * 마스크가 없을 경우 절차적으로 기본 크리처 형태를 그립니다.
     */
    _drawProceduralCreature(layer, width, height, archetype, rng) {
        const cx = Math.floor(width / 2);
        const cy = Math.floor(height / 2);

        const bodyColor = 61;
        this._drawRect(layer, cx - 8, cy - 6, 16, 12, bodyColor);

        const headColor = 65;
        this._drawRect(layer, cx - 6, cy - 14, 12, 8, headColor);

        layer.setPixel(cx - 3, cy - 11, '10');
        layer.setPixel(cx + 3, cy - 11, '10');

        const limbColor = 60;
        this._drawRect(layer, cx - 10, cy - 4, 2, 8, limbColor);
        this._drawRect(layer, cx + 8, cy - 4, 2, 8, limbColor);
        this._drawRect(layer, cx - 6, cy + 6, 3, 8, limbColor);
        this._drawRect(layer, cx + 3, cy + 6, 3, 8, limbColor);
    }

    /**
     * 직사각형을 그립니다.
     */
    _drawRect(layer, x, y, w, h, colorIdx) {
        for (let i = x; i < x + w; i++) {
            for (let j = y; j < y + h; j++) {
                if (i >= 0 && i < layer.width && j >= 0 && j < layer.height) {
                    layer.setPixel(i, j, colorIdx.toString(16).padStart(2, '0'));
                }
            }
        }
    }
}
