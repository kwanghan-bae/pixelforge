/**
 * CommonJS 호환 캔버스 데이터 추출 유틸리티 (for .cjs test files)
 */

/**
 * 캔버스에서 픽셀 데이터를 추출합니다.
 * @param {Page} page - Playwright Page 객체
 * @returns {Promise<Array>} - 픽셀 데이터 (RGBA)
 */
async function extractCanvasData(page) {
    return await page.evaluate(() => {
        const canvas = document.getElementById('unipixel-canvas');
        if (!canvas) {
            throw new Error('Canvas not found');
        }
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        return Array.from(imageData.data); // Convert to plain Array for serialization
    });
}

module.exports = extractCanvasData;
