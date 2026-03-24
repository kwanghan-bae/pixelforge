import { Layer } from '../../core/Layer.js';
import { maskManager } from '../../core/MaskManager.js';

/**
 * ModularArmorStrategy: 모듈형 방어구 생성 전략 클래스입니다.
 * 머리, 가슴, 다리, 방패 등의 부품을 조합하여 마네킹에 입히는 방식으로 에셋을 생성합니다.
 * 레이어 순서: 마네킹(기본) -> 가슴 방어구 -> 머리 방어구 -> 다리/방패
 */
export class ModularArmorStrategy {
    /**
     * 모듈형 방어구 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (시드, 스타일, 베이스 표시 여부) */
        this.params = {
            seed: { label: "Seed", value: 0, min: 0, max: 9999 },
            style: { label: "Style", value: "joseon", options: ["common", "joseon", "gaya", "baekje", "samguk"] },
            showBase: { label: "Show Mannequin", value: true }
        };
    }

    /**
     * 방어구 에셋을 생성하는 메인 로직입니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     * @param {Object|null} manifestMaskData - 매니페스트에서 제공된 마스크 데이터
     */
    generate(renderer, width, height, rng, p, manifestMaskData = null) {
        const fullLayer = new Layer(width, height);
        const palette = this.paletteManager.getPalette();

        // 1. 매니페스트 또는 파라미터에서 스타일(시대) 추출
        const manifest = manifestMaskData?.meta || {};
        const period = manifest.period || p.style;
        const styleKey = this._mapPeriodToStyle(period);

        // 2. 레이어 순서대로 합성 (32x32 기준 오프셋 계산)
        const offX = Math.floor((width - 32) / 2);
        const offY = Math.floor((height - 32) / 2);

        // -- 1단계: 기본 마네킹 --
        if (p.showBase) {
            const baseMask = this._selectPart('armor.base', 'common', rng);
            this._renderPart(fullLayer, baseMask, offX, offY);
        }

        // -- 2단계: 몸통 (주요 방어구) --
        const chestMask = this._selectPart('armor.chest', styleKey, rng);
        this._renderPart(fullLayer, chestMask, offX, offY);

        // -- 3단계: 머리 (투구/모자) --
        const headMask = this._selectPart('armor.head', styleKey, rng);
        this._renderPart(fullLayer, headMask, offX, offY);

        // -- 4단계: 다리 및 방패 --
        const legMask = this._selectPart('armor.leg', styleKey, rng);
        this._renderPart(fullLayer, legMask, offX, offY);

        const shieldMask = this._selectPart('armor.shield', styleKey, rng);
        this._renderPart(fullLayer, shieldMask, offX, offY);

        // 3. 최종 출력 (픽셀 지터링 효과 포함)
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const hex = fullLayer.getPixel(x, y);
                if (hex === '00' || hex === '0') continue;

                const colorIdx = Number.parseInt(hex, 16);
                const color = palette[colorIdx] || "#ffffff";

                // 픽셀 단위 지터(Jitter) 효과 적용 (15% 확률로 색상 미세 변동)
                if (rng.random() < 0.15) {
                    const jitter = Math.floor(rng.random() * 3) - 1;
                    const jitteredIdx = Math.max(0, Math.min(255, colorIdx + jitter));
                    renderer.drawPixel(x, y, palette[jitteredIdx] || color);
                } else {
                    renderer.drawPixel(x, y, color);
                }
            }
        }
    }

    /**
     * 시대(Period) 텍스트를 내부 스타일 키로 매핑합니다.
     * @param {string} period - 시대 명칭
     * @returns {string} 스타일 키
     */
    _mapPeriodToStyle(period) {
        if (!period) return 'common';
        const p = period.toLowerCase();
        if (p.includes('조선')) return 'joseon';
        if (p.includes('가야')) return 'gaya';
        if (p.includes('백제')) return 'baekje';
        if (p.includes('신라') || p.includes('삼국')) return 'samguk';
        return 'common';
    }

    /**
     * 카테고리와 스타일에 맞는 마스크 부품을 선택합니다.
     * @param {string} categoryPrefix - 카테고리 접두사
     * @param {string} style - 스타일 키
     * @param {RNG} rng - 난수 생성기
     * @returns {Object|null} 선택된 마스크 데이터
     */
    _selectPart(categoryPrefix, style, rng) {
        // 지정된 스타일로 검색 시도
        let parts = maskManager.query({ category: categoryPrefix, type: style });

        // 해당 스타일이 없으면 공용(common) 부품 검색
        if (parts.length === 0 && style !== 'common') {
            parts = maskManager.query({ category: categoryPrefix, type: 'common' });
        }

        if (parts.length === 0) return null;
        return parts[Math.floor(rng.random() * parts.length)].data;
    }

    /**
     * 마스크 데이터를 레이어에 렌더링합니다.
     * @param {Layer} baseLayer - 대상 레이어
     * @param {Object} maskData - 마스크 데이터
     * @param {number} offsetX - x 오프셋
     * @param {number} offsetY - y 오프셋
     */
    _renderPart(baseLayer, maskData, offsetX, offsetY) {
        if (!maskData || !maskData.layers) return;

        for (const layerData of maskData.layers) {
            const colorIdx = layerData.colorIndex;
            for (const pixel of layerData.pixels) {
                const px = offsetX + pixel[0];
                const py = offsetY + pixel[1];
                if (px >= 0 && px < baseLayer.width && py >= 0 && py < baseLayer.height) {
                    baseLayer.setPixel(px, py, colorIdx.toString(16).padStart(2, '0'));
                }
            }
        }
    }
}
