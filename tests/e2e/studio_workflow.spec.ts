import { test, expect } from '@playwright/test';

test('스튜디오 워크플로우: 기본 UI 렌더 + 배치 그리드/다운로드 버튼 존재', async ({ page }) => {
    await page.goto('/?mode=ulw');

    await expect(page.locator('#generator-list')).toBeVisible();
    await expect(page.locator('#unipixel-canvas')).toBeVisible();
    await expect(page.locator('#controls-container')).toBeVisible();

    await expect(page.locator('#grid-container')).toBeAttached();
    await expect(page.locator('#download-all-btn')).toBeVisible();

    await expect(page.locator('#grid-container .grid-item')).toHaveCount(20);

    const downloadAllBtn = page.locator('#download-all-btn');
    await downloadAllBtn.click();
    await expect(page.locator('#download-all-btn')).toBeVisible();
});

