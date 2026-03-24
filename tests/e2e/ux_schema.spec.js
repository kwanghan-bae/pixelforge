import { test, expect } from '@playwright/test';

test('Right panel should render Select boxes with labels', async ({ page }) => {
    // Console logging for debugging
    page.on('console', msg => {
        if (msg.type() === 'error') console.log(`[Browser Error] ${msg.text()}`);
        else console.log(`[Browser Log] ${msg.text()}`);
    });
    page.on('pageerror', err => console.log(`[Browser Uncaught Exception] ${err.message}`));

    await page.goto('/');
    await page.waitForTimeout(1000); // Wait for app init

    // 1. Nature Generator 선택 (Nature is likely default, but click to ensure)
    // Need to find the button for 'gen_nature' (Nature)
    // Assuming it's the first one or we can search by text '자연물' or 'Nature'
    // But strictly, let's just click the first generator button.
    const firstButton = page.locator('#generator-list button').first();
    await firstButton.click();
    await page.waitForTimeout(500);

    // 2. 'Tree Type' 라벨이 존재하는지 확인 (Rich Schema applied)
    // Currently likely showing 'nature_type' or similar
    await expect(page.locator('div.param-label', { hasText: 'Tree Type' })).toBeVisible({ timeout: 5000 });

    // 3. Select Box(드롭다운)가 렌더링되었는지 확인
    const select = page.locator('#controls-container select').first();
    await expect(select).toBeVisible();

    // 4. 옵션 내용 확인 (숫자가 아니라 텍스트여야 함)
    const content = await select.textContent();
    console.log(`Select options: ${content}`);

    // Case insensitive check just in case
    const lowerContent = content.toLowerCase();
    expect(lowerContent).toContain('oak');   // 참나무
    expect(lowerContent).toContain('pine');  // 소나무
});
