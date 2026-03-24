
import { test, expect } from '@playwright/test';

test.describe('Texture UI & Rendering Verification', () => {

    test.beforeEach(async ({ page }) => {
        // Capture console logs
        page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));

        await page.goto('/');
        await page.waitForTimeout(500);

        // Switch to Building Generator
        const buildingBtn = page.locator('button.generator-btn', { hasText: '🏰' });

        if (await buildingBtn.count() > 0) {
            await buildingBtn.first().click();
        } else {
            await page.click('button:has-text("generators.building")');
        }
        await page.waitForTimeout(500);
    });

    test('UI Schema Loading: Params should not be undefined', async ({ page }) => {
        // Check for 'Type' dropdown label
        await expect(page.locator('text=Type')).toBeVisible();
        await expect(page.locator('text=Material')).toBeVisible();

        // Check for 'House' option in Type dropdown using Label association
        // Structure: div.param-group contains label and select
        // Loop through all param-groups to find the one with label "Type"

        const typeSelect = page.locator('.param-group', { hasText: 'Type' }).locator('select');
        const typeContent = await typeSelect.innerText();
        expect(typeContent).toContain('House');
        expect(typeContent).toContain('Tower');

        // Check for 'Brick' option in Material dropdown
        const materialSelect = page.locator('.param-group', { hasText: 'Material' }).locator('select');
        const materialContent = await materialSelect.innerText();
        expect(materialContent).toContain('Brick');
        expect(materialContent).toContain('Stone');

        // Verify NO "undefined" text in labels
        const bodyText = await page.locator('body').innerText();
        expect(bodyText).not.toContain('Type: undefined');
        expect(bodyText).not.toContain('Material: undefined');
    });

    test('Texture Rendering: Check Pixel Variance (Noise/Brick)', async ({ page }) => {
        // Evaluate pixel data from the canvas
        // We expect the 'Brick' texture to have variance, unlike a flat fill.

        const variance = await page.evaluate(() => {
            const canvas = window.unipixelCanvas;
            const ctx = canvas.getContext('2d');
            const cx = 16;
            const cy = 24;

            // Sample a 4x4 area on the Left Face (Base Color)
            // Left Face Center-ish: cx - 10, cy - 10
            const sx = cx - 10;
            const sy = cy - 10;

            const imageData = ctx.getImageData(sx, sy, 8, 8);
            const data = imageData.data;
            let colors = [];

            for (let i = 0; i < data.length; i += 4) {
                if (data[i + 3] > 0) { // Opaque only
                    colors.push(data[i]); // Red channel is enough
                }
            }

            if (colors.length === 0) return 0;

            // Calculate Variance
            const mean = colors.reduce((a, b) => a + b, 0) / colors.length;
            const variance = colors.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / colors.length;

            return variance;
        });

        console.log('Texture Variance:', variance);

        // Flat color variance is 0. Texture should be > 0.
        // Brick pattern has lines, so variance should be high.
        // Even Noise has variance.
        expect(variance).toBeGreaterThan(0);
    });

});
