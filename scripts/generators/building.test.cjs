const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "building_base_common/stone_bays_1",
    "params": {
      "style": "base",
      "bays": 1
    },
    "mask": "common/stone.json",
    "keywords": [
      "base",
      "bays1"
    ]
  },
  {
    "name": "building_base_common/stone_bays_2",
    "params": {
      "style": "base",
      "bays": 2
    },
    "mask": "common/stone.json",
    "keywords": [
      "base",
      "bays2"
    ]
  },
  {
    "name": "building_base_common/stone_bays_3",
    "params": {
      "style": "base",
      "bays": 3
    },
    "mask": "common/stone.json",
    "keywords": [
      "base",
      "bays3"
    ]
  },
  {
    "name": "building_pillar_common/wood_bays_1",
    "params": {
      "style": "pillar",
      "bays": 1
    },
    "mask": "common/wood.json",
    "keywords": [
      "pillar",
      "bays1"
    ]
  },
  {
    "name": "building_pillar_common/wood_bays_2",
    "params": {
      "style": "pillar",
      "bays": 2
    },
    "mask": "common/wood.json",
    "keywords": [
      "pillar",
      "bays2"
    ]
  },
  {
    "name": "building_pillar_common/wood_bays_3",
    "params": {
      "style": "pillar",
      "bays": 3
    },
    "mask": "common/wood.json",
    "keywords": [
      "pillar",
      "bays3"
    ]
  },
  {
    "name": "building_wall_common/paper_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "common/paper.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_common/paper_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "common/paper.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_common/paper_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "common/paper.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_000_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_000.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_000_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_000.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_000_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_000.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_001_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_001.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_001_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_001.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_001_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_001.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_002_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_002.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_002_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_002.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_002_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_002.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_003_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_003.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_003_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_003.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_003_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_003.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_004_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_004.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_004_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_004.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_004_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_004.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_005_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_005.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_005_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_005.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_005_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_005.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_006_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_006.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_006_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_006.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_006_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_006.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_007_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_007.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_007_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_007.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_007_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_007.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_wall_wall_brick_008_bays_1",
    "params": {
      "style": "wall",
      "bays": 1
    },
    "mask": "wall_brick_008.json",
    "keywords": [
      "wall",
      "bays1"
    ]
  },
  {
    "name": "building_wall_wall_brick_008_bays_2",
    "params": {
      "style": "wall",
      "bays": 2
    },
    "mask": "wall_brick_008.json",
    "keywords": [
      "wall",
      "bays2"
    ]
  },
  {
    "name": "building_wall_wall_brick_008_bays_3",
    "params": {
      "style": "wall",
      "bays": 3
    },
    "mask": "wall_brick_008.json",
    "keywords": [
      "wall",
      "bays3"
    ]
  },
  {
    "name": "building_roof_palace/tile_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "palace/tile.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_palace/tile_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "palace/tile.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_palace/tile_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "palace/tile.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_000_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_000.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_000_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_000.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_000_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_000.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_001_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_001.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_001_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_001.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_001_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_001.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_002_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_002.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_002_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_002.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_002_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_002.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_003_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_003.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_003_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_003.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_003_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_003.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_004_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_004.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_004_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_004.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_004_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_004.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_005_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_005.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_005_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_005.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_005_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_005.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_006_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_006.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_006_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_006.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_006_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_006.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_007_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_007.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_007_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_007.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_007_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_007.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  },
  {
    "name": "building_roof_roof_concave_008_bays_1",
    "params": {
      "style": "roof",
      "bays": 1
    },
    "mask": "roof_concave_008.json",
    "keywords": [
      "roof",
      "bays1"
    ]
  },
  {
    "name": "building_roof_roof_concave_008_bays_2",
    "params": {
      "style": "roof",
      "bays": 2
    },
    "mask": "roof_concave_008.json",
    "keywords": [
      "roof",
      "bays2"
    ]
  },
  {
    "name": "building_roof_roof_concave_008_bays_3",
    "params": {
      "style": "roof",
      "bays": 3
    },
    "mask": "roof_concave_008.json",
    "keywords": [
      "roof",
      "bays3"
    ]
  }
];

test.describe('Building', () => {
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
      }, tc.params, 'Building');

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
