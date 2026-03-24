
import { test, expect } from '@playwright/test';
import fs from 'fs';

test('Should download native 32x32 PNG', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForSelector('#main-canvas');

    // Trigger generation just in case
    const genBtn = page.locator('#regenerate-btn');
    if (await genBtn.count() > 0) {
        await genBtn.click();
        await page.waitForTimeout(500);
    }

    // Setup Download Listener
    const downloadPromise = page.waitForEvent('download');

    // Click Save Button
    // Button text is "PNG 저장" in Korean
    await page.getByRole('button', { name: 'PNG 저장' }).click();

    const download = await downloadPromise;
    const downloadPath = await download.path();

    // Stats
    const stats = fs.statSync(downloadPath);
    console.log(`Downloaded file: ${download.suggestedFilename()}`);
    console.log(`Size: ${stats.size} bytes`);

    // 32x32 PNG should be small (< 2000 bytes).
    // 600x600 would be > 10KB.
    expect(stats.size, 'File size should reflect 32x32 resolution').toBeLessThan(2000);
});
