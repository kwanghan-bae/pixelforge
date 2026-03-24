import { PIXEL_COLORS, WEATHER_TYPE } from './Constants.js';

/**
 * LayerEffects: 레이어에 적용되는 다양한 시뮬레이션 및 그리기 효과.
 * Layer 클래스의 복잡도를 낮추기 위해 별도의 유틸리티로 분리되었습니다.
 */
export class LayerEffects {
    /**
     * 수묵화 효과: 잉크 번짐(Bleeding) 시뮬레이션을 적용합니다.
     */
    static applyBleed(layer, probability = 0.3, bleedColorIdx = PIXEL_COLORS.INK_BLEED) {
        // Native Load (Node.js Only)
        if (typeof window === 'undefined') {
            try {
                // ESM에서 CJS 네이티브 모듈을 로드하기 위한 동적 패턴
                // 브라우저 빌드 시 에러를 방지하기 위해 try-catch로 감싸고 
                // 환경을 확인합니다.
                const nativeCore = require('../../tools/mask-processor/index.js');
                if (nativeCore && nativeCore.applyBleedIndices) {
                    const colorIdx = typeof bleedColorIdx === 'string' ? parseInt(bleedColorIdx, 16) : bleedColorIdx;
                    const seed = Math.floor(Math.random() * 1000000);
                    const result = nativeCore.applyBleedIndices(Buffer.from(layer.buffer), layer.width, layer.height, probability, colorIdx, seed);
                    layer.buffer.set(result);
                    return layer;
                }
            } catch (e) {
                console.warn("[LayerEffects] Native applyBleed failed:", e);
            }
        }

        const newBuffer = new Uint8Array(layer.buffer);
        const trans = 0;
        const bleed = typeof bleedColorIdx === 'string' ? parseInt(bleedColorIdx, 16) : bleedColorIdx;

        for (let y = 1; y < layer.height - 1; y++) {
            for (let x = 1; x < layer.width - 1; x++) {
                const idx = y * layer.width + x;
                if (layer.buffer[idx] !== trans && Math.random() < probability) {
                    [idx - 1, idx + 1, idx - layer.width, idx + layer.width].forEach(n => {
                        if (newBuffer[n] === trans) newBuffer[n] = bleed;
                    });
                }
            }
        }
        layer.buffer.set(newBuffer);
        return layer;
    }

    /**
     * 절차적 날씨 효과: 비나 눈 효과를 레이어에 추가합니다.
     */
    static applyWeather(layer, type, intensity, rng) {
        if (type === WEATHER_TYPE.NONE || intensity === 0) return layer;
        
        // Native Acceleration
        if (typeof window === 'undefined') {
            try {
                const nativeCore = require('../../tools/mask-processor/index.js');
                if (nativeCore && nativeCore.applyWeatherIndices) {
                    const weatherType = (type === WEATHER_TYPE.RAIN) ? 1 : 2;
                    const weatherColor = typeof PIXEL_COLORS.RAIN_SNOW === 'string' ? parseInt(PIXEL_COLORS.RAIN_SNOW, 16) : PIXEL_COLORS.RAIN_SNOW;
                    const seed = rng.range(0, 1000000);
                    const result = nativeCore.applyWeatherIndices(Buffer.from(layer.buffer), layer.width, layer.height, weatherType, intensity, seed, weatherColor);
                    layer.buffer.set(result);
                    return layer;
                }
            } catch (e) {
                console.warn("[LayerEffects] Native applyWeather failed:", e);
            }
        }

        // [JS Fallback]
        const count = Math.floor((layer.width * layer.height) * (intensity / 1000));
        if (type === WEATHER_TYPE.RAIN) {
            for (let i = 0; i < count; i++) {
                const x = rng.range(0, layer.width);
                const y = rng.range(0, layer.height);
                this.drawSumiLine(layer, x, y, x - 1, y + 2, PIXEL_COLORS.RAIN_SNOW, 0);
            }
        } else if (type === WEATHER_TYPE.SNOW) {
            for (let i = 0; i < count * 2; i++) {
                layer.setPixel(rng.range(0, layer.width), rng.range(0, layer.height), PIXEL_COLORS.RAIN_SNOW);
            }
        }
        return layer;
    }

