// Native acceleration
let nativeCore = null;
try {
    nativeCore = require('../../../tools/mask-processor');
} catch (e) {}

import { Layer } from '../../core/Layer.js';
import { PIXEL_COLORS } from '../../core/Constants.js';

/**
 * ModularVFXStrategy: 모듈형 시각 효과(VFX) 생성 전략 클래스입니다.
 * 화염, 냉기, 번개 등 속성별 색상 램프를 적용하고 절차적 애니메이션 프레임을 생성합니다.
 */
export class ModularVFXStrategy {
    /**
     * [constructor] 메서드는 VFX 전략 인스턴스를 생성하고 초기화합니다.
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (스킬 인덱스, 프레임, 강도) */
        this.params = {
            skillIdx: { label: "params.skill_idx", value: 0, min: 0, max: 999 },
            frame: { label: "params.frame", value: 0, min: 0, max: 9 },
            intensity: { label: "params.intensity", value: 50, min: 0, max: 100 }
        };
    }

    /**
     * [generate] 메서드는 VFX 에셋 이미지를 생성하고 렌더링합니다.
     */
    generate(renderer, width, height, rng, p, manifestItem = null, maskData = null) {
        const layer = new Layer(width, height);
        const palette = this.paletteManager.getPalette();

        // 1. 매니페스트 키워드로부터 속성(Element) 및 테마 파악
        const { baseRamp, keywords } = this._determineElement(manifestItem);

        // 2. 절차적 배경 효과(오라) 그리기
        this.drawAura(layer, baseRamp, rng, p.frame, p.intensity);

        // 3. 메인 효과 합성 (하이브리드 - 마스크 + 절차적 생성)
        this._drawMainEffect(layer, maskData, baseRamp, rng, p, keywords, width, height);

        // 4. 최종 렌더링 및 픽셀 지터링
        this._renderFinal(renderer, layer, palette, rng, width, height, p.seed || 12345);
    }

    /**
     * [_determineElement] 메서드는 매니페스트 아이템의 키워드로부터 속성 색상을 결정합니다.
     */
    _determineElement(manifestItem) {
        const itemName = typeof manifestItem?.name === 'object' ? manifestItem.name.kor : (manifestItem?.name || '');
        const keywords = manifestItem ? (itemName + ' ' + (manifestItem.description || '')).toLowerCase() : '';
        const baseRamp = determineBaseRamp(keywords);
        return { baseRamp, keywords };
    }

    /**
     * [_drawMainEffect] 메서드는 마스크 또는 절차적 생성 방식으로 메인 효과를 레이어에 그립니다.
     */
    _drawMainEffect(layer, maskData, baseRamp, rng, p, keywords, width, height) {
        if (maskData && maskData.layers) {
            this._drawMaskLayers(layer, maskData.layers, baseRamp, rng, width, height);
        } else {
            this._drawProceduralFallback(layer, baseRamp, rng, p.frame, keywords);
        }
    }

    /**
     * [_drawMaskLayers] 메서드는 마스크 데이터의 레이어들을 순회하며 픽셀을 그립니다.
     */
    _drawMaskLayers(layer, layers, baseRamp, rng, width, height) {
        layers.forEach(l => {
            if (!l.pixels) return;
            l.pixels.forEach(([px, py]) => {
                if (px >= 0 && px < width && py >= 0 && py < height) {
                    let finalColor = l.colorIndex || baseRamp;
                    if (l.name === 'core' || l.name === 'energy' || l.name === 'particles') {
                        finalColor = baseRamp + (Math.floor(rng.random() * 3));
                    }
                    layer.setPixel(px, py, finalColor);
                }
            });
        });
    }

    /**
     * [_drawProceduralFallback] 메서드는 마스크가 없을 때 키워드에 기반한 절차적 효과를 그립니다.
     */
    _drawProceduralFallback(layer, baseRamp, rng, frame, keywords) {
        if (keywords.includes('폭발')) this.drawBurst(layer, baseRamp + 2, rng, frame);
        else if (keywords.includes('연사') || keywords.includes('투사')) this.drawProjectiles(layer, baseRamp + 1, rng, frame);
        else if (keywords.includes('부적')) this.drawTalisman(layer, baseRamp, rng);
        else this.drawAbstract(layer, baseRamp, rng, frame);
    }

    /**
     * [_renderFinal] 메서드는 레이어의 픽셀 데이터를 최종 캔버스 렌더러에 출력합니다.
     */
    _renderFinal(renderer, layer, palette, rng, width, height, seed) {
        if (nativeCore && nativeCore.applyVFXJitter) {
             layer.buffer.set(nativeCore.applyVFXJitter(Buffer.from(layer.buffer), width, height, 0.2, seed));
        }

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const val = layer.buffer[y * width + x];
                if (val === 0) continue;
                
                let colorIdx = val;
                if (!nativeCore && rng.random() < 0.2) {
                    colorIdx = Math.max(0, Math.min(255, colorIdx + Math.floor(rng.random() * 3) - 1));
                }
                renderer.drawPixel(x, y, palette[colorIdx] || "#ffffff");
            }
        }
    }

    /**
     * [drawAura] 메서드는 캐릭터나 물체 주변의 오라 효과를 그립니다.
     */
    drawAura(layer, base, rng, frame, intensity) {
        const cx = 32, cy = 32, radius = 10 + (intensity / 10);
        for (let i = 0; i < 30; i++) {
            const angle = rng.random() * Math.PI * 2, dist = rng.random() * radius;
            const x = Math.floor(cx + Math.cos(angle) * dist), y = Math.floor(cy + Math.sin(angle) * dist);
            if (x >= 0 && x < layer.width && y >= 0 && y < layer.height) {
                layer.setPixel(x, y, (base + Math.floor(rng.random() * 3)));
            }
        }
    }

    /**
     * [drawBurst] 메서드는 폭발(Burst) 형태의 화려한 선 효과를 그립니다.
     */
    drawBurst(layer, base, rng, frame) {
        const cx = 32, cy = 32, count = 15;
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2 + (frame * 0.5), len = 5 + rng.random() * 20;
            layer.drawLine(cx, cy, cx + Math.cos(angle) * len, cy + Math.sin(angle) * len, base + 2);
        }
    }

    /**
     * [drawProjectiles] 메서드는 빠르게 날아가는 투사체 효과를 표현합니다.
     */
    drawProjectiles(layer, base, rng, frame) {
        for (let i = 0; i < 5; i++) {
            const x = (frame * 10 + i * 15) % 64, y = 20 + i * 8;
            layer.drawLine(x, y, x + 5, y, base + 3);
        }
    }

    /**
     * [drawTalisman] 메서드는 직사각형 부적 형태의 마법 도구 효과를 그립니다.
     */
    drawTalisman(layer, base, rng) {
        const x = 24, y = 16, w = 16, h = 32;
        layer.drawRect(x, y, w, h, base + 4);
        for (let i = 0; i < 5; i++) {
            layer.drawLine(x + 4, y + 5 + i * 5, x + w - 4, y + 5 + i * 5, base + 2);
        }
    }

    /**
     * [drawAbstract] 메서드는 일정한 형태가 없는 추상적인 마법 입자들을 그립니다.
     */
    drawAbstract(layer, base, rng, frame) {
        const cx = 32, cy = 32;
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2 + (frame * 0.2);
            layer.drawCircle(cx + Math.cos(angle) * 15, cy + Math.sin(angle) * 15, 3, base + 1, true);
        }
    }
}

