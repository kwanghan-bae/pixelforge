/**
 * [CanvasExtractor] 클래스는 브라우저 컨텍스트 내의 캔버스 엘리먼트에서 픽셀 데이터를 추출합니다.
 */
export class CanvasExtractor {
    /**
     * [extract] 메서드는 지정된 선택자의 캔버스에서 데이터URL 또는 버퍼를 가져옵니다.
     */
    static async extract(page, selector) {
        return await page.evaluate((sel) => {
            const canvas = document.querySelector(sel);
            return canvas ? canvas.toDataURL() : null;
        }, selector);
    }
}

/**
 * [extractCanvasData] unipixel-canvas에서 RGBA 픽셀 배열을 추출합니다.
 * @param {Page} page - Playwright Page 객체
 * @returns {Promise<number[]>} RGBA 픽셀 데이터 배열
 */
export async function extractCanvasData(page) {
    return await page.evaluate(() => {
        const canvas = document.getElementById('unipixel-canvas');
        if (!canvas) throw new Error('Canvas not found: unipixel-canvas');
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        return Array.from(imageData.data);
    });
}
