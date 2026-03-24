import { test, expect } from '@playwright/test';
import fs from 'fs';

test.describe('Visual Differentiation System', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.waitForTimeout(500);
        await page.locator('.generator-btn').first().click(); // Nature Gen
        await page.waitForTimeout(500);
    });

    // Helper to measure trunk height
    const measureTrunkHeight = async (page) => {
        return await page.evaluate(() => {
            const canvas = document.getElementById('unipixel-canvas');
            if (!canvas) throw new Error('Unipixel Canvas not found in DOM');

            const ctx = canvas.getContext('2d');
            const w = canvas.width;
            const h = canvas.height;
            const cx = Math.floor(w / 2);

            // Debug: Capture center column
            const centerCol = [];
            const pixelDataDebug = ctx.getImageData(cx, 0, 1, h).data;
            for (let y = 0; y < h; y++) {
                const i = y * 4;
                centerCol.push(`rgba(${pixelDataDebug[i]},${pixelDataDebug[i + 1]},${pixelDataDebug[i + 2]},${pixelDataDebug[i + 3]})`);
            }

            let maxHeight = 0;
            // Scan columns around center (12 to 20)
            for (let x = cx - 4; x <= cx + 4; x++) {
                const pd = ctx.getImageData(x, 0, 1, h).data;
                let height = 0;
                for (let y = h - 1; y >= 0; y--) {
                    const idx = y * 4;
                    const r = pd[idx];
                    const g = pd[idx + 1];
                    const b = pd[idx + 2];
                    const a = pd[idx + 3];

                    if (a > 0) {
                        const isGreen = (g > r + 5 && g > b + 5);
                        if (!isGreen) {
                            height++;
                        }
                    }
                }
                if (height > maxHeight) maxHeight = height;
            }
            return { height: maxHeight, debug: centerCol };
        });
    };

    test('Visual Logic Check: Trunk height varies by View Mode', async ({ page }) => {
        try {
            // 1. Measure SIDE_VIEW (Default)
            const viewSelect = page.locator('#view-mode-selector');
            await viewSelect.selectOption('SIDE');
            await page.click('#regenerate-btn');
            await page.waitForTimeout(800);
            await page.screenshot({ path: 'debug_visual.png' });
            const sideResult = await measureTrunkHeight(page);
            console.log('Side Height:', sideResult.height);

            // 2. Measure TOP_DOWN
            await viewSelect.selectOption('TOP');
            await page.click('#regenerate-btn');
            await page.waitForTimeout(800);
            const topResult = await measureTrunkHeight(page);
            console.log('Top Height:', topResult.height);

            // 3. Measure QUARTER_VIEW
            await viewSelect.selectOption('QUARTER');
            await page.click('#regenerate-btn');
            await page.waitForTimeout(800);
            const quarterResult = await measureTrunkHeight(page);
            console.log('Quarter Height:', quarterResult.height);

            // Write Diagnosis
            fs.writeFileSync('test_metrics.json', JSON.stringify({
                side: sideResult,
                top: topResult,
                quarter: quarterResult
            }, null, 2));

            const topHeight = topResult.height;
            const quarterHeight = quarterResult.height;
            const sideHeight = sideResult.height;

            // Failure Reporting
            if (topHeight >= 4) {
                throw new Error(`[FAIL] Top Height (${topHeight}) is too high! Expected < 4. Side: ${sideHeight}, Quarter: ${quarterHeight}`);
            }
            if (quarterHeight >= sideHeight * 0.85) {
                throw new Error(`[FAIL] Quarter Height (${quarterHeight}) is too tall! Expected < ${sideHeight * 0.85}. Side: ${sideHeight}`);
            }

            // Assertions
            expect(topHeight).toBeLessThan(4);
            expect(quarterHeight).toBeLessThan(sideHeight * 0.85);
            expect(sideHeight).toBeGreaterThan(5);

        } catch (error) {
            fs.writeFileSync('test_error.json', JSON.stringify({ error: error.message, stack: error.stack }, null, 2));
            throw error;
        }
    });

});