    /**
     * 예술적 붓 터치: '건조함(Dryness)' 효과가 포함된 선 그리기
     */
    static drawSumiLine(layer, x0, y0, x1, y1, hex, dryFactor = 0.2) {
        const dx = Math.abs(x1 - x0);
        const dy = Math.abs(y1 - y0);
        const sx = (x0 < x1) ? 1 : -1;
        const sy = (y0 < y1) ? 1 : -1;
        let err = dx - dy;
        let step = 0;
        
        while (true) {
            if (Math.random() > (step / 50) * dryFactor) {
                layer.setPixel(x0, y0, hex);
            }
            if (x0 === x1 && y0 === y1) break;
            const e2 = 2 * err;
            if (e2 > -dy) { err -= dy; x0 += sx; }
            if (e2 < dx) { err += dx; y0 += sy; }
            step++;
        }
        return layer;
    }

    /**
     * 원 또는 원형 파동 효과를 그립니다.
     */
    static drawCircle(layer, cx, cy, radius, hex, filled = false) {
        for (let y = -radius; y <= radius; y++) {
            for (let x = -radius; x <= radius; x++) {
                const d = Math.sqrt(x*x + y*y);
                if (filled ? (d <= radius) : (Math.abs(d - radius) < 0.8)) {
                    layer.setPixel(cx + x, cy + y, hex);
                }
            }
        }
        return layer;
    }

    /**
     * 텍스처 합성: 종이 질감과 같은 노이즈를 추가합니다.
     */
    static applyPaperTexture(layer, intensity = 0.1) {
        if (typeof window === 'undefined') {
            try {
                const nativeCore = require('../../tools/mask-processor/index.js');
                if (nativeCore && nativeCore.applyPaperTextureNative) {
                    const n1 = typeof PIXEL_COLORS.PAPER_NOISE_1 === 'string' ? parseInt(PIXEL_COLORS.PAPER_NOISE_1, 16) : PIXEL_COLORS.PAPER_NOISE_1;
                    const n2 = typeof PIXEL_COLORS.PAPER_NOISE_2 === 'string' ? parseInt(PIXEL_COLORS.PAPER_NOISE_2, 16) : PIXEL_COLORS.PAPER_NOISE_2;
                    const seed = Math.floor(Math.random() * 1000000);
                    const result = nativeCore.applyPaperTextureNative(Buffer.from(layer.buffer), intensity, seed, n1, n2);
                    layer.buffer.set(result);
                    return layer;
                }
            } catch (e) {
                console.warn("[LayerEffects] Native applyPaperTexture failed:", e);
            }
        }

        for (let i = 0; i < layer.buffer.length; i++) {
            if (layer.buffer[i] !== 0 && Math.random() < intensity) {
                layer.buffer[i] = Math.random() > 0.5 ? 
                    (typeof PIXEL_COLORS.PAPER_NOISE_1 === 'string' ? parseInt(PIXEL_COLORS.PAPER_NOISE_1, 16) : PIXEL_COLORS.PAPER_NOISE_1) : 
                    (typeof PIXEL_COLORS.PAPER_NOISE_2 === 'string' ? parseInt(PIXEL_COLORS.PAPER_NOISE_2, 16) : PIXEL_COLORS.PAPER_NOISE_2);
            }
        }
        return layer;
    }

    /**
     * 노이즈 지터 효과를 적용합니다.
     */
    static applyJitterIndices(layer, probability = 0.1, seed = Math.floor(Math.random() * 1000000)) {
        if (typeof window === 'undefined') {
            try {
                const nativeCore = require('../../tools/mask-processor/index.js');
                if (nativeCore && nativeCore.applyJitterIndices) {
                    const result = nativeCore.applyJitterIndices(Buffer.from(layer.buffer), layer.width, layer.height, probability, seed);
                    layer.buffer.set(result);
                    return layer;
                }
            } catch (e) {
                console.warn("[LayerEffects] Native applyJitterIndices failed:", e);
            }
        }
        
        // JS Fallback
        for (let i = 0; i < layer.buffer.length; i++) {
            if (layer.buffer[i] !== 0 && Math.random() < probability) {
                const offsetX = Math.floor(Math.random() * 3) - 1;
                const offsetY = Math.floor(Math.random() * 3) - 1;
                const targetIdx = i + (offsetY * layer.width) + offsetX;
                if (targetIdx >= 0 && targetIdx < layer.buffer.length) {
                    layer.buffer[targetIdx] = layer.buffer[i];
                }
            }
        }
        return layer;
    }
}
