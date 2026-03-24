/**
 * CommonJS 호환 에셋 검증 유틸리티 (for .cjs test files)
 * @param {Array} pixels - 픽셀 데이터 배열 (RGBA, 각 값 0-255)
 * @param {Object} options
 * @param {number} options.minPixels - 최소 불투명 픽셀 수 (기본 10)
 * @param {number} options.minColors - 최소 고유 색상 수 (기본 1)
 * @param {number} options.maxColors - 최대 고유 색상 수 (기본 256)
 */
function validateAsset(pixels, options = {}) {
    const { minPixels = 10, minColors = 1, maxColors = 256 } = options;
    const errors = [];
    let nonTransparentCount = 0;
    const colors = new Set();

    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3];
        if (a > 10) {
            nonTransparentCount++;
            colors.add(`${r},${g},${b}`);
        }
    }

    if (nonTransparentCount < minPixels) {
        errors.push(`Insufficient pixels: ${nonTransparentCount} < ${minPixels}`);
    }
    if (colors.size < minColors) {
        errors.push(`Insufficient colors: ${colors.size} < ${minColors}`);
    }
    if (colors.size > maxColors) {
        errors.push(`Too many colors: ${colors.size} > ${maxColors}`);
    }

    return { valid: errors.length === 0, errors, pixelCount: nonTransparentCount, colorCount: colors.size };
}

module.exports = validateAsset;
