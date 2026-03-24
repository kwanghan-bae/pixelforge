const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "props_",
    "params": {
      "itemIdx": 234
    },
    "mask": ".json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props__",
    "params": {
      "itemIdx": 36
    },
    "mask": "_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_acupuncture_case",
    "params": {
      "itemIdx": 42
    },
    "mask": "acupuncture_case.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_arm_guard",
    "params": {
      "itemIdx": 54
    },
    "mask": "arm_guard.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armillary",
    "params": {
      "itemIdx": 27
    },
    "mask": "armillary.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armor_1767704862605_45b3eaf9_팽배_가죽_",
    "params": {
      "itemIdx": 451
    },
    "mask": "armor_1767704862605_45b3eaf9_팽배_가죽_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armor_1767704862605_59f1cf60_팽배_",
    "params": {
      "itemIdx": 403
    },
    "mask": "armor_1767704862605_59f1cf60_팽배_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armor_1767704862605_80a41407_가야_철갑_",
    "params": {
      "itemIdx": 283
    },
    "mask": "armor_1767704862605_80a41407_가야_철갑_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armor_1767704862605_e7dcd150_팽배_가죽_",
    "params": {
      "itemIdx": 110
    },
    "mask": "armor_1767704862605_e7dcd150_팽배_가죽_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armor_가야_철갑_",
    "params": {
      "itemIdx": 326
    },
    "mask": "armor_가야_철갑_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armor_팽배_",
    "params": {
      "itemIdx": 122
    },
    "mask": "armor_팽배_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_armor_팽배_가죽_",
    "params": {
      "itemIdx": 319
    },
    "mask": "armor_팽배_가죽_.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_aura_flag",
    "params": {
      "itemIdx": 90
    },
    "mask": "aura_flag.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_baby_arrow",
    "params": {
      "itemIdx": 475
    },
    "mask": "baby_arrow.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_bamboo_clapper",
    "params": {
      "itemIdx": 187
    },
    "mask": "bamboo_clapper.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_bamboo_wife",
    "params": {
      "itemIdx": 124
    },
    "mask": "bamboo_wife.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_belt",
    "params": {
      "itemIdx": 346
    },
    "mask": "belt.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_blowgun",
    "params": {
      "itemIdx": 340
    },
    "mask": "blowgun.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_blowgun_needle",
    "params": {
      "itemIdx": 239
    },
    "mask": "blowgun_needle.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_blue",
    "params": {
      "itemIdx": 494
    },
    "mask": "blue.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_blue_pearl",
    "params": {
      "itemIdx": 298
    },
    "mask": "blue_pearl.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_brass_ruler",
    "params": {
      "itemIdx": 342
    },
    "mask": "brass_ruler.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_brass_spoon",
    "params": {
      "itemIdx": 464
    },
    "mask": "brass_spoon.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_brassware",
    "params": {
      "itemIdx": 50
    },
    "mask": "brassware.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_bright_mirror",
    "params": {
      "itemIdx": 211
    },
    "mask": "bright_mirror.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_bronze_mirror",
    "params": {
      "itemIdx": 169
    },
    "mask": "bronze_mirror.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_buckler",
    "params": {
      "itemIdx": 12
    },
    "mask": "buckler.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_buckwheat_jelly",
    "params": {
      "itemIdx": 156
    },
    "mask": "buckwheat_jelly.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_buddhist_beads",
    "params": {
      "itemIdx": 391
    },
    "mask": "buddhist_beads.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_buff",
    "params": {
      "itemIdx": 46
    },
    "mask": "buff.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_bullet",
    "params": {
      "itemIdx": 120
    },
    "mask": "bullet.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_bulletproof",
    "params": {
      "itemIdx": 487
    },
    "mask": "bulletproof.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_bundle",
    "params": {
      "itemIdx": 263
    },
    "mask": "bundle.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_butcher_knife",
    "params": {
      "itemIdx": 162
    },
    "mask": "butcher_knife.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_catcher's_rope",
    "params": {
      "itemIdx": 415
    },
    "mask": "catcher's_rope.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_catchers_rope",
    "params": {
      "itemIdx": 356
    },
    "mask": "catchers_rope.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_celadon_jar",
    "params": {
      "itemIdx": 212
    },
    "mask": "celadon_jar.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_cheok-u-gi",
    "params": {
      "itemIdx": 73
    },
    "mask": "cheok-u-gi.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_cheollik",
    "params": {
      "itemIdx": 334
    },
    "mask": "cheollik.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_circular",
    "params": {
      "itemIdx": 280
    },
    "mask": "circular.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_clay_figurine",
    "params": {
      "itemIdx": 348
    },
    "mask": "clay_figurine.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_code",
    "params": {
      "itemIdx": 118
    },
    "mask": "code.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_compass",
    "params": {
      "itemIdx": 144
    },
    "mask": "compass.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_crescent_blade",
    "params": {
      "itemIdx": 290
    },
    "mask": "crescent_blade.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_crown",
    "params": {
      "itemIdx": 326
    },
    "mask": "crown.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_crown_ornament",
    "params": {
      "itemIdx": 12
    },
    "mask": "crown_ornament.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_cymbals",
    "params": {
      "itemIdx": 452
    },
    "mask": "cymbals.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_daoist_fan",
    "params": {
      "itemIdx": 29
    },
    "mask": "daoist_fan.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_double",
    "params": {
      "itemIdx": 437
    },
    "mask": "double.json",
    "keywords": [
      "prop"
    ]
  },
  {
    "name": "props_exorcist",
    "params": {
      "itemIdx": 298
    },
    "mask": "exorcist.json",
    "keywords": [
      "prop"
    ]
  }
];

test.describe('Props', () => {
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
      }, tc.params, 'Props');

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
