import { test, expect } from '@playwright/test';

test.describe('Exotic Trees Generation', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.waitForTimeout(500);
        // Select Nature Generator
        await page.locator('.generator-btn').first().click();
        await page.waitForTimeout(500);
    });

    test('Should generate Bamboo with multi-stem trunk', async ({ page }) => {
        // 1. Select Bamboo from Dropdown
        const select = page.locator('#param-treeType');
        await select.selectOption({ label: 'Bamboo (대나무)' });

        // 2. Click Generate
        await page.click('#regenerate-btn');
        await page.waitForTimeout(1000); // Wait for generation

        // 3. Analyze Canvas Pixels
        const pixelData = await page.evaluate(() => {
            const canvas = document.getElementById('main-canvas');
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            // Scan mid-trunk row (y=20) to avoid ground interference
            const scanY = 20;
            const rowPixels = ctx.getImageData(0, scanY, width, 1).data;

            let transitions = 0;
            let inStem = false;

            for (let x = 0; x < width; x++) {
                const i = x * 4;
                const alpha = rowPixels[i + 3];
                // Simple alpha check for existence
                if (alpha > 0) {
                    if (!inStem) {
                        inStem = true;
                        transitions++;
                    }
                } else {
                    inStem = false;
                }
            }
            return { transitions, width, height };
        });

        console.log(`Bamboo Bottom Row Transitions: ${pixelData.transitions}`);
        // Bamboo should have at least 3 stems -> 3 blocks of pixels -> 3 transitions (0->1)
        expect(pixelData.transitions).toBeGreaterThanOrEqual(3);
    });

    test('Should generate Palm Tree with star-burst canopy', async ({ page }) => {
        // 1. Select Palm
        const select = page.locator('#param-treeType');
        await select.selectOption({ label: 'Palm Tree (야자수)' });

        // 2. Click Generate
        await page.click('#regenerate-btn');
        await page.waitForTimeout(1000);

        // 3. Analyze Canvas Pixels (Star Burst Check)
        const checkData = await page.evaluate(() => {
            const canvas = document.getElementById('main-canvas');
            const ctx = canvas.getContext('2d');
            const w = canvas.width;
            const h = canvas.height;

            // Check top area for wide spread
            // Palm leaves should reach far left and far right in the top half
            const topHalf = ctx.getImageData(0, 0, w, h / 2).data;
            let leftMost = w;
            let rightMost = 0;

            for (let y = 0; y < h / 2; y++) {
                for (let x = 0; x < w; x++) {
                    const idx = (y * w + x) * 4;
                    if (topHalf[idx + 3] > 0) {
                        if (x < leftMost) leftMost = x;
                        if (x > rightMost) rightMost = x;
                    }
                }
            }
            return { leftMost, rightMost, spread: rightMost - leftMost };
        });

        console.log(`Palm Spread: ${checkData.spread}`);
        // Palm canopy should be wide
        expect(checkData.spread).toBeGreaterThan(10);
    });

});
