/**
 * HexCodec: UniPixel-8의 데이터 인코딩/디코딩 엔진.
 */
let nativeCore = null;
try {
    // mask-processor 모듈이 빌드되어 있다면 네이티브 가속 사용
    nativeCore = require('../../tools/mask-processor/index.js');
} catch (e) {
    // console.log("Native accelerator not found, using JS fallback.");
}

export class HexCodec {
    /**
     * 16진수 맵 문자열을 이미지 데이터(ImageData)로 변환합니다.
     * @param {string} hexMap - 데이터 문자열 (예: "00FF01...")
     * @param {number} _width - 레이어 너비 (기본값: 32)
     * @param {string[]} palette - 256색 팔레트 배열
     * @returns {ImageData|Object} 변환된 이미지 데이터 객체
     */
    static hexToImageData(hexMap, _width, palette) {
        // [Critical Fix] 제공된 너비를 사용하거나 기본값 32를 적용함
        const width = _width || 32;
        const cleanHex = (hexMap || "").replace(/[^0-9a-fA-F]/g, '');
        if (cleanHex.length % 2 !== 0) return null;
        const totalPixels = cleanHex.length / 2;
        const indices = new Uint8Array(totalPixels);
        for (let i = 0; i < totalPixels; i++) {
            indices[i] = parseInt(cleanHex.substring(i * 2, i * 2 + 2), 16);
        }
        return this.indicesToImageData(indices, width, palette);
    }

    /**
     * 픽셀 인덱스 배열(Uint8Array)을 이미지 데이터(ImageData)로 변환합니다. (High Performance)
     * @param {Uint8Array|Buffer} indices - 픽셀 인덱스 배열
     * @param {number} width - 레이어 너비
     * @param {string[]} palette - 256색 팔레트 배열
     * @returns {ImageData|Object} 변환된 이미지 데이터 객체
     */
    static indicesToImageData(indices, width, palette) {
        const totalPixels = indices.length;
        const height = Math.ceil(totalPixels / width);
        const data = new Uint8ClampedArray(width * height * 4);
        
        // Palette RGB Cache for performance
        const rgbCache = new Array(256);

        for (let i = 0; i < totalPixels; i++) {
            const idx = indices[i];
            const target = i * 4;

            if (idx === 0) { // Transparent
                data[target + 3] = 0;
                continue;
            }

            if (rgbCache[idx]) {
                const rgb = rgbCache[idx];
                data[target] = rgb.r;
                data[target + 1] = rgb.g;
                data[target + 2] = rgb.b;
                data[target + 3] = 255;
            } else {
                const colorHex = palette[idx];
                if (colorHex) {
                    const rgb = this.hexToRgb(colorHex);
                    rgbCache[idx] = rgb;
                    data[target] = rgb.r;
                    data[target + 1] = rgb.g;
                    data[target + 2] = rgb.b;
                    data[target + 3] = 255;
                } else {
                    data[target + 3] = 0;
                }
            }
        }

        if (typeof ImageData !== 'undefined') {
            return new ImageData(data, width, height);
        } else {
            return { width, height, data };
        }
    }

    /**
     * 이미지 데이터를 16진수 맵 문자열로 인코딩합니다.
     * @param {Uint8ClampedArray} data - 이미지 픽셀 데이터
     * @param {string[]} palette - 팔레트 배열
     * @returns {string} 16진수 맵 문자열
     */
    static imageDataToHex(data, palette) {
        let result = "";
        const paletteRgb = palette.map((c, i) => i === 0 ? null : this.hexToRgb(c));

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const a = data[i + 3];

            if (a < 128) {
                result += "00";
                continue;
            }

            const closestIdx = this.getClosestPaletteIndex(r, g, b, paletteRgb, palette);
            result += closestIdx.toString(16).toUpperCase().padStart(2, '0');
        }
        return result;
    }

    /**
     * RGB 값과 가장 유사한 팔레트 색상의 인덱스를 찾습니다.
     * @param {number} r - Red
     * @param {number} g - Green
     * @param {number} b - Blue
     * @param {Object[]} paletteRgb - RGB로 변환된 팔레트 데이터
     * @returns {number} 가장 가까운 색상의 인덱스
     */
    static getClosestPaletteIndex(r, g, b, paletteRgb, originalPalette) {
        // [Optimization] Napi-rs 네이티브 가속 사용
        if (nativeCore && nativeCore.getClosestPaletteIndex && originalPalette) {
            return nativeCore.getClosestPaletteIndex(r, g, b, originalPalette);
        }

        let minDistance = Infinity;
        let closestIdx = 1; // 기본값 (투명이 아닌 첫 번째 색상)

        for (let p = 1; p < paletteRgb.length; p++) {
            if (!paletteRgb[p]) continue;
            // 유클리드 거리의 제곱을 사용하여 거리 비교 (속도 최적화)
            const dist = Math.pow(r - paletteRgb[p].r, 2) +
                         Math.pow(g - paletteRgb[p].g, 2) +
                         Math.pow(b - paletteRgb[p].b, 2);
            if (dist < minDistance) {
                minDistance = dist;
                closestIdx = p;
            }
        }
        return closestIdx;
    }

    /**
     * 16진수 색상 코드(#RRGGBB)를 RGB 객체로 변환합니다.
     * @param {string} hex - 색상 코드
     * @returns {Object} {r, g, b} 형태의 객체
     */
    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }
}

