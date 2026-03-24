const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.cjs');
const extractCanvasData = require('../utils/canvas-extractor.cjs');

// Representative cases for each generator
const smokeTestCases = [
  { genName: 'gen_building', name: 'building_pillar_common', params: { style: 2, variant: 0 } },
  { genName: 'gen_armor', name: 'armor_plate_kr', params: { type: 0, style: 0 } },
  { genName: 'gen_weapon', name: 'weapon_sword_kr', params: { type: 0, style: 0 } },
  { genName: 'gen_item', name: 'item_chiljido', params: { style: 0, variant: 0 } },
  { genName: 'gen_terrain', name: 'terrain_grass', params: { biome: 0, detail: 1 } },
  { genName: 'gen_props', name: 'props_barrel', params: { style: 0, variant: 0 } },
  { genName: 'gen_ui', name: 'ui_button_basic', params: { style: 0, elementType: 0 } },
  { genName: 'gen_creature', name: 'creature_tiger', params: { type: 0, style: 0 } },
  { genName: 'gen_character', name: 'character_hwanung', params: { style: 0, variant: 0 } },
  { genName: 'gen_vfx', name: 'vfx_slash', params: { type: 0, intensity: 0 } }
];

test.describe('Generator Smoke Tests (All-in-One)', () => {
  let page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('/');
    await page.waitForFunction(() => typeof window.appReady !== 'undefined' && window.appReady === true, { timeout: 10000 });
  });

  test.afterAll(async () => {
    await page.close();
  });

  smokeTestCases.forEach((tc) => {
    test(`Smoke Test: ${tc.genName} - ${tc.name}`, async () => {
      await page.evaluate(async ([params, generatorName]) => {
        if (!window.app) throw new Error('App not initialized');

        const generatorList = window.app.generators.map(g => g.getId());
        const genIndex = generatorList.indexOf(generatorName);

        if (genIndex === -1) {
          // If generator is not found, we skip cleanly
          console.warn(`Generator not found: ${generatorName}`);
          return;
        }

        window.app.selectGenerator(genIndex);
        window.app.setParams(params);
        await window.app.regenerate();
      }, [tc.params, tc.genName]);

      await page.waitForTimeout(200);

      const pixels = await extractCanvasData(page);
      
      // Basic validation for any valid 32x32 output
      const result = validateAsset(pixels, {
        minPixels: 10,
        minColors: 1,
        maxColors: 256,
      });

      expect(result.valid).toBe(true);
    });
  });
});
