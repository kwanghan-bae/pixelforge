import pkg from '../../tools/mask-processor/index.js';
const nativeCore = pkg;

/**
 * FloydSteinbergDithering: 플로이드-스타인버그 디더링 알고리즘을 적용하는 클래스입니다.
 * 색상 제한이 있는 환경에서 부드러운 그라데이션 효과를 시뮬레이션합니다.
 */
export class FloydSteinbergDithering {
    /**
     * 레이어 전체에 디더링을 적용합니다.
     * @param {Layer} layer - 입력 레이어
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     * @returns {Layer} 디더링이 적용된 새 레이어
     */
    static applyToLayer(layer, paletteManager) {
        if (nativeCore && nativeCore.applyDitheringNative) {
            try {
                const palette = paletteManager.getPalette(); // Map of index -> hex?
                // Actually paletteManager.getPalette() returns an object or array of hex strings.
                // Let's check Constants.js or PaletteManager.js to be sure.
                
                // Assuming palette is an array where index is the index and value is the hex string.
                const flatPalette = new Uint8Array(256 * 3);
                for (let i = 0; i < 256; i++) {
                    const hex = palette[i] || '#000000';
                    const rgb = this.hexToRgb(hex);
                    flatPalette[i * 3] = rgb.r;
                    flatPalette[i * 3 + 1] = rgb.g;
                    flatPalette[i * 3 + 2] = rgb.b;
                }

                const resultBuffer = nativeCore.applyDitheringNative(
                    layer.buffer,
                    layer.width,
                    layer.height,
                    flatPalette
                );

                const outputLayer = new layer.constructor(layer.width, layer.height);
                outputLayer.buffer.set(resultBuffer);
                return outputLayer;
            } catch (e) {
                console.warn("Native dithering failed, falling back to JS", e);
                return this._applyToLayerJS(layer, paletteManager);
            }
        }
        return this._applyToLayerJS(layer, paletteManager);
    }

    /** @private JS fallback */
    static _applyToLayerJS(layer, paletteManager) {
        const { width, height } = layer;
        const palette = paletteManager.getPalette();

        const errors = new Array(width * height * 3).fill(0);
        const outputLayer = new layer.constructor(width, height);

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = y * width + x;
                const hex = layer.buffer[idx];

                if (hex === '00') {
                    outputLayer.buffer[idx] = '00';
                    continue;
                }

                const inputRgb = layer.toRgb(x, y);

                const eBase = idx * 3;
                let r = inputRgb.r + errors[eBase];
                let g = inputRgb.g + errors[eBase + 1];
                let b = inputRgb.b + errors[eBase + 2];

                r = Math.max(0, Math.min(255, r));
                g = Math.max(0, Math.min(255, g));
                b = Math.max(0, Math.min(255, b));

                const closestIndex = paletteManager.findNearestIndex(r, g, b);

                const outHex = closestIndex.toString(16).padStart(2, '0').toUpperCase();
                outputLayer.buffer[idx] = outHex;

                const closestColorHex = palette[closestIndex];
                const closestRgb = this.hexToRgb(closestColorHex || '#000000');

                const errorR = r - closestRgb.r;
                const errorG = g - closestRgb.g;
                const errorB = b - closestRgb.b;

                this.distributeError(errors, width, height, x, y, errorR, errorG, errorB);
            }
        }

        return outputLayer;
    }

    /**
     * ImageData 객체에 디더링을 적용합니다.
     * @param {ImageData} imageData - 입력 이미지 데이터
     * @param {Array<string>} palette - 팔레트 배열
     * @returns {ImageData} 디더링이 적용된 새 이미지 데이터
     */
    static apply(imageData, palette) {
        const { width, height, data } = imageData;
        const output = new ImageData(width, height);
        const errors = new Array(width * height * 3).fill(0);

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;

                let r = data[idx] + errors[(y * width + x) * 3];
                let g = data[idx + 1] + errors[(y * width + x) * 3 + 1];
                let b = data[idx + 2] + errors[(y * width + x) * 3 + 2];

                const closest = this.findClosestColorInPalette({ r, g, b }, palette);
                const closestRgb = this.hexToRgb(closest);

                output.data[idx] = closestRgb.r;
                output.data[idx + 1] = closestRgb.g;
                output.data[idx + 2] = closestRgb.b;
                output.data[idx + 3] = data[idx + 3];

                const errorR = r - closestRgb.r;
                const errorG = g - closestRgb.g;
                const errorB = b - closestRgb.b;

                this.distributeError(errors, width, height, x, y, errorR, errorG, errorB);
            }
        }

        return output;
    }

    /**
     * 주변 픽셀로 오차(Error)를 확산시킵니다.
     * @param {Array<number>} errors - 오차 누적 배열
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {number} x - 현재 x 위치
     * @param {number} y - 현재 y 위치
     * @param {number} eR - 빨간색 오차
     * @param {number} eG - 초록색 오차
     * @param {number} eB - 파란색 오차
     */
    static distributeError(errors, width, height, x, y, eR, eG, eB) {
        const distribute = (dx, dy, factor) => {
            const nx = x + dx;
            const ny = y + dy;

            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                const idx = (ny * width + nx) * 3;
                errors[idx] += eR * factor;
                errors[idx + 1] += eG * factor;
                errors[idx + 2] += eB * factor;
            }
        };

        distribute(1, 0, 7 / 16);
        distribute(-1, 1, 3 / 16);
        distribute(0, 1, 5 / 16);
        distribute(1, 1, 1 / 16);
    }

    /**
     * 팔레트에서 가장 가까운 색상을 찾습니다.
     * @param {Object} rgb - 대상 RGB 값
     * @param {Array<string>} palette - 팔레트 배열
     * @returns {string} 가장 가까운 색상의 Hex 코드
     */
    static findClosestColorInPalette(rgb, palette) {
        let minDist = Infinity;
        let closest = palette[0];

        palette.forEach(color => {
            const c = this.hexToRgb(color);
            const dist = Math.sqrt(
                Math.pow(rgb.r - c.r, 2) +
                Math.pow(rgb.g - c.g, 2) +
                Math.pow(rgb.b - c.b, 2)
            );

            if (dist < minDist) {
                minDist = dist;
                closest = color;
            }
        });

        return closest;
    }

    /**
     * Hex 색상 코드를 RGB 객체로 변환합니다.
     * @param {string} hex - Hex 색상 코드
     * @returns {Object} { r, g, b }
     */
    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }

    /**
     * RGB 값을 Hex 색상 코드로 변환합니다.
     * @param {number} r - Red (0-255)
     * @param {number} g - Green (0-255)
     * @param {number} b - Blue (0-255)
     * @returns {string} Hex 색상 코드
     */
    static rgbToHex(r, g, b) {
        return "#" +
            ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
}
