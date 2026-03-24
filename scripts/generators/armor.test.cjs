const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "armor_body_body_box_000",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_000.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_000_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_000.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_001",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_001.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_001_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_001.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_002",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_002.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_002_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_002.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_003",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_003.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_003_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_003.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_004",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_004.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_004_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_004.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_005",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_005.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_005_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_005.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_006",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_006.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_006_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_006.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_007",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_007.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_007_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_007.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_008",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_008.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_008_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_008.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_009",
    "params": {
      "style": "body",
      "showBase": true
    },
    "mask": "body_box_009.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_body_body_box_009_no_base",
    "params": {
      "style": "body",
      "showBase": false
    },
    "mask": "body_box_009.json",
    "keywords": [
      "body"
    ]
  },
  {
    "name": "armor_head_common/basic_helmet",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "common/basic_helmet.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_common/basic_helmet_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "common/basic_helmet.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_000",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_000.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_000_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_000.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_001",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_001.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_001_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_001.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_002",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_002.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_002_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_002.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_003",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_003.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_003_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_003.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_004",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_004.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_004_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_004.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_005",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_005.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_005_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_005.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_006",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_006.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_006_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_006.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_007",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_007.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_007_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_007.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_008",
    "params": {
      "style": "head",
      "showBase": true
    },
    "mask": "helmet_conical_008.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_head_helmet_conical_008_no_base",
    "params": {
      "style": "head",
      "showBase": false
    },
    "mask": "helmet_conical_008.json",
    "keywords": [
      "head"
    ]
  },
  {
    "name": "armor_chest_chest_01",
    "params": {
      "style": "chest",
      "showBase": true
    },
    "mask": "chest_01.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_chest_01_no_base",
    "params": {
      "style": "chest",
      "showBase": false
    },
    "mask": "chest_01.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_chest_02",
    "params": {
      "style": "chest",
      "showBase": true
    },
    "mask": "chest_02.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_chest_02_no_base",
    "params": {
      "style": "chest",
      "showBase": false
    },
    "mask": "chest_02.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_chest_03",
    "params": {
      "style": "chest",
      "showBase": true
    },
    "mask": "chest_03.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_chest_03_no_base",
    "params": {
      "style": "chest",
      "showBase": false
    },
    "mask": "chest_03.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_common/leather_vest",
    "params": {
      "style": "chest",
      "showBase": true
    },
    "mask": "common/leather_vest.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_common/leather_vest_no_base",
    "params": {
      "style": "chest",
      "showBase": false
    },
    "mask": "common/leather_vest.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_joseon/dujeonggap",
    "params": {
      "style": "chest",
      "showBase": true
    },
    "mask": "joseon/dujeonggap.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_chest_joseon/dujeonggap_no_base",
    "params": {
      "style": "chest",
      "showBase": false
    },
    "mask": "joseon/dujeonggap.json",
    "keywords": [
      "chest"
    ]
  },
  {
    "name": "armor_shield_joseon/paengbae",
    "params": {
      "style": "shield",
      "showBase": true
    },
    "mask": "joseon/paengbae.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_shield_joseon/paengbae_no_base",
    "params": {
      "style": "shield",
      "showBase": false
    },
    "mask": "joseon/paengbae.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_shield_shield_01",
    "params": {
      "style": "shield",
      "showBase": true
    },
    "mask": "shield_01.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_shield_shield_01_no_base",
    "params": {
      "style": "shield",
      "showBase": false
    },
    "mask": "shield_01.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_shield_shield_02",
    "params": {
      "style": "shield",
      "showBase": true
    },
    "mask": "shield_02.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_shield_shield_02_no_base",
    "params": {
      "style": "shield",
      "showBase": false
    },
    "mask": "shield_02.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_shield_shield_03",
    "params": {
      "style": "shield",
      "showBase": true
    },
    "mask": "shield_03.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_shield_shield_03_no_base",
    "params": {
      "style": "shield",
      "showBase": false
    },
    "mask": "shield_03.json",
    "keywords": [
      "shield"
    ]
  },
  {
    "name": "armor_helmet_helmet_01",
    "params": {
      "style": "helmet",
      "showBase": true
    },
    "mask": "helmet_01.json",
    "keywords": [
      "helmet"
    ]
  },
  {
    "name": "armor_helmet_helmet_01_no_base",
    "params": {
      "style": "helmet",
      "showBase": false
    },
    "mask": "helmet_01.json",
    "keywords": [
      "helmet"
    ]
  },
  {
    "name": "armor_helmet_helmet_02",
    "params": {
      "style": "helmet",
      "showBase": true
    },
    "mask": "helmet_02.json",
    "keywords": [
      "helmet"
    ]
  },
  {
    "name": "armor_helmet_helmet_02_no_base",
    "params": {
      "style": "helmet",
      "showBase": false
    },
    "mask": "helmet_02.json",
    "keywords": [
      "helmet"
    ]
  },
  {
    "name": "armor_helmet_helmet_03",
    "params": {
      "style": "helmet",
      "showBase": true
    },
    "mask": "helmet_03.json",
    "keywords": [
      "helmet"
    ]
  },
  {
    "name": "armor_helmet_helmet_03_no_base",
    "params": {
      "style": "helmet",
      "showBase": false
    },
    "mask": "helmet_03.json",
    "keywords": [
      "helmet"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_000",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_000.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_000_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_000.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_001",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_001.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_001_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_001.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_002",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_002.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_002_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_002.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_003",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_003.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_003_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_003.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_004",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_004.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_004_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_004.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_005",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_005.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_005_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_005.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_006",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_006.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_006_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_006.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_007",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_007.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_007_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_007.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_008",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_008.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_008_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_008.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_009",
    "params": {
      "style": "kabuto",
      "showBase": true
    },
    "mask": "kabuto_009.json",
    "keywords": [
      "kabuto"
    ]
  },
  {
    "name": "armor_kabuto_kabuto_009_no_base",
    "params": {
      "style": "kabuto",
      "showBase": false
    },
    "mask": "kabuto_009.json",
    "keywords": [
      "kabuto"
    ]
  }
];

test.describe('Armor', () => {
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
      }, tc.params, 'Armor');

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
