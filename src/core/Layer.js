import { PIXEL_COLORS } from './Constants.js';
import { LayerEffects } from './LayerEffects.js';

// Native acceleration for pixel operations
let nativeCore = null;
let wasmCore = null;

try {
    if (typeof window === 'undefined') {
        nativeCore = require('../../tools/mask-processor');
    } else {
        // Browser environment: wasmCore should be initialized externally
        wasmCore = window.wasmCore;
    }
} catch (e) {
    // Fallback if core modules not available
}

/**
 * Layer: UniPixel-8의 핵심 캔버스 및 레이어 합성 엔진.
 * 모든 픽셀 데이터는 16진수 문자열(HEX)로 관리됩니다.
 */
export class Layer {
    /**
     * 레이어 생성자
     * @param {number} width - 레이어 너비
     * @param {number} height - 레이어 높이
     */
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.buffer = new Uint8Array(width * height);
    }

    /**
     * 특정 좌표에 픽셀 값을 설정합니다.
     */
    setPixel(x, y, val) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
        const idx = Math.floor(y) * this.width + Math.floor(x);
        
        if (typeof val === 'string') {
            this.buffer[idx] = parseInt(val, 16);
        } else {
            this.buffer[idx] = val;
        }
    }

    /**
     * 특정 좌표의 픽셀 값을 가져옵니다.
     */
    getPixel(x, y) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return PIXEL_COLORS.TRANSPARENT;
        const val = this.buffer[Math.floor(y) * this.width + Math.floor(x)];
        return val.toString(16).padStart(2, '0').toUpperCase();
    }

    /**
     * 다른 레이어를 현재 레이어 위에 합성합니다.
     */
    merge(other) {
        return this.mergeWithOffset(other, 0, 0);
    }

    /**
     * 특정 오프셋 위치에 다른 레이어를 합성합니다.
     */
    mergeWithOffset(other, ox, oy) {
        if (nativeCore && nativeCore.mergeLayers) {
            this.buffer.set(nativeCore.mergeLayers(Buffer.from(this.buffer), this.width, this.height, Buffer.from(other.buffer), other.width, other.height, ox, oy));
            return this;
        }
        for (let y = 0; y < other.height; y++) {
            for (let x = 0; x < other.width; x++) {
                const tx = ox + x;
                const ty = oy + y;
                if (tx < 0 || tx >= this.width || ty < 0 || ty >= this.height) continue;
                
                const topVal = other.buffer[y * other.width + x];
                if (topVal !== 0) { // 0 is TRANSPARENT ('00')
                    this.buffer[ty * this.width + tx] = topVal;
                }
            }
        }
        return this;
    }

    /**
     * 마스크 레이어를 적용하여 투명 영역을 설정합니다.
     */
    applyMask(maskLayer) {
        for (let i = 0; i < this.buffer.length; i++) {
            if (maskLayer.buffer[i] === 0) {
                this.buffer[i] = 0;
            }
        }
        return this;
    }

    // --- 효과 (LayerEffects로 위임됨) ---

    /**
     * 잉크 번짐 효과를 적용합니다.
     */
    applyBleed(probability, bleedColorIdx) {
        if (nativeCore && nativeCore.applyBleedIndices) {
            const colorIdx = typeof bleedColorIdx === 'string' ? parseInt(bleedColorIdx, 16) : bleedColorIdx;
            const seed = Math.floor(Math.random() * 1000000);
            const result = nativeCore.applyBleedIndices(Buffer.from(this.buffer), this.width, this.height, probability, colorIdx, seed);
            this.buffer.set(result);
            return this;
        }
        return LayerEffects.applyBleed(this, probability, bleedColorIdx);
    }

    /**
     * 인덱스로부터 RGB 객체를 반환합니다.
     */
    toRgbFromIdx(idx) {
        const r = (idx >> 5) * 8;
        const g = ((idx >> 2) & 0x1F) * 8;
        const b = (idx & 0x1F) * 8;
        return { r, g, b };
    }

    /**
     * 비 또는 눈과 같은 날씨 효과를 적용합니다.
     */
    applyWeather(type, intensity, rng) {
        return LayerEffects.applyWeather(this, type, intensity, rng);
    }

    /**
     * 건조한 붓 터치 효과가 있는 선을 그립니다.
     */
    drawSumiLine(x0, y0, x1, y1, hex, dryFactor) {
        return LayerEffects.drawSumiLine(this, x0, y0, x1, y1, hex, dryFactor);
    }

    /**
     * 일반적인 직선을 그립니다.
     */
    drawLine(x0, y0, x1, y1, hex) {
        if (nativeCore && nativeCore.drawLine) {
            const val = typeof hex === 'string' ? parseInt(hex, 16) : hex;
            this.buffer.set(nativeCore.drawLine(Buffer.from(this.buffer), this.width, this.height, Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1), val));
            return this;
        }
        return LayerEffects.drawSumiLine(this, x0, y0, x1, y1, hex, 0);
    }

    /**
     * 원형 도형 또는 파동 효과를 그립니다.
     */
    drawCircle(cx, cy, radius, hex, filled) {
        if (nativeCore && nativeCore.drawCircle) {
            const val = typeof hex === 'string' ? parseInt(hex, 16) : hex;
            this.buffer.set(nativeCore.drawCircle(Buffer.from(this.buffer), this.width, this.height, Math.round(cx), Math.round(cy), Math.round(radius), val, filled));
            return this;
        }
        return LayerEffects.drawCircle(this, cx, cy, radius, hex, filled);
    }

    /**
     * 사각형을 그립니다.
     */
    drawRect(x, y, w, h, hex) {
        if (nativeCore && nativeCore.drawRect) {
            const val = typeof hex === 'string' ? parseInt(hex, 16) : hex;
            this.buffer.set(nativeCore.drawRect(Buffer.from(this.buffer), this.width, this.height, Math.round(x), Math.round(y), Math.round(w), Math.round(h), val));
            return this;
        }
        for (let j = Math.round(y); j < Math.round(y + h); j++) {
            for (let i = Math.round(x); i < Math.round(x + w); i++) {
                if (i >= 0 && i < this.width && j >= 0 && j < this.height) {
                    this.setPixel(i, j, hex);
                }
            }
        }
        return this;
    }

    /**
     * 다중 효과를 일괄적으로 적용하는 통합 렌더 패스.
     * @param {Array} effects - [{type: 'Bleed', probability: 0.3, color: 16}, ...]
     * @param {number} seed - 난수 시드
     */
    applyPostProcessing(effects, seed = Math.floor(Math.random() * 1000000)) {
        if (nativeCore && nativeCore.applyPostProcessing) {
            try {
                const effectsJson = JSON.stringify(effects);
                const result = nativeCore.applyPostProcessing(Buffer.from(this.buffer), this.width, this.height, effectsJson, seed);
                this.buffer.set(result);
                return this;
            } catch (e) {
                console.warn("[Layer] applyPostProcessing failed, falling back to sequential effects:", e);
            }
        }
        
        // Sequential Fallback
        for (const effect of effects) {
            switch (effect.type) {
                case 'Bleed': this.applyBleed(effect.probability, effect.color); break;
                case 'Jitter': LayerEffects.applyJitterIndices(this, effect.probability, seed); break;
                case 'PaperTexture': this.applyPaperTexture(effect.intensity); break;
                case 'Weather': this.applyWeather(effect.weather_type, effect.intensity, { range: (a, b) => a + Math.floor(Math.random() * (b - a)) }); break;
            }
        }
        return this;
    }

    /**
     * 종이 질감과 같은 텍스처 노이즈를 추가합니다.
     */
    applyPaperTexture(intensity) {
        return LayerEffects.applyPaperTexture(this, intensity);
    }

    /**
     * 레이어 전체를 특정 색상으로 채웁니다.
     */
    fill(hex) {
        const val = typeof hex === 'string' ? parseInt(hex, 16) : hex;
        this.buffer.fill(val);
        return this;
    }

    /**
     * 레이어 데이터를 16진수 문자열로 변환합니다.
     */
    toString() {
        if (nativeCore && nativeCore.encodeHex) {
            return nativeCore.encodeHex(Buffer.from(this.buffer));
        }
        let str = '';
        for (let i = 0; i < this.buffer.length; i++) {
            str += this.buffer[i].toString(16).padStart(2, '0').toUpperCase();
        }
        return str;
    }

    /**
     * 현재 레이어를 복제하여 새로운 레이어 객체를 반환합니다.
     */
    clone() {
        const newLayer = new Layer(this.width, this.height);
        newLayer.buffer.set(this.buffer);
        return newLayer;
    }

    /**
     * 특정 픽셀의 RGB 값을 계산합니다.
     */
    toRgb(x, y) {
        const val = this.buffer[Math.floor(y) * this.width + Math.floor(x)];
        return this.toRgbFromIdx(val);
    }

    /**
     * 문자열 데이터로부터 새로운 레이어 인스턴스를 생성합니다.
     */
    static fromString(str, width, height) {
        if (nativeCore && nativeCore.decodeHex) {
            const l = new Layer(width, height);
            const buf = nativeCore.decodeHex(str);
            l.buffer.set(buf);
            return l;
        }
        const l = new Layer(width, height);
        for (let i = 0; i < width * height; i++) {
            const hex = str.substring(i * 2, i * 2 + 2);
            l.buffer[i] = hex ? parseInt(hex, 16) : 0;
        }
        return l;
    }
}
