
import { test, expect } from '@playwright/test';

test('Registry UI: Smart Menu & Category Navigation', async ({ page }) => {
    await page.goto('http://localhost:5173');

    // 1. Check for Category Headers (Dynamic Generation)
    // Text "NATURE" and "WEAPON" should be visible in the generator list
    await expect(page.locator('#generator-list')).toContainText('NATURE');
    await expect(page.locator('#generator-list')).toContainText('WEAPON');
    await expect(page.locator('#generator-list')).toContainText('ITEM');
    await expect(page.locator('#generator-list')).toContainText('BUILDING');
    await expect(page.locator('#generator-list')).toContainText('CHARACTER');
    await expect(page.locator('#generator-list')).toContainText('CREATURE');
    await expect(page.locator('#generator-list')).toContainText('VFX');
    await expect(page.locator('#generator-list')).toContainText('INTERFACE');
    await expect(page.locator('#generator-list')).toContainText('TERRAIN');

    // 2. Check for Generator Buttons
    const treeBtn = page.locator('[data-gen-id="gen_nature"]');
    const swordBtn = page.locator('[data-gen-id="gen_weapon_sword"]');

    // Let's check Sword primarily as it's the new one.
    await expect(swordBtn).toBeVisible();

    // 3. Switch Generator
    await swordBtn.click();

    // 4. Verify Active State
    await expect(swordBtn).toHaveClass(/active/);

    // 5. Verify Internal State (Optional)
    const currentGenName = await page.evaluate(() => window.app.currentGen.getName());
    expect(currentGenName).toBe('Basic Sword');
});
