const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "nature_ROCK_season_1_wind_2",
    "params": {
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 83,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 84,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 85,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 86,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 87,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 88,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 89,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 90,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 91,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 92,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 93,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 94,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 95,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 96,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 97,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 98,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 99,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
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
      "natureIdx": 100,
      "season": 3,
      "wind": 5
    },
    "keywords": [
      "rock",
      "season_3"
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
