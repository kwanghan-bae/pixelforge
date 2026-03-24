import { Layer } from '../../core/Layer.js';
import { LightingEngine } from '../../core/LightingEngine.js';

// Native acceleration (Node.js environment extension)
let nativeCore = null;
try {
    nativeCore = require('../../../tools/mask-processor');
} catch (e) {
    // Fallback if native module not available
}

/**
 * ModularBuildingStrategy: 모듈형 건물 생성 전략 클래스입니다.
 * 동양 건축의 특징인 '칸(Bay)' 시스템을 적용하여 기단, 기둥, 벽체, 지붕 등을 조합 생성합니다.
 */
export class ModularBuildingStrategy {
    /**
     * 모듈형 건물 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     * @param {MaskManager} maskManager - 마스크 관리자
     */
    constructor(paletteManager, maskManager) {
        this.paletteManager = paletteManager;
        this.maskManager = maskManager;
        /** @type {Object} 생성 파라미터 (시드, 스타일, 칸 수) */
        this.params = {
            seed: { label: "Seed", value: 0, min: 0, max: 9999 },
            style: { label: "Style", value: "palace", options: ["palace", "shrine", "house", "villa"] },
            bays: { label: "Bays (Front)", value: 3, min: 1, max: 7 }
        };
    }

    /**
     * 건물 에셋을 생성하는 메인 로직입니다.
     */
    async generate(renderer, width, height, rng, p, manifestMaskData = null) {
        const fullLayer = new Layer(width, height);
        const palette = this.paletteManager.getPalette();

        // 1. 스타일 및 규모(칸 수) 결정
        const manifest = manifestMaskData?.meta || {};
        const styleKey = this._determineStyle(manifest, p.style);
        const bayCount = this._determineBays(manifest, p.bays, rng);

        // 2. 조립 파라미터 계산
        const bayWidth = 8; // 한 칸의 너비 (픽셀)
        const totalBuildingWidth = bayCount * bayWidth + 4; // 기둥 여유분 포함
        const startX = Math.floor((width - totalBuildingWidth) / 2);
        const groundY = height - 8;

        // -- 1단계: 기단 (Base) --
        const baseMask = await this._selectPart('building.base', styleKey, rng);
        if (baseMask) {
            for (let i = 0; i < bayCount; i++) {
                this._renderPart(fullLayer, baseMask, startX + (i * bayWidth), groundY);
            }
        } else {
            this._drawProceduralBase(fullLayer, startX, groundY, bayCount, bayWidth);
        }

        // -- 2단계: 기둥과 벽체 (Pillars & Walls) --
        const pillarMask = await this._selectPart('building.pillar', styleKey, rng);
        const wallMask = await this._selectPart('building.wall', styleKey, rng);

        for (let i = 0; i <= bayCount; i++) {
            const px = startX + (i * bayWidth);
            // 기둥 배치
            if (pillarMask) {
                this._renderPart(fullLayer, pillarMask, px, groundY - 12);
            } else {
                this._drawProceduralPillar(fullLayer, px, groundY - 12, styleKey);
            }

            // 기둥 사이 벽체/창호 배치
            if (i < bayCount) {
                if (wallMask) {
                    this._renderPart(fullLayer, wallMask, px + 2, groundY - 10);
                } else {
                    this._drawProceduralWall(fullLayer, px + 2, groundY - 10, bayWidth, styleKey);
                }
            }
        }

        // -- 3단계: 지붕 및 단청 (Roof & Dancheong) --
        const roofMask = await this._selectPart('building.roof', styleKey, rng);
        const roofX = startX - 6;
        const roofWidth = totalBuildingWidth + 12;
        const roofY = groundY - 24;

        // 단청(Dancheong) 패턴 자동 생성 (궁궐/성벽 스타일인 경우)
        if (styleKey === 'palace' || styleKey === 'fortress') {
            this._applyDancheong(fullLayer, startX, roofY + 2, totalBuildingWidth);
        }

        if (roofMask) {
            this._renderPart(fullLayer, roofMask, roofX + Math.floor((roofWidth - 32) / 2), roofY);
        } else {
            this._drawProceduralRoof(fullLayer, roofX, roofY, roofWidth, styleKey);
        }

        // 3. 최종 출력 및 광원 효과 적용 (나노바나나 고대비 쉐이딩)
        if (nativeCore && nativeCore.applyLightingPass) {
            // 네이티브 가속: 전체 레이어에 대해 일괄 조명 패스 적용
            const rawBuffer = Buffer.alloc(width * height * 4);
            const paletteRgb = palette.map(c => {
                const cleaned = c.replace('#', '').padStart(6, '0');
                return [
                    parseInt(cleaned.substring(0, 2), 16),
                    parseInt(cleaned.substring(2, 4), 16),
                    parseInt(cleaned.substring(4, 6), 16)
                ];
            });

            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const hex = fullLayer.getPixel(x, y);
                    const idx = (y * width + x) * 4;
                    if (hex === '00' || hex === '0') {
                        rawBuffer[idx + 3] = 0;
                        continue;
                    }

                    const colorIdx = Number.parseInt(hex, 16);
                    const rgb = paletteRgb[colorIdx] || [255, 255, 255];
                    
                    rawBuffer[idx] = rgb[0];
                    rawBuffer[idx + 1] = rgb[1];
                    rawBuffer[idx + 2] = rgb[2];
                    rawBuffer[idx + 3] = 255;
                }
            }

