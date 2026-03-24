const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "weapon_sword_kr",
    "params": {
      "type": 0,
      "style": 0
    },
    "mask": "sword_kr_03.json",
    "keywords": [
      "sword",
      "kr"
    ]
  },
  {
    "name": "weapon_sword_cn",
    "params": {
      "type": 0,
      "style": 1
    },
    "mask": "sword_cn_01.json",
    "keywords": [
      "sword",
      "cn"
    ]
  },
  {
    "name": "weapon_sword_jp",
    "params": {
      "type": 0,
      "style": 2
    },
    "mask": "sword_jp_03.json",
    "keywords": [
      "sword",
      "jp"
    ]
  },
  {
    "name": "weapon_spear_kr",
    "params": {
      "type": 1,
      "style": 0
    },
    "mask": "spear_kr_03.json",
    "keywords": [
      "spear",
      "kr"
    ]
  },
  {
    "name": "weapon_spear_cn",
    "params": {
      "type": 1,
      "style": 1
    },
    "mask": "spear_cn_01.json",
    "keywords": [
      "spear",
      "cn"
    ]
  },
  {
    "name": "weapon_spear_jp",
    "params": {
      "type": 1,
      "style": 2
    },
    "mask": "spear_jp_01.json",
    "keywords": [
      "spear",
      "jp"
    ]
  },
  {
    "name": "weapon_bow_kr",
    "params": {
      "type": 2,
      "style": 0
    },
    "mask": "bow_kr_02.json",
    "keywords": [
      "bow",
      "kr"
    ]
  },
  {
    "name": "weapon_bow_cn",
    "params": {
      "type": 2,
      "style": 1
    },
    "mask": "bow_cn_02.json",
    "keywords": [
      "bow",
      "cn"
    ]
  },
  {
    "name": "weapon_bow_jp",
    "params": {
      "type": 2,
      "style": 2
    },
    "mask": "bow_jp_01.json",
    "keywords": [
      "bow",
      "jp"
    ]
  }
];

test.describe('Weapon', () => {
  testCases.forEach((tc, index) => {
    test(testCases[index].name, async ({ page }) => {
      await page.goto('/');

      await page.evaluate((params, generatorName) => {
        if (!window.app) {
          throw new Error('App not initialized');
        }

        const generatorList = window.app.generators.map(g => g.getName());
        const genIndex = generatorList.indexOf(generatorName);

        if (genIndex === -1) {
          console.error('Generator not found:', generatorName);
          return;
        }

        window.app.selectGenerator(genIndex);
        window.app.setParams(params);
        window.app.regenerate();
      }, tc.params, 'Weapon');

      await page.waitForTimeout(100);

      const pixels = await extractCanvasData(page);

      const result = validateAsset(pixels, {
        minPixels: 10,
        minColors: 1,
        maxColors: 256,
      });

      if (!result.valid) {
        console.error('Asset validation failed for ' + tc.name + ':', result.errors);
      }

      if (!result.valid) {
        console.error('Asset validation failed for ' + tc.name + ':', result.errors);
      }

      expect(result.valid).toBe(true);
    });
  });
});
