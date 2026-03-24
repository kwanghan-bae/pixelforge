import { test, expect } from '@playwright/test';

test('Right panel should show parameters for selected generator', async ({ page }) => {
    // Console logging for debugging
    page.on('console', msg => {
        if (msg.type() === 'error') console.log(`[Browser Error] ${msg.text()}`);
        else console.log(`[Browser Log] ${msg.text()}`);
    });
    page.on('pageerror', err => console.log(`[Browser Uncaught Exception] ${err.message}`));

    await page.goto('/');
    await page.waitForTimeout(1000); // Wait for app init

    // 1. 좌측에서 '자연물(확장)' (Nature) is likely the default or first one.
    // Let's explicitly click the first button just in case, or verify Nature is active.
    const firstButton = page.locator('#generator-list button').first();
    await firstButton.click();
    await page.waitForTimeout(500);

    // 2. 우측 패널에 파라미터 컨트롤이 생성되었는지 확인
    // user ID: controls-container
    const controls = page.locator('#controls-container input, #controls-container select');
    const count = await controls.count();

    console.log(`Detected parameter controls: ${count}`);

    // 최소 1개 이상의 컨트롤(슬라이더, 셀렉트 등)이 있어야 함
    expect(count).toBeGreaterThan(0);
});
