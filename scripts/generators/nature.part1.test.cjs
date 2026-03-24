const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 0,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 0,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 0,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 0,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 0,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 0,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 0,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 0,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 0,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 0,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 0,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 0,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 0,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 0,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 0,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 0,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 0,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 0,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 0,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 0,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 0,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 0,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 0,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 0,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 1,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 1,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 1,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 1,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 1,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 1,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 1,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 1,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 1,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 1,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 1,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 1,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 1,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 1,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 1,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 1,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 1,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 1,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 1,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 1,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 1,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 1,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 1,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 1,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 2,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 2,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 2,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 2,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 2,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 2,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 2,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 2,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 2,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 2,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 2,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 2,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 2,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 2,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 2,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 2,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 2,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 2,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 2,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 2,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 2,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 2,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 2,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 2,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 3,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 3,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 3,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 3,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 3,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 3,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 3,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 3,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 3,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 3,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 3,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 3,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 3,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 3,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 3,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 3,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 3,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 3,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 3,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 3,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 3,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 3,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 3,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 3,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 4,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 4,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 4,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 4,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 4,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 4,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 4,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 4,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 4,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 4,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 4,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 4,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 4,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 4,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 4,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 4,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 4,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 4,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 4,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 4,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 4,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 4,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 4,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 4,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 5,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 5,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 5,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 5,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 5,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 5,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 5,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 5,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 5,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 5,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 5,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 5,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 5,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 5,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 5,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 5,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 5,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 5,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 5,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 5,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 5,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 5,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 5,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 5,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 6,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 6,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 6,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 6,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 6,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 6,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 6,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 6,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 6,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 6,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 6,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 6,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 6,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 6,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 6,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 6,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 6,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 6,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 6,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 6,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 6,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 6,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 6,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 6,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 7,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 7,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 7,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 7,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 7,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 7,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 7,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 7,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 7,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 7,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 7,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 7,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 7,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 7,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 7,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 7,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 7,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 7,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 7,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 7,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 7,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 7,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 7,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 7,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 8,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 8,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 8,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 8,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 8,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 8,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 8,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 8,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 8,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 8,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 8,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 8,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 8,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 8,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 8,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 8,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 8,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 8,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 8,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 8,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 8,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 8,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 8,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 8,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 9,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 9,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 9,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 9,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 9,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 9,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 9,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 9,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 9,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 9,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 9,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 9,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 9,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 9,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 9,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 9,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 9,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 9,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 9,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 9,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 9,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 9,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 9,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 9,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 10,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 10,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 10,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 10,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 10,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 10,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 10,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 10,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 10,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 10,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 10,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 10,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 10,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 10,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 10,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 10,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 10,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 10,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 10,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 10,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 10,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 10,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 10,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 10,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 11,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 11,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 11,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 11,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 11,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 11,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 11,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 11,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 11,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 11,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 11,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 11,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 11,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 11,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 11,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 11,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 11,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 11,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 11,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 11,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 11,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 11,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 11,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 11,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 12,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 12,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 12,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 12,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 12,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 12,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 12,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 12,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 12,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 12,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 12,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 12,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 12,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 12,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 12,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 12,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 12,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 12,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 12,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 12,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 12,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 12,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 12,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 12,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 13,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 13,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 13,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 13,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 13,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 13,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 13,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 13,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 13,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 13,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 13,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 13,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 13,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 13,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 13,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 13,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 13,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 13,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 13,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 13,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 13,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 13,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 13,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 13,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 14,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 14,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 14,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 14,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 14,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 14,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 14,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 14,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 14,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 14,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 14,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 14,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 14,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 14,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 14,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 14,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 14,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 14,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 14,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 14,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 14,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 14,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 14,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 14,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 15,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 15,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 15,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 15,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 15,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 15,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 15,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 15,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 15,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 15,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 15,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 15,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 15,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 15,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 15,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 15,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 15,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 15,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 15,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 15,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 15,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 15,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 15,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 15,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 16,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 16,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 16,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 16,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 16,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 16,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 16,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 16,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 16,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 16,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 16,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 16,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 16,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 16,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 16,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 16,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 16,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 16,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 16,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 16,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 16,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 16,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 16,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 16,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 17,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 17,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 17,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 17,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 17,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 17,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 17,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 17,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 17,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 17,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 17,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 17,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 17,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 17,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 17,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 17,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 17,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 17,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 17,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 17,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 17,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 17,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 17,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 17,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 18,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 18,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 18,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 18,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 18,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 18,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 18,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 18,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 18,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 18,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 18,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 18,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 18,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 18,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 18,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 18,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 18,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 18,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 18,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 18,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 18,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 18,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 18,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 18,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 19,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 19,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 19,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 19,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 19,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 19,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 19,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 19,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 19,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 19,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 19,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 19,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 19,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 19,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 19,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 19,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 19,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 19,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 19,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 19,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 19,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 19,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 19,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 19,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 20,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 20,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 20,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 20,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 20,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 20,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 20,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 20,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 20,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 20,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 20,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 20,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 20,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 20,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 20,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 20,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 20,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 20,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 20,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 20,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 20,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 20,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 20,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 20,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 21,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 21,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 21,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 21,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 21,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 21,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 21,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 21,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 21,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 21,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 21,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 21,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 21,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 21,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 21,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 21,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 21,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 21,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 21,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 21,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 21,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 21,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 21,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 21,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 22,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 22,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 22,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 22,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 22,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 22,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 22,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 22,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 22,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 22,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 22,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 22,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 22,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 22,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 22,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 22,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 22,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 22,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 22,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 22,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 22,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 22,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 22,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 22,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 23,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 23,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 23,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 23,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 23,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 23,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 23,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 23,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 23,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 23,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 23,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 23,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 23,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 23,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 23,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 23,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 23,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 23,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 23,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 23,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 23,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 23,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 23,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 23,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 24,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 24,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 24,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 24,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 24,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 24,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 24,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 24,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 24,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 24,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 24,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 24,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 24,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 24,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 24,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 24,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 24,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 24,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 24,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 24,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 24,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 24,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 24,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 24,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 25,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 25,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 25,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 25,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 25,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 25,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 25,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 25,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 25,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 25,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 25,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 25,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 25,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 25,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 25,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 25,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 25,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 25,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 25,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 25,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 25,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 25,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 25,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 25,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 26,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 26,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 26,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 26,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 26,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 26,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 26,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 26,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 26,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 26,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 26,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 26,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 26,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 26,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 26,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 26,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 26,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 26,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 26,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 26,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 26,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 26,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 26,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 26,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 27,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 27,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 27,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 27,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 27,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 27,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 27,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 27,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 27,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 27,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 27,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 27,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 27,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 27,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 27,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 27,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 27,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 27,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 27,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 27,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 27,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 27,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 27,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 27,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 28,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 28,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 28,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 28,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 28,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 28,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 28,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 28,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 28,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 28,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 28,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 28,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 28,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 28,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 28,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 28,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 28,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 28,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 28,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 28,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 28,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 28,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 28,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 28,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 29,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 29,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 29,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 29,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 29,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 29,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 29,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 29,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 29,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 29,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 29,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 29,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 29,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 29,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 29,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 29,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 29,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 29,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 29,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 29,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 29,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 29,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 29,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 29,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 30,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 30,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 30,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 30,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 30,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 30,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 30,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 30,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 30,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 30,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 30,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 30,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 30,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 30,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 30,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 30,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 30,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 30,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 30,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 30,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 30,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 30,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 30,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 30,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 31,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 31,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 31,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 31,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 31,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 31,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 31,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 31,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 31,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 31,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 31,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 31,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 31,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 31,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 31,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 31,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 31,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 31,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 31,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 31,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 31,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 31,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 31,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 31,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 32,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 32,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 32,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 32,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 32,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 32,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 32,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 32,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 32,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 32,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 32,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 32,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 32,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 32,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 32,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 32,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 32,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 32,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 32,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 32,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 32,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 32,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 32,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 32,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_0",
    "params": {
      "natureIdx": 33,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_1",
    "params": {
      "natureIdx": 33,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_2",
    "params": {
      "natureIdx": 33,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_3",
    "params": {
      "natureIdx": 33,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_4",
    "params": {
      "natureIdx": 33,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_0_wind_5",
    "params": {
      "natureIdx": 33,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_0"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_0",
    "params": {
      "natureIdx": 33,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_1",
    "params": {
      "natureIdx": 33,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_2",
    "params": {
      "natureIdx": 33,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_3",
    "params": {
      "natureIdx": 33,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_4",
    "params": {
      "natureIdx": 33,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_1_wind_5",
    "params": {
      "natureIdx": 33,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_1"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_0",
    "params": {
      "natureIdx": 33,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_1",
    "params": {
      "natureIdx": 33,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_2",
    "params": {
      "natureIdx": 33,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_3",
    "params": {
      "natureIdx": 33,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_4",
    "params": {
      "natureIdx": 33,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_2_wind_5",
    "params": {
      "natureIdx": 33,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_2"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_0",
    "params": {
      "natureIdx": 33,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_1",
    "params": {
      "natureIdx": 33,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_2",
    "params": {
      "natureIdx": 33,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_3",
    "params": {
      "natureIdx": 33,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_4",
    "params": {
      "natureIdx": 33,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_PINE_season_3_wind_5",
    "params": {
      "natureIdx": 33,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "pine",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 34,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 34,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 34,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 34,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 34,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 34,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 34,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 34,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 34,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 34,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 34,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 34,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 34,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 34,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 34,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 34,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 34,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 34,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 34,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 34,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 34,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 34,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 34,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 34,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 35,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 35,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 35,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 35,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 35,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 35,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 35,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 35,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 35,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 35,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 35,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 35,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 35,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 35,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 35,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 35,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 35,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 35,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 35,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 35,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 35,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 35,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 35,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 35,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 36,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 36,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 36,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 36,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 36,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 36,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 36,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 36,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 36,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 36,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 36,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 36,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 36,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 36,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 36,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 36,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 36,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 36,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 36,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 36,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 36,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 36,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 36,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 36,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 37,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 37,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 37,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 37,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 37,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 37,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 37,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 37,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 37,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 37,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 37,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 37,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 37,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 37,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 37,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 37,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 37,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 37,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 37,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 37,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 37,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 37,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 37,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 37,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 38,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 38,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 38,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 38,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 38,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 38,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 38,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 38,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 38,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 38,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 38,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 38,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 38,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 38,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 38,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 38,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 38,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 38,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 38,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 38,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 38,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 38,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 38,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 38,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 39,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 39,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 39,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 39,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 39,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 39,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 39,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 39,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 39,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 39,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 39,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 39,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 39,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 39,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 39,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 39,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 39,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 39,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 39,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 39,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 39,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 39,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 39,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 39,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 40,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 40,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 40,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 40,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 40,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 40,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 40,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 40,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 40,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 40,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 40,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 40,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 40,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 40,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 40,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 40,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 40,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 40,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 40,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 40,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 40,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 40,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 40,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 40,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 41,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 41,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 41,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 41,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 41,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 41,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 41,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 41,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 41,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 41,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 41,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 41,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 41,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 41,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 41,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 41,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 41,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 41,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 41,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 41,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 41,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 41,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 41,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 41,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 42,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 42,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 42,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 42,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 42,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 42,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 42,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 42,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 42,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 42,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 42,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 42,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 42,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 42,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 42,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 42,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 42,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 42,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 42,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 42,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 42,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 42,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 42,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 42,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 43,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 43,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 43,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 43,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 43,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 43,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 43,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 43,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 43,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 43,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 43,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 43,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 43,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 43,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 43,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 43,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 43,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 43,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 43,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 43,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 43,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 43,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 43,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 43,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 44,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 44,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 44,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 44,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 44,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 44,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 44,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 44,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 44,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 44,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 44,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 44,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 44,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 44,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 44,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 44,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 44,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 44,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 44,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 44,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 44,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 44,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 44,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 44,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 45,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 45,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 45,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 45,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 45,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 45,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 45,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 45,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 45,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 45,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 45,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 45,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 45,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 45,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 45,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 45,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 45,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 45,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 45,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 45,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 45,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 45,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 45,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 45,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 46,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 46,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 46,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 46,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 46,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 46,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 46,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 46,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 46,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 46,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 46,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 46,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 46,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 46,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 46,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 46,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 46,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 46,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 46,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 46,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 46,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 46,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 46,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 46,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 47,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 47,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 47,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 47,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 47,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 47,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 47,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 47,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 47,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 47,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 47,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 47,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 47,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 47,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 47,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 47,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 47,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 47,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 47,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 47,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 47,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 47,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 47,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 47,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 48,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 48,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 48,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 48,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 48,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 48,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 48,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 48,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 48,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 48,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 48,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 48,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 48,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 48,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 48,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 48,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 48,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 48,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 48,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 48,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 48,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 48,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 48,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 48,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 49,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 49,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 49,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 49,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 49,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 49,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 49,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 49,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 49,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 49,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 49,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 49,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 49,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 49,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 49,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 49,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 49,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 49,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 49,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 49,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 49,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 49,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 49,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 49,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 50,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 50,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 50,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 50,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 50,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 50,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 50,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 50,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 50,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 50,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 50,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 50,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 50,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 50,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 50,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 50,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 50,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 50,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 50,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 50,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 50,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 50,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 50,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 50,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 51,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 51,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 51,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 51,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 51,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 51,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 51,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 51,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 51,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 51,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 51,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 51,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 51,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 51,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 51,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 51,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 51,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 51,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 51,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 51,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 51,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 51,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 51,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 51,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 52,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 52,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 52,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 52,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 52,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 52,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 52,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 52,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 52,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 52,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 52,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 52,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 52,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 52,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 52,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 52,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 52,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 52,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 52,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 52,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 52,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 52,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 52,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 52,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 53,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 53,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 53,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 53,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 53,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 53,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 53,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 53,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 53,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 53,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 53,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 53,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 53,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 53,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 53,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 53,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 53,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 53,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 53,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 53,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 53,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 53,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 53,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 53,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 54,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 54,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 54,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 54,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 54,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 54,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 54,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 54,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 54,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 54,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 54,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 54,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 54,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 54,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 54,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 54,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 54,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 54,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 54,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 54,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 54,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 54,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 54,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 54,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 55,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 55,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 55,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 55,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 55,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 55,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 55,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 55,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 55,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 55,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 55,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 55,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 55,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 55,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 55,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 55,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 55,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 55,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 55,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 55,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 55,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 55,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 55,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 55,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 56,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 56,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 56,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 56,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 56,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 56,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 56,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 56,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 56,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 56,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 56,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 56,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 56,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 56,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 56,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 56,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 56,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 56,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 56,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 56,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 56,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 56,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 56,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 56,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 57,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 57,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 57,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 57,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 57,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 57,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 57,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 57,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 57,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 57,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 57,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 57,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 57,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 57,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 57,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 57,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 57,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 57,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 57,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 57,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 57,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 57,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 57,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 57,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 58,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 58,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 58,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 58,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 58,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 58,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 58,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 58,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 58,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 58,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 58,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 58,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 58,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 58,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 58,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 58,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 58,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 58,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 58,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 58,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 58,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 58,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 58,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 58,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 59,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 59,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 59,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 59,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 59,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 59,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 59,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 59,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 59,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 59,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 59,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 59,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 59,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 59,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 59,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 59,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 59,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 59,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 59,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 59,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 59,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 59,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 59,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 59,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 60,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 60,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 60,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 60,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 60,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 60,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 60,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 60,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 60,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 60,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 60,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 60,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 60,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 60,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 60,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 60,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 60,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 60,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 60,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 60,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 60,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 60,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 60,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 60,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 61,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 61,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 61,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 61,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 61,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 61,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 61,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 61,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 61,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 61,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 61,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 61,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 61,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 61,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 61,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 61,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 61,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 61,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 61,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 61,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 61,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 61,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 61,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 61,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 62,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 62,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 62,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 62,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 62,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 62,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 62,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 62,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 62,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 62,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 62,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 62,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 62,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 62,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 62,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 62,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 62,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 62,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 62,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 62,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 62,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 62,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 62,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 62,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 63,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 63,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 63,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 63,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 63,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 63,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 63,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 63,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 63,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 63,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 63,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 63,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 63,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 63,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 63,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 63,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 63,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 63,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 63,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 63,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 63,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 63,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 63,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 63,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 64,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 64,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 64,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 64,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 64,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 64,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 64,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 64,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 64,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 64,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 64,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 64,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 64,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 64,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 64,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 64,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 64,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 64,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 64,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 64,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 64,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 64,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 64,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 64,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 65,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 65,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 65,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 65,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 65,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 65,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 65,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 65,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 65,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 65,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 65,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 65,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 65,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 65,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 65,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 65,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 65,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 65,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 65,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 65,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 65,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 65,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 65,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 65,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 66,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 66,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 66,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 66,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 66,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 66,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 66,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 66,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 66,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 66,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 66,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 66,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 66,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 66,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 66,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 66,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 66,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 66,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 66,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 66,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 66,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 66,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 66,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 66,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_0",
    "params": {
      "natureIdx": 67,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_1",
    "params": {
      "natureIdx": 67,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_2",
    "params": {
      "natureIdx": 67,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_3",
    "params": {
      "natureIdx": 67,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_4",
    "params": {
      "natureIdx": 67,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_0_wind_5",
    "params": {
      "natureIdx": 67,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_0"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_0",
    "params": {
      "natureIdx": 67,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_1",
    "params": {
      "natureIdx": 67,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_2",
    "params": {
      "natureIdx": 67,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_3",
    "params": {
      "natureIdx": 67,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_4",
    "params": {
      "natureIdx": 67,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_1_wind_5",
    "params": {
      "natureIdx": 67,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_1"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_0",
    "params": {
      "natureIdx": 67,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_1",
    "params": {
      "natureIdx": 67,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_2",
    "params": {
      "natureIdx": 67,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_3",
    "params": {
      "natureIdx": 67,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_4",
    "params": {
      "natureIdx": 67,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_2_wind_5",
    "params": {
      "natureIdx": 67,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_2"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_0",
    "params": {
      "natureIdx": 67,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_1",
    "params": {
      "natureIdx": 67,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_2",
    "params": {
      "natureIdx": 67,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_3",
    "params": {
      "natureIdx": 67,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_4",
    "params": {
      "natureIdx": 67,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_BAMBOO_season_3_wind_5",
    "params": {
      "natureIdx": 67,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "bamboo",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 68,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 68,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 68,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 68,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 68,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 68,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 68,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 68,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 68,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 68,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 68,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 68,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 68,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 68,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 68,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 68,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 68,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 68,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 68,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 68,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 68,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 68,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 68,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 68,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 69,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 69,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 69,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 69,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 69,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 69,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 69,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 69,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 69,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 69,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 69,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 69,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 69,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 69,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 69,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 69,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 69,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 69,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 69,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 69,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 69,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 69,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 69,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 69,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 70,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 70,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 70,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 70,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 70,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 70,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 70,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 70,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 70,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 70,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 70,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 70,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 70,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 70,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 70,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 70,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 70,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 70,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 70,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 70,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 70,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 70,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 70,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 70,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 71,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 71,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 71,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 71,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 71,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 71,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 71,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 71,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 71,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 71,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 71,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 71,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 71,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 71,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 71,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 71,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 71,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 71,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 71,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 71,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 71,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 71,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 71,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 71,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 72,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 72,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 72,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 72,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 72,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 72,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 72,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 72,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 72,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 72,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 72,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 72,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 72,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 72,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 72,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 72,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 72,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 72,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 72,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 72,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 72,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 72,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 72,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 72,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 73,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 73,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 73,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 73,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 73,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 73,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 73,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 73,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 73,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 73,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 73,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 73,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 73,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 73,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 73,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 73,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 73,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 73,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 73,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 73,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 73,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 73,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 73,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 73,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 74,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 74,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 74,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 74,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 74,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 74,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 74,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 74,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 74,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 74,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 74,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 74,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 74,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 74,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 74,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 74,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 74,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 74,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 74,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 74,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 74,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 74,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 74,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 74,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 75,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 75,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 75,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 75,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 75,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 75,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 75,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 75,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 75,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 75,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 75,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 75,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 75,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 75,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 75,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 75,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 75,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 75,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 75,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 75,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 75,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 75,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 75,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 75,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 76,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 76,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 76,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 76,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 76,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 76,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 76,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 76,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 76,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 76,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 76,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 76,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 76,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 76,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 76,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 76,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 76,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 76,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 76,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 76,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 76,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 76,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 76,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 76,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 77,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 77,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 77,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 77,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 77,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 77,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 77,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 77,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 77,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 77,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 77,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 77,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 77,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 77,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 77,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 77,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 77,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 77,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 77,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 77,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 77,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 77,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 77,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 77,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 78,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 78,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 78,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 78,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 78,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 78,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 78,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 78,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 78,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 78,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 78,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 78,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 78,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 78,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 78,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 78,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 78,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 78,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 78,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 78,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 78,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 78,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 78,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 78,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 79,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 79,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 79,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 79,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 79,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 79,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 79,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 79,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 79,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 79,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 79,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 79,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 79,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 79,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 79,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 79,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 79,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 79,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 79,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 79,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 79,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 79,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 79,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 79,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 80,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 80,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 80,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 80,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 80,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 80,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 80,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 80,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 80,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 80,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 80,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 80,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 80,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 80,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 80,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 80,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 80,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 80,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 80,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 80,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 80,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 80,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 80,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 80,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 81,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 81,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 81,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 81,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 81,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 81,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 81,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 81,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 81,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 81,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 81,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 81,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 81,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 81,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 81,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 81,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 81,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 81,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 81,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 81,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 81,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 81,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 81,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 81,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 82,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 82,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 82,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 82,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 82,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 82,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 82,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 82,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 82,
      "season": 1,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_3",
    "params": {
      "natureIdx": 82,
      "season": 1,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_4",
    "params": {
      "natureIdx": 82,
      "season": 1,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_5",
    "params": {
      "natureIdx": 82,
      "season": 1,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_0",
    "params": {
      "natureIdx": 82,
      "season": 2,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_1",
    "params": {
      "natureIdx": 82,
      "season": 2,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_2",
    "params": {
      "natureIdx": 82,
      "season": 2,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_3",
    "params": {
      "natureIdx": 82,
      "season": 2,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_4",
    "params": {
      "natureIdx": 82,
      "season": 2,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_2_wind_5",
    "params": {
      "natureIdx": 82,
      "season": 2,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_2"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_0",
    "params": {
      "natureIdx": 82,
      "season": 3,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_1",
    "params": {
      "natureIdx": 82,
      "season": 3,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_2",
    "params": {
      "natureIdx": 82,
      "season": 3,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_3",
    "params": {
      "natureIdx": 82,
      "season": 3,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_4",
    "params": {
      "natureIdx": 82,
      "season": 3,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_3_wind_5",
    "params": {
      "natureIdx": 82,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_0",
    "params": {
      "natureIdx": 83,
      "season": 0,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_1",
    "params": {
      "natureIdx": 83,
      "season": 0,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_2",
    "params": {
      "natureIdx": 83,
      "season": 0,
      "wind": 2
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_3",
    "params": {
      "natureIdx": 83,
      "season": 0,
      "wind": 3
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_4",
    "params": {
      "natureIdx": 83,
      "season": 0,
      "wind": 4
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_0_wind_5",
    "params": {
      "natureIdx": 83,
      "season": 0,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_0"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_0",
    "params": {
      "natureIdx": 83,
      "season": 1,
      "wind": 0
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  },
  {
    "name": "nature_ROCK_season_1_wind_1",
    "params": {
      "natureIdx": 83,
      "season": 1,
      "wind": 1
    },
    "keywords": [
      "rock",
      "season_1"
    ]
  }
];

test.describe('Nature', () => {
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
      }, tc.params, 'Nature');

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
