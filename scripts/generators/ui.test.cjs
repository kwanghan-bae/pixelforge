const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "ui_bar_exp_bar",
    "params": {
      "itemIdx": 81,
      "style": 5
    },
    "mask": "exp_bar.json",
    "keywords": [
      "bar"
    ]
  },
  {
    "name": "ui_bar_hp_bar_player",
    "params": {
      "itemIdx": 29,
      "style": 0
    },
    "mask": "hp_bar_player.json",
    "keywords": [
      "bar"
    ]
  },
  {
    "name": "ui_bar_incense_timer",
    "params": {
      "itemIdx": 20,
      "style": 5
    },
    "mask": "incense_timer.json",
    "keywords": [
      "bar"
    ]
  },
  {
    "name": "ui_bar_mp_bar",
    "params": {
      "itemIdx": 70,
      "style": 3
    },
    "mask": "mp_bar.json",
    "keywords": [
      "bar"
    ]
  },
  {
    "name": "ui_bar_rebirth_gauge",
    "params": {
      "itemIdx": 13,
      "style": 1
    },
    "mask": "rebirth_gauge.json",
    "keywords": [
      "bar"
    ]
  },
  {
    "name": "ui_frame_default_01",
    "params": {
      "itemIdx": 62,
      "style": 5
    },
    "mask": "default_01.json",
    "keywords": [
      "frame"
    ]
  },
  {
    "name": "ui_frame_frame_bamboo_000",
    "params": {
      "itemIdx": 53,
      "style": 1
    },
    "mask": "frame_bamboo_000.json",
    "keywords": [
      "frame"
    ]
  },
  {
    "name": "ui_frame_frame_bamboo_001",
    "params": {
      "itemIdx": 81,
      "style": 0
    },
    "mask": "frame_bamboo_001.json",
    "keywords": [
      "frame"
    ]
  },
  {
    "name": "ui_frame_frame_bamboo_002",
    "params": {
      "itemIdx": 61,
      "style": 2
    },
    "mask": "frame_bamboo_002.json",
    "keywords": [
      "frame"
    ]
  },
  {
    "name": "ui_frame_frame_bamboo_003",
    "params": {
      "itemIdx": 77,
      "style": 0
    },
    "mask": "frame_bamboo_003.json",
    "keywords": [
      "frame"
    ]
  },
  {
    "name": "ui_seal_default_01",
    "params": {
      "itemIdx": 89,
      "style": 2
    },
    "mask": "default_01.json",
    "keywords": [
      "seal"
    ]
  },
  {
    "name": "ui_seal_royal_seal",
    "params": {
      "itemIdx": 22,
      "style": 0
    },
    "mask": "royal_seal.json",
    "keywords": [
      "seal"
    ]
  },
  {
    "name": "ui_widget_button_primary",
    "params": {
      "itemIdx": 94,
      "style": 5
    },
    "mask": "button_primary.json",
    "keywords": [
      "widget"
    ]
  },
  {
    "name": "ui_widget_default_01",
    "params": {
      "itemIdx": 67,
      "style": 3
    },
    "mask": "default_01.json",
    "keywords": [
      "widget"
    ]
  },
  {
    "name": "ui_widget_slot_item",
    "params": {
      "itemIdx": 71,
      "style": 1
    },
    "mask": "slot_item.json",
    "keywords": [
      "widget"
    ]
  }
];

test.describe('UI', () => {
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
      }, tc.params, 'UI');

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
