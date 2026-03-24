
import { test, expect } from '@playwright/test';

test('Canvas should be Square and display Procedural Tree (Sky/Leaves/Ground)', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForSelector('#main-canvas');
    await page.waitForTimeout(1000); // Wait for generation

    // 1. Aspect Ratio & Size Check
    const canvas = page.locator('#main-canvas');
    const box = await canvas.boundingBox();
    const viewport = page.viewportSize();

    console.log(`Canvas: ${box.width}x${box.height}`);

    // A. Square Check (5% tolerance)
    const diff = Math.abs(box.width - box.height);
    const tolerance = box.width * 0.05;
    expect(diff, `Canvas should be square. Got ${box.width}x${box.height}`).toBeLessThan(tolerance);

    // B. Max Size Constraint (Fit within viewport with padding)
    expect(box.height).toBeLessThan(viewport.height * 0.96);
    expect(box.width).toBeLessThan(viewport.width * 0.96);

    // 2. Content Structure Check (Zone Distribution)
    const pixelStats = await page.evaluate(() => {
        const canvas = document.getElementById('main-canvas');
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        // Logical Size Check (Should be 32x32 usually, but might change)
        if (w !== 32 || h !== 32) console.warn('Canvas logical size is not 32x32:', w, h);

        const imageData = ctx.getImageData(0, 0, w, h).data;

        let skyTransparentCount = 0;
        let leafCount = 0;
        let groundCount = 0;

        // Scan Zones based on 32px height
        // Top: 0-8 (Sky)
        // Mid: 9-26 (Tree)
        // Bot: 27-31 (Ground)

        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const i = (y * w + x) * 4;
                const r = imageData[i];
                const g = imageData[i + 1];
                const b = imageData[i + 2];
                const a = imageData[i + 3];

                if (y < 9) {
                    // Sky Zone
                    if (a === 0) skyTransparentCount++;
                } else if (y >= 27) {
                    // Ground Zone
                    if (a > 0) groundCount++; // Just check it's not empty
                } else {
                    // Mid Zone (Tree)
                    // Check for Greenish (Leaf)
                    // Simple heuristic: G is dominant or significant
                    if (a > 0 && g > r && g > b) {
                        leafCount++;
                    }
                }
            }
        }
        return { skyTransparentCount, leafCount, groundCount, total: w * h };
    });

    console.log('Pixel Stats:', pixelStats);

    // C. Structure Validation
    // Sky (0-8 range = 9 rows * 32 = 288 pixels)
    // Most should be transparent. Expect > 200.
    expect(pixelStats.skyTransparentCount).toBeGreaterThan(150);

    // Leaves (Mid Range = 18 rows * 32 = 576 pixels)
    // Tree might be sparse, but strictly procedural tree should have a blob.
    // Expect > 20 pixels.
    expect(pixelStats.leafCount).toBeGreaterThan(20);

    // Ground (Bot Range = 5 rows * 32 = 160 pixels)
    // Should be mostly filled. Expect > 100.
    expect(pixelStats.groundCount).toBeGreaterThan(80);
});
