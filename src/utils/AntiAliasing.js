/**
 * AntiAliasing: 픽셀 아트 안티앨리어싱 유틸리티
 * Semi-Tone 색상 블렌딩 지원
 */
export class AntiAliasing {
    /**
     * 두 색상 사이의 중간 톤 생성
     * @param {string} color1 - 첫 번째 색상 (hex)
     * @param {string} color2 - 두 번째 색상 (hex)
     * @param {number} ratio - 혼합 비율 (0.0 ~ 1.0)
     * @returns {string} 중간 톤 색상 (hex)
     */
    static blendColors(color1, color2, ratio = 0.5) {
        const c1 = this.hexToRgb(color1);
        const c2 = this.hexToRgb(color2);

        const r = Math.round(c1.r * (1 - ratio) + c2.r * ratio);
        const g = Math.round(c1.g * (1 - ratio) + c2.g * ratio);
        const b = Math.round(c1.b * (1 - ratio) + c2.b * ratio);

        return this.rgbToHex(r, g, b);
    }

    /**
     * HEX 색상을 RGB 객체로 변환
     * @param {string} hex - HEX 색상 코드 (#RRGGBB 또는 RRGGBB)
     * @returns {Object} {r, g, b} RGB 객체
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
     * RGB 값을 HEX 색상 코드로 변환
     * @param {number} r - Red (0~255)
     * @param {number} g - Green (0~255)
     * @param {number} b - Blue (0~255)
     * @returns {string} HEX 색상 코드 (#RRGGBB)
     */
    static rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
}