            // Rust 네이티브 패스 실행 (Vignette + Noise)
            const litBuffer = nativeCore.applyLightingPass(rawBuffer, width, height, p?.seed || 0);

            // 최종 캔버스 드로잉 (그림자 등 추가 처리)
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const idx = (y * width + x) * 4;
                    if (litBuffer[idx + 3] === 0) continue;

                    const isUnderEaves = (y > roofY && y < roofY + 6);
                    let r = litBuffer[idx];
                    let g = litBuffer[idx + 1];
                    let b = litBuffer[idx + 2];

                    if (isUnderEaves) {
                        r *= 0.8; g *= 0.8; b *= 0.8;
                    }

                    renderer.drawPixel(x, y, `rgb(${r},${g},${b})`);
                }
            }
        } else {
            // JS 렌더링 루프 (Fallback)
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const hex = fullLayer.getPixel(x, y);
                    if (hex === '00' || hex === '0') continue;

                    const colorIdx = Number.parseInt(hex, 16);
                    let baseColor = palette[colorIdx] || "#ffffff";

                    const isUnderEaves = (y > roofY && y < roofY + 6);
                    const shadowIntensity = isUnderEaves ? 0.8 : 1.0;

                    const seed = p?.seed ?? 0;
                    const n = this._hash01(x, y, seed);
                    const jitter = n < 0.33 ? -1 : n < 0.66 ? 0 : 1;
                    const jitteredIdx = Math.max(0, Math.min(255, colorIdx + jitter));

                    const jitteredColor = palette[jitteredIdx] || baseColor;
                    const lit = LightingEngine.apply(jitteredColor, x, y, width, height);
                    
                    const finalColor = this._applyShadow(lit, shadowIntensity);
                    renderer.drawPixel(x, y, `#${finalColor}`);
                }
            }
        }
    }

    /**
     * [_determineBays] 메서드는 건물의 정면 칸(Bay) 수를 결정합니다.
     */
    _determineBays(manifest, defaultBays, rng) {
        const desc = (manifest.description || "").toLowerCase();
        if (desc.includes("정면 5칸")) return 5;
        if (desc.includes("정면 3칸")) return 3;
        if (desc.includes("단칸") || desc.includes("1칸")) return 1;

        return defaultBays || (2 + Math.floor(rng.random() * 3));
    }

    /**
     * [_selectPart] 메서드는 카테고리와 스타일에 맞는 부품 마스크를 무작위로 선택합니다.
     */
    async _selectPart(categoryPrefix, style, rng) {
        if (!this.maskManager) return null;

        let parts = this.maskManager.query({ category: categoryPrefix, type: style });
        if (parts.length === 0 && style !== 'common') {
            parts = this.maskManager.query({ category: categoryPrefix, type: 'common' });
        }
        if (parts.length === 0) return null;

        const selectedEntry = parts[Math.floor(rng.random() * parts.length)];
        if (!selectedEntry.data) {
            try {
                await this.maskManager.loadMask(selectedEntry.id);
                return selectedEntry.data;
            } catch (error) {
                console.error(`[BuildingDebug] 마스크 ${selectedEntry.id} 로드 실패:`, error);
                return null;
            }
        }
        return selectedEntry.data;
    }

    /**
     * [_renderPart] 메서드는 마스크 데이터를 레이어에 렌더링합니다.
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

    /**
     * 처마 하단 등에 단청 색상을 입힙니다.
     */
    _applyDancheong(layer, x, y, width) {
        // 단청 색상: 33(Red), 43(Green), 38(Blue)
        const patterns = [33, 43, 38, 43, 33];
        for (let i = 0; i < width; i++) {
            const color = patterns[i % patterns.length];
            layer.setPixel(x + i, y, color.toString(16).padStart(2, '0'));
            layer.setPixel(x + i, y + 1, color.toString(16).padStart(2, '0'));
        }
    }

    /**
     * 메타데이터를 분석하여 건물 스타일을 결정합니다.
     */
    _determineStyle(manifest, defaultStyle) {
        const desc = (manifest.description || "").toLowerCase();
        const keywords = manifest.keywords || [];

        if (desc.includes("성벽") || desc.includes("성곽") || keywords.includes("방어")) return "fortress";
        if (desc.includes("궁궐") || desc.includes("전각") || keywords.includes("왕실")) return "palace";
        if (desc.includes("사찰") || desc.includes("종묘")) return "shrine";
        if (desc.includes("민가") || desc.includes("초가")) return "house";

        return defaultStyle || "house";
    }

    /**
     * 절차적으로 기단을 그립니다. (성벽인 경우 더 거대하게)
     */
    _drawProceduralBase(layer, startX, groundY, bayCount, bayWidth) {
        const color = 16; // Iron/Stone Grey
        for (let i = 0; i < bayCount; i++) {
            const x = startX + (i * bayWidth);
            this._drawRect(layer, x, groundY, bayWidth, 6, color);
        }
    }

    /**
     * 절차적으로 기둥을 그립니다.
     */
    _drawProceduralPillar(layer, x, y, style) {
        const color = style === 'palace' ? 32 : 62; // 궁궐은 주칠(Red), 나머지는 나무색
        this._drawRect(layer, x - 1, y, 3, 14, color);
    }

    /**
     * 절차적으로 벽체를 그립니다.
     */
    _drawProceduralWall(layer, x, y, bayWidth, style) {
        const color = style === 'palace' ? 58 : 64; // 궁궐은 백자색(화이트), 나머지는 황토색
        this._drawRect(layer, x, y, bayWidth - 2, 12, color);
    }

    /**
     * 절차적으로 지붕을 그립니다. (기와지붕 곡선 적용)
     */
    _drawProceduralRoof(layer, startX, startY, width, style) {
        const baseColor = style === 'palace' ? 36 : 16; // 궁궐은 청기와(Blue), 성벽은 흑기와(Grey)
        for (let i = 0; i < width; i++) {
            // 포물선 형태의 기와지붕 곡선 (Concave)
            const normalizedX = (i / width) * 2 - 1; // -1 to 1
            const curve = Math.pow(Math.abs(normalizedX), 2) * 6;
            const height = Math.max(4, 10 - curve);
            
            for (let h = 0; h < height; h++) {
                const colorIdx = (h === 0) ? baseColor + 2 : baseColor; // 지붕 상단 하이라이트
                layer.setPixel(startX + i, startY - h, colorIdx.toString(16).padStart(2, '0'));
            }
        }
    }

    /**
     * 특정 강도로 그림자를 적용합니다.
     */
    _applyShadow(hexColor, intensity) {
        if (intensity === 1.0) return hexColor;
        const r = Math.floor(Number.parseInt(hexColor.slice(0, 2), 16) * intensity);
        const g = Math.floor(Number.parseInt(hexColor.slice(2, 4), 16) * intensity);
        const b = Math.floor(Number.parseInt(hexColor.slice(4, 6), 16) * intensity);
        return r.toString(16).padStart(2, '0') + 
               g.toString(16).padStart(2, '0') + 
               b.toString(16).padStart(2, '0');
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

    /**
     * 좌표와 시드를 기반으로 0~1 사이의 해시값을 생성합니다.
     */
    _hash01(x, y, seed) {
        let h = (seed | 0) ^ (x * 374761393) ^ (y * 668265263);
        h = (h ^ (h >>> 13)) * 1274126177;
        h = (h ^ (h >>> 16)) >>> 0;
        return h / 4294967296;
    }
}
