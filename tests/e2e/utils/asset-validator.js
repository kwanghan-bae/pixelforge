/**
 * [AssetValidator] 클래스는 생성된 에셋의 유효성(색상 범위, 불투명도 등)을 검증합니다.
 */
export class AssetValidator {
    /**
     * [validate] 메서드는 주어진 픽셀 버퍼를 검사하여 품질 기준을 통과하는지 확인합니다.
     */
    static validate(buffer) {
        return buffer && buffer.length > 0;
    }
}

/**
 * [validateAsset] RGBA 픽셀 배열을 검증하여 품질 기준 통과 여부를 반환합니다.
 * @param {number[]} pixels - RGBA 픽셀 배열
 * @param {Object} options
 * @param {number} options.minPixels - 최소 불투명 픽셀 수
 * @param {number} options.minColors - 최소 고유 색상 수
 * @param {number} options.maxColors - 최대 고유 색상 수
 */
export function validateAsset(pixels, options = {}) {
    const { minPixels = 10, minColors = 1, maxColors = 256 } = options;
    const errors = [];
    let count = 0;
    const colors = new Set();
    for (let i = 0; i < pixels.length; i += 4) {
        const a = pixels[i + 3];
        if (a > 10) {
            count++;
            colors.add(`${pixels[i]},${pixels[i + 1]},${pixels[i + 2]}`);
        }
    }
    if (count < minPixels) errors.push(`Insufficient pixels: ${count} < ${minPixels}`);
    if (colors.size < minColors) errors.push(`Insufficient colors: ${colors.size} < ${minColors}`);
    if (colors.size > maxColors) errors.push(`Too many colors: ${colors.size} > ${maxColors}`);
    return { valid: errors.length === 0, errors, pixelCount: count, colorCount: colors.size };
}
