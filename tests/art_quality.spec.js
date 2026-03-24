
import { test, expect } from '@playwright/test';

test('Art Quality: Tier 2 Organic Tree Verification', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForSelector('#main-canvas');
    // Trigger generation to ensure new tree
    const genBtn = page.locator('#regenerate-btn');
    if (await genBtn.count() > 0) {
        await genBtn.click();
        await page.waitForTimeout(1000);
    }

    // Evaluate Pixel Data
    const metrics = await page.evaluate(() => {
        const canvas = document.getElementById('main-canvas');
        if (!canvas) return null;

        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        const imageData = ctx.getImageData(0, 0, w, h).data;

        const uniqueGreens = new Set();
        const trunkXMap = {}; // y -> x set (to check wiggle)

        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const i = (y * w + x) * 4;
                const r = imageData[i];
                const g = imageData[i + 1];
                const b = imageData[i + 2];
                const a = imageData[i + 3];

                if (a === 0) continue;

                const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0').toUpperCase()).join('');

                // Green: G > R and G > B (Basic Leaf Heuristic)
                const isGreen = g > r && g > b;

                if (isGreen) {
                    if (y < 25) { // Strict Tree Zone
                        uniqueGreens.add(hex);
                    }
                }

                // Trunk Detection (Robust to Grey/Brown Palette Mapping)
                // Logic: "Not Green" pixels in the central column area (x=10..22)
                // and within the trunk vertical zone (y=10..28)
                if (y > 10 && y < 28) {
                    if (x >= 10 && x <= 22) {
                        if (!isGreen) {
                            trunkXMap[y] = x;
                        }
                    }
                }
            }
        }

        // Calculate Trunk Variance (Standard Deviation of X)
        const trunkXs = Object.values(trunkXMap);
        let variance = 0;
        if (trunkXs.length > 2) {
            const mean = trunkXs.reduce((a, b) => a + b, 0) / trunkXs.length;
            variance = trunkXs.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / trunkXs.length;
        }

        return {
            uniqueGreenCount: uniqueGreens.size,
            uniqueGreens: Array.from(uniqueGreens),
            trunkVariance: variance,
            trunkPoints: trunkXs.length
        };
    });

    console.log('Art Metrics:', metrics);

    // 1. Shading Check: At least 3 shades of green for volume
    expect(metrics.uniqueGreenCount, `Should have at least 3 shades of green. Found: ${metrics.uniqueGreens.join(', ')}`).toBeGreaterThanOrEqual(3);

    // 2. Organic Shape Check: Trunk Variance > 0.5 (Wobbly line)
    expect(metrics.trunkVariance, 'Trunk should be organic (non-linear variance > 0.5)').toBeGreaterThan(0.5);
});
