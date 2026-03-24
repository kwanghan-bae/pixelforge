
import { test, expect } from '@playwright/test';

test('Sidebar should contain at least 10 category buttons', async ({ page }) => {
    // 1. Attach Console & Error Listeners (CRITICAL for Debugging)
    page.on('console', msg => {
        if (msg.type() === 'error') console.log(`[Browser Error] ${msg.text()}`);
        else console.log(`[Browser Log] ${msg.text()}`);
    });
    page.on('pageerror', err => console.log(`[Browser Uncaught Exception] ${err.message}`));

    await page.goto('/');

    // 2. Wait for UI load (Give it time to crash or render)
    await page.waitForTimeout(2000);

    // 3. Count Buttons
    const buttons = page.locator('#generator-list button');
    const count = await buttons.count();

    console.log(`Detected buttons: ${count}`);

    // 4. Assertion
    expect(count).toBeGreaterThanOrEqual(10);
});