/**
 * [determineBaseRamp] 키워드에 따른 속성 색상 기본값을 결정합니다. (순수 함수)
 */
function determineBaseRamp(keywords) {
    if (keywords.includes('물') || keywords.includes('파도') || keywords.includes('푸른')) return 106;
    if (keywords.includes('번개') || keywords.includes('뇌전')) return 21;
    if (keywords.includes('독') || keywords.includes('녹색')) return 71;
    if (keywords.includes('어둠') || keywords.includes('그림자')) return 51;
    if (keywords.includes('성령') || keywords.includes('신성')) return 126;
    return 111;
}

/**
 * [drawVFXLine] 레이어에 직선을 그립니다. (순수 함수)
 */
function drawVFXLine(layer, { x1, y1, x2, y2, color }) {
    let steps = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)));
    for (let i = 0; i <= steps; i++) {
        const t = i / steps, x = Math.floor(x1 + (x2 - x1) * t), y = Math.floor(y1 + (y2 - y1) * t);
        if (x >= 0 && x < 64 && y >= 0 && y < 64) layer.setPixel(x, y, color.toString(16).padStart(2, '0'));
    }
}

/**
 * [drawVFXBlob] 레이어에 원형 입자를 그립니다. (순수 함수)
 */
function drawVFXBlob(layer, { cx, cy, r, color }) {
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
        for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
            if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r && x >= 0 && x < 64 && y >= 0 && y < 64) {
                layer.setPixel(x, y, color.toString(16).padStart(2, '0'));
            }
        }
    }
}

/**
 * [drawVFXRect] 레이어에 직사각형을 그립니다. (순수 함수)
 */
function drawVFXRect(layer, { x, y, w, h, color }) {
    for (let i = x; i < x + w; i++) {
        for (let j = y; j < y + h; j++) {
            if (i >= 0 && i < 64 && j >= 0 && j < 64) layer.setPixel(i, j, color.toString(16).padStart(2, '0'));
        }
    }
}
