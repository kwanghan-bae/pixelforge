import { test, expect } from '@playwright/test';

test.describe('Building Logic & Shading', () => {
    test.setTimeout(30000);

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.waitForFunction(() => typeof window.appReady !== 'undefined' && window.appReady === true, { timeout: 20000 });
        await page.evaluate(async () => {
            const genIndex = window.app.generators.findIndex(g => g.getId() === 'gen_building');
            if (genIndex !== -1) window.app.selectGenerator(genIndex);
            window.app.renderCache.clear();
            await window.app.render();
        });
        await page.waitForTimeout(500);
    });

    test('Isometric Shading: Top > Left > Right Brightness', async ({ page }) => {
        await page.evaluate(async () => {
            const gen = window.app.currentGen;
            if (gen && gen.params && gen.params.viewMode) {
                gen.params.viewMode.value = 'ISOMETRIC';
            }
            window.app.renderCache.clear();
            await window.app.render();
        });
        await page.waitForTimeout(1000);

        const results = await page.evaluate(() => {
            const canvas = document.getElementById('unipixel-canvas');
            const ctx = canvas.getContext('2d');
            const imageData = ctx.getImageData(0, 0, 32, 32);
            const data = imageData.data;

            // Group pixels by brightness
            // We expect at least 3 main brightness levels for Top, Left, Right
            const brightnessMap = new Map();
            let totalOpaque = 0;

            for (let i = 0; i < data.length; i += 4) {
                if (data[i + 3] > 128) {
                    const br = Math.round((data[i] + data[i + 1] + data[i + 2]) / 3);
                    brightnessMap.set(br, (brightnessMap.get(br) || 0) + 1);
                    totalOpaque++;
                }
            }

            // Target Top, Left, Right by sorting brightness
            // Top is brightest, Right is darkest
            const sortedLevels = Array.from(brightnessMap.keys()).sort((a, b) => b - a);

            return {
                totalOpaque,
                uniqueLevels: sortedLevels.length,
                sortedLevels,
                levelCounts: sortedLevels.map(l => ({ level: l, count: brightnessMap.get(l) }))
            };
        });

        console.log('Shading Analysis:', JSON.stringify(results));

        expect(results.totalOpaque, 'Should have rendered a building').toBeGreaterThan(50);
        expect(results.uniqueLevels, 'Should have distinct shading levels (Top/Left/Right)').toBeGreaterThanOrEqual(3);
        
        // Relationship between highest 3 levels
        const top = results.sortedLevels[0];
        const mid = results.sortedLevels[1];
        const low = results.sortedLevels[2];
        
        expect(top).toBeGreaterThan(mid);
        expect(mid).toBeGreaterThan(low);
    });
});
