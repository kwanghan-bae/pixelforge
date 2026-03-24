const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "character_115_style_2_variant_0_신비로운_조각가",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_2_variant_1_신비로운_조각가",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_2_variant_2_신비로운_조각가",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_2_variant_3_신비로운_조각가",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_2_variant_4_신비로운_조각가",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_3_variant_0_신비로운_조각가",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_3_variant_1_신비로운_조각가",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_3_variant_2_신비로운_조각가",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_3_variant_3_신비로운_조각가",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_3_variant_4_신비로운_조각가",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_4_variant_0_신비로운_조각가",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_4_variant_1_신비로운_조각가",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_4_variant_2_신비로운_조각가",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_4_variant_3_신비로운_조각가",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_4_variant_4_신비로운_조각가",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_5_variant_0_신비로운_조각가",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_5_variant_1_신비로운_조각가",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_5_variant_2_신비로운_조각가",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_5_variant_3_신비로운_조각가",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_5_variant_4_신비로운_조각가",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_6_variant_0_신비로운_조각가",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_6_variant_1_신비로운_조각가",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_6_variant_2_신비로운_조각가",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_6_variant_3_신비로운_조각가",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_6_variant_4_신비로운_조각가",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "115",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 조각가",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"정과 망치",
      "비고(용도/특징)": "불상"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_0_variant_0_조선판_네크로맨서",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_0_variant_1_조선판_네크로맨서",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_0_variant_2_조선판_네크로맨서",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_0_variant_3_조선판_네크로맨서",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_0_variant_4_조선판_네크로맨서",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_1_variant_0_조선판_네크로맨서",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_1_variant_1_조선판_네크로맨서",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_1_variant_2_조선판_네크로맨서",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_1_variant_3_조선판_네크로맨서",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_1_variant_4_조선판_네크로맨서",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_2_variant_0_조선판_네크로맨서",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_2_variant_1_조선판_네크로맨서",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_2_variant_2_조선판_네크로맨서",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_2_variant_3_조선판_네크로맨서",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_2_variant_4_조선판_네크로맨서",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_3_variant_0_조선판_네크로맨서",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_3_variant_1_조선판_네크로맨서",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_3_variant_2_조선판_네크로맨서",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_3_variant_3_조선판_네크로맨서",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_3_variant_4_조선판_네크로맨서",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_4_variant_0_조선판_네크로맨서",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_4_variant_1_조선판_네크로맨서",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_4_variant_2_조선판_네크로맨서",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_4_variant_3_조선판_네크로맨서",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_4_variant_4_조선판_네크로맨서",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_5_variant_0_조선판_네크로맨서",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_5_variant_1_조선판_네크로맨서",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_5_variant_2_조선판_네크로맨서",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_5_variant_3_조선판_네크로맨서",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_5_variant_4_조선판_네크로맨서",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_6_variant_0_조선판_네크로맨서",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_6_variant_1_조선판_네크로맨서",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_6_variant_2_조선판_네크로맨서",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_6_variant_3_조선판_네크로맨서",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_116_style_6_variant_4_조선판_네크로맨서",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "116",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선판 네크로맨서",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"제웅(짚인형)",
      "비고(용도/특징)": "붉은 부적"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_0_variant_0_곡비_(Professional_Mourner)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_0_variant_1_곡비_(Professional_Mourner)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_0_variant_2_곡비_(Professional_Mourner)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_0_variant_3_곡비_(Professional_Mourner)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_0_variant_4_곡비_(Professional_Mourner)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_1_variant_0_곡비_(Professional_Mourner)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_1_variant_1_곡비_(Professional_Mourner)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_1_variant_2_곡비_(Professional_Mourner)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_1_variant_3_곡비_(Professional_Mourner)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_1_variant_4_곡비_(Professional_Mourner)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_2_variant_0_곡비_(Professional_Mourner)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_2_variant_1_곡비_(Professional_Mourner)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_2_variant_2_곡비_(Professional_Mourner)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_2_variant_3_곡비_(Professional_Mourner)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_2_variant_4_곡비_(Professional_Mourner)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_3_variant_0_곡비_(Professional_Mourner)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_3_variant_1_곡비_(Professional_Mourner)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_3_variant_2_곡비_(Professional_Mourner)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_3_variant_3_곡비_(Professional_Mourner)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_3_variant_4_곡비_(Professional_Mourner)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_4_variant_0_곡비_(Professional_Mourner)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_4_variant_1_곡비_(Professional_Mourner)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_4_variant_2_곡비_(Professional_Mourner)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_4_variant_3_곡비_(Professional_Mourner)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_4_variant_4_곡비_(Professional_Mourner)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_5_variant_0_곡비_(Professional_Mourner)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_5_variant_1_곡비_(Professional_Mourner)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_5_variant_2_곡비_(Professional_Mourner)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_5_variant_3_곡비_(Professional_Mourner)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_5_variant_4_곡비_(Professional_Mourner)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_6_variant_0_곡비_(Professional_Mourner)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_6_variant_1_곡비_(Professional_Mourner)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_6_variant_2_곡비_(Professional_Mourner)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_6_variant_3_곡비_(Professional_Mourner)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_117_style_6_variant_4_곡비_(Professional_Mourner)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "117",
      "카테고리": "캐릭터",
      "이름(명칭)": "곡비 (Professional Mourner)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하얀 소복",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_0_variant_0_타락한_성균관_유생",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_0_variant_1_타락한_성균관_유생",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_0_variant_2_타락한_성균관_유생",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_0_variant_3_타락한_성균관_유생",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_0_variant_4_타락한_성균관_유생",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_1_variant_0_타락한_성균관_유생",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_1_variant_1_타락한_성균관_유생",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_1_variant_2_타락한_성균관_유생",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_1_variant_3_타락한_성균관_유생",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_1_variant_4_타락한_성균관_유생",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_2_variant_0_타락한_성균관_유생",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_2_variant_1_타락한_성균관_유생",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_2_variant_2_타락한_성균관_유생",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_2_variant_3_타락한_성균관_유생",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_2_variant_4_타락한_성균관_유생",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_3_variant_0_타락한_성균관_유생",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_3_variant_1_타락한_성균관_유생",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_3_variant_2_타락한_성균관_유생",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_3_variant_3_타락한_성균관_유생",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_3_variant_4_타락한_성균관_유생",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_4_variant_0_타락한_성균관_유생",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_4_variant_1_타락한_성균관_유생",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_4_variant_2_타락한_성균관_유생",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_4_variant_3_타락한_성균관_유생",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_4_variant_4_타락한_성균관_유생",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_5_variant_0_타락한_성균관_유생",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_5_variant_1_타락한_성균관_유생",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_5_variant_2_타락한_성균관_유생",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_5_variant_3_타락한_성균관_유생",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_5_variant_4_타락한_성균관_유생",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_6_variant_0_타락한_성균관_유생",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_6_variant_1_타락한_성균관_유생",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_6_variant_2_타락한_성균관_유생",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_6_variant_3_타락한_성균관_유생",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_118_style_6_variant_4_타락한_성균관_유생",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "118",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 성균관 유생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찢어진 도포",
      "비고(용도/특징)": "먹물 묻은 붓"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_0_variant_0_남사당패_줄타꾼",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_0_variant_1_남사당패_줄타꾼",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_0_variant_2_남사당패_줄타꾼",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_0_variant_3_남사당패_줄타꾼",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_0_variant_4_남사당패_줄타꾼",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_1_variant_0_남사당패_줄타꾼",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_1_variant_1_남사당패_줄타꾼",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_1_variant_2_남사당패_줄타꾼",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_1_variant_3_남사당패_줄타꾼",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_1_variant_4_남사당패_줄타꾼",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_2_variant_0_남사당패_줄타꾼",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_2_variant_1_남사당패_줄타꾼",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_2_variant_2_남사당패_줄타꾼",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_2_variant_3_남사당패_줄타꾼",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_2_variant_4_남사당패_줄타꾼",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_3_variant_0_남사당패_줄타꾼",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_3_variant_1_남사당패_줄타꾼",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_3_variant_2_남사당패_줄타꾼",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_3_variant_3_남사당패_줄타꾼",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_3_variant_4_남사당패_줄타꾼",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_4_variant_0_남사당패_줄타꾼",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_4_variant_1_남사당패_줄타꾼",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_4_variant_2_남사당패_줄타꾼",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_4_variant_3_남사당패_줄타꾼",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_4_variant_4_남사당패_줄타꾼",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_5_variant_0_남사당패_줄타꾼",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_5_variant_1_남사당패_줄타꾼",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_5_variant_2_남사당패_줄타꾼",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_5_variant_3_남사당패_줄타꾼",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_5_variant_4_남사당패_줄타꾼",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_6_variant_0_남사당패_줄타꾼",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_6_variant_1_남사당패_줄타꾼",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_6_variant_2_남사당패_줄타꾼",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_6_variant_3_남사당패_줄타꾼",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_119_style_6_variant_4_남사당패_줄타꾼",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "119",
      "카테고리": "캐릭터",
      "이름(명칭)": "남사당패 줄타꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"부채",
      "비고(용도/특징)": "외줄"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_0_variant_0_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_0_variant_1_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_0_variant_2_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_0_variant_3_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_0_variant_4_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_1_variant_0_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_1_variant_1_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_1_variant_2_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_1_variant_3_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_1_variant_4_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_2_variant_0_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_2_variant_1_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_2_variant_2_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_2_variant_3_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_2_variant_4_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_3_variant_0_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_3_variant_1_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_3_variant_2_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_3_variant_3_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_3_variant_4_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_4_variant_0_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_4_variant_1_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_4_variant_2_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_4_variant_3_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_4_variant_4_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_5_variant_0_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_5_variant_1_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_5_variant_2_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_5_variant_3_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_5_variant_4_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_6_variant_0_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_6_variant_1_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_6_variant_2_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_6_variant_3_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_120_style_6_variant_4_버림받은_세자_(Exiled_Prince)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "120",
      "카테고리": "캐릭터",
      "이름(명칭)": "버림받은 세자 (Exiled Prince)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"낡은 룡포",
      "비고(용도/특징)": "부러진 검"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_0_variant_0_한강_나루터_사공",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_0_variant_1_한강_나루터_사공",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_0_variant_2_한강_나루터_사공",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_0_variant_3_한강_나루터_사공",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_0_variant_4_한강_나루터_사공",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_1_variant_0_한강_나루터_사공",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_1_variant_1_한강_나루터_사공",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_1_variant_2_한강_나루터_사공",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_1_variant_3_한강_나루터_사공",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_1_variant_4_한강_나루터_사공",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_2_variant_0_한강_나루터_사공",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_2_variant_1_한강_나루터_사공",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_2_variant_2_한강_나루터_사공",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_2_variant_3_한강_나루터_사공",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_2_variant_4_한강_나루터_사공",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_3_variant_0_한강_나루터_사공",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_3_variant_1_한강_나루터_사공",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_3_variant_2_한강_나루터_사공",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_3_variant_3_한강_나루터_사공",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_3_variant_4_한강_나루터_사공",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_4_variant_0_한강_나루터_사공",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_4_variant_1_한강_나루터_사공",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_4_variant_2_한강_나루터_사공",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_4_variant_3_한강_나루터_사공",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_4_variant_4_한강_나루터_사공",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_5_variant_0_한강_나루터_사공",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_5_variant_1_한강_나루터_사공",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_5_variant_2_한강_나루터_사공",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_5_variant_3_한강_나루터_사공",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_5_variant_4_한강_나루터_사공",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_6_variant_0_한강_나루터_사공",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_6_variant_1_한강_나루터_사공",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_6_variant_2_한강_나루터_사공",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_6_variant_3_한강_나루터_사공",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_121_style_6_variant_4_한강_나루터_사공",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "121",
      "카테고리": "캐릭터",
      "이름(명칭)": "한강 나루터 사공",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"노",
      "비고(용도/특징)": "삿갓"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_0_variant_0_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_0_variant_1_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_0_variant_2_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_0_variant_3_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_0_variant_4_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_1_variant_0_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_1_variant_1_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_1_variant_2_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_1_variant_3_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_1_variant_4_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_2_variant_0_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_2_variant_1_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_2_variant_2_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_2_variant_3_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_2_variant_4_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_3_variant_0_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_3_variant_1_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_3_variant_2_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_3_variant_3_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_3_variant_4_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_4_variant_0_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_4_variant_1_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_4_variant_2_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_4_variant_3_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_4_variant_4_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_5_variant_0_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_5_variant_1_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_5_variant_2_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_5_variant_3_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_5_variant_4_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_6_variant_0_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_6_variant_1_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_6_variant_2_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_6_variant_3_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_122_style_6_variant_4_밤의_자객_(Night_Assassin)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "122",
      "카테고리": "캐릭터",
      "이름(명칭)": "밤의 자객 (Night Assassin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 복면",
      "비고(용도/특징)": "쇠사슬 비수"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_0_variant_0_기묘한_약방_할머니",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_0_variant_1_기묘한_약방_할머니",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_0_variant_2_기묘한_약방_할머니",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_0_variant_3_기묘한_약방_할머니",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_0_variant_4_기묘한_약방_할머니",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_1_variant_0_기묘한_약방_할머니",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_1_variant_1_기묘한_약방_할머니",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_1_variant_2_기묘한_약방_할머니",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_1_variant_3_기묘한_약방_할머니",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_1_variant_4_기묘한_약방_할머니",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_2_variant_0_기묘한_약방_할머니",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_2_variant_1_기묘한_약방_할머니",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_2_variant_2_기묘한_약방_할머니",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_2_variant_3_기묘한_약방_할머니",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_2_variant_4_기묘한_약방_할머니",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_3_variant_0_기묘한_약방_할머니",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_3_variant_1_기묘한_약방_할머니",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_3_variant_2_기묘한_약방_할머니",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_3_variant_3_기묘한_약방_할머니",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_3_variant_4_기묘한_약방_할머니",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_4_variant_0_기묘한_약방_할머니",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_4_variant_1_기묘한_약방_할머니",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_4_variant_2_기묘한_약방_할머니",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_4_variant_3_기묘한_약방_할머니",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_4_variant_4_기묘한_약방_할머니",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_5_variant_0_기묘한_약방_할머니",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_5_variant_1_기묘한_약방_할머니",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_5_variant_2_기묘한_약방_할머니",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_5_variant_3_기묘한_약방_할머니",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_5_variant_4_기묘한_약방_할머니",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_6_variant_0_기묘한_약방_할머니",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_6_variant_1_기묘한_약방_할머니",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_6_variant_2_기묘한_약방_할머니",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_6_variant_3_기묘한_약방_할머니",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_123_style_6_variant_4_기묘한_약방_할머니",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "123",
      "카테고리": "캐릭터",
      "이름(명칭)": "기묘한 약방 할머니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"약초 망태기",
      "비고(용도/특징)": "구부정한 허리"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_0_variant_0_역관_(Translator)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_0_variant_1_역관_(Translator)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_0_variant_2_역관_(Translator)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_0_variant_3_역관_(Translator)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_0_variant_4_역관_(Translator)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_1_variant_0_역관_(Translator)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_1_variant_1_역관_(Translator)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_1_variant_2_역관_(Translator)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_1_variant_3_역관_(Translator)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_1_variant_4_역관_(Translator)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_2_variant_0_역관_(Translator)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_2_variant_1_역관_(Translator)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_2_variant_2_역관_(Translator)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_2_variant_3_역관_(Translator)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_2_variant_4_역관_(Translator)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_3_variant_0_역관_(Translator)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_3_variant_1_역관_(Translator)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_3_variant_2_역관_(Translator)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_3_variant_3_역관_(Translator)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_3_variant_4_역관_(Translator)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_4_variant_0_역관_(Translator)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_4_variant_1_역관_(Translator)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_4_variant_2_역관_(Translator)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_4_variant_3_역관_(Translator)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_4_variant_4_역관_(Translator)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_5_variant_0_역관_(Translator)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_5_variant_1_역관_(Translator)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_5_variant_2_역관_(Translator)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_5_variant_3_역관_(Translator)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_5_variant_4_역관_(Translator)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_6_variant_0_역관_(Translator)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_6_variant_1_역관_(Translator)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_6_variant_2_역관_(Translator)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_6_variant_3_역관_(Translator)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_124_style_6_variant_4_역관_(Translator)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "124",
      "카테고리": "캐릭터",
      "이름(명칭)": "역관 (Translator)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"외국 서적",
      "비고(용도/특징)": "안경"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_0_variant_0_조선_기상_관측관",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_0_variant_1_조선_기상_관측관",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_0_variant_2_조선_기상_관측관",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_0_variant_3_조선_기상_관측관",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_0_variant_4_조선_기상_관측관",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_1_variant_0_조선_기상_관측관",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_1_variant_1_조선_기상_관측관",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_1_variant_2_조선_기상_관측관",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_1_variant_3_조선_기상_관측관",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_1_variant_4_조선_기상_관측관",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_2_variant_0_조선_기상_관측관",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_2_variant_1_조선_기상_관측관",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_2_variant_2_조선_기상_관측관",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_2_variant_3_조선_기상_관측관",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_2_variant_4_조선_기상_관측관",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_3_variant_0_조선_기상_관측관",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_3_variant_1_조선_기상_관측관",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_3_variant_2_조선_기상_관측관",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_3_variant_3_조선_기상_관측관",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_3_variant_4_조선_기상_관측관",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_4_variant_0_조선_기상_관측관",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_4_variant_1_조선_기상_관측관",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_4_variant_2_조선_기상_관측관",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_4_variant_3_조선_기상_관측관",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_4_variant_4_조선_기상_관측관",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_5_variant_0_조선_기상_관측관",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_5_variant_1_조선_기상_관측관",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_5_variant_2_조선_기상_관측관",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_5_variant_3_조선_기상_관측관",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_5_variant_4_조선_기상_관측관",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_6_variant_0_조선_기상_관측관",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_6_variant_1_조선_기상_관측관",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_6_variant_2_조선_기상_관측관",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_6_variant_3_조선_기상_관측관",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_125_style_6_variant_4_조선_기상_관측관",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "125",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 기상 관측관",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"측우기",
      "비고(용도/특징)": "별자리판"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_0_variant_0_유랑하는_탈춤_광대",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_0_variant_1_유랑하는_탈춤_광대",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_0_variant_2_유랑하는_탈춤_광대",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_0_variant_3_유랑하는_탈춤_광대",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_0_variant_4_유랑하는_탈춤_광대",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_1_variant_0_유랑하는_탈춤_광대",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_1_variant_1_유랑하는_탈춤_광대",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_1_variant_2_유랑하는_탈춤_광대",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_1_variant_3_유랑하는_탈춤_광대",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_1_variant_4_유랑하는_탈춤_광대",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_2_variant_0_유랑하는_탈춤_광대",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_2_variant_1_유랑하는_탈춤_광대",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_2_variant_2_유랑하는_탈춤_광대",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_2_variant_3_유랑하는_탈춤_광대",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_2_variant_4_유랑하는_탈춤_광대",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_3_variant_0_유랑하는_탈춤_광대",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_3_variant_1_유랑하는_탈춤_광대",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_3_variant_2_유랑하는_탈춤_광대",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_3_variant_3_유랑하는_탈춤_광대",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_3_variant_4_유랑하는_탈춤_광대",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_4_variant_0_유랑하는_탈춤_광대",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_4_variant_1_유랑하는_탈춤_광대",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_4_variant_2_유랑하는_탈춤_광대",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_4_variant_3_유랑하는_탈춤_광대",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_4_variant_4_유랑하는_탈춤_광대",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_5_variant_0_유랑하는_탈춤_광대",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_5_variant_1_유랑하는_탈춤_광대",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_5_variant_2_유랑하는_탈춤_광대",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_5_variant_3_유랑하는_탈춤_광대",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_5_variant_4_유랑하는_탈춤_광대",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_6_variant_0_유랑하는_탈춤_광대",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_6_variant_1_유랑하는_탈춤_광대",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_6_variant_2_유랑하는_탈춤_광대",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_6_variant_3_유랑하는_탈춤_광대",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_126_style_6_variant_4_유랑하는_탈춤_광대",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "126",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑하는 탈춤 광대",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"하회탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_0_variant_0_화전민_사수",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_0_variant_1_화전민_사수",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_0_variant_2_화전민_사수",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_0_variant_3_화전민_사수",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_0_variant_4_화전민_사수",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_1_variant_0_화전민_사수",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_1_variant_1_화전민_사수",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_1_variant_2_화전민_사수",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_1_variant_3_화전민_사수",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_1_variant_4_화전민_사수",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_2_variant_0_화전민_사수",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_2_variant_1_화전민_사수",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_2_variant_2_화전민_사수",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_2_variant_3_화전민_사수",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_2_variant_4_화전민_사수",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_3_variant_0_화전민_사수",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_3_variant_1_화전민_사수",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_3_variant_2_화전민_사수",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_3_variant_3_화전민_사수",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_3_variant_4_화전민_사수",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_4_variant_0_화전민_사수",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_4_variant_1_화전민_사수",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_4_variant_2_화전민_사수",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_4_variant_3_화전민_사수",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_4_variant_4_화전민_사수",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_5_variant_0_화전민_사수",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_5_variant_1_화전민_사수",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_5_variant_2_화전민_사수",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_5_variant_3_화전민_사수",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_5_variant_4_화전민_사수",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_6_variant_0_화전민_사수",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_6_variant_1_화전민_사수",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_6_variant_2_화전민_사수",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_6_variant_3_화전민_사수",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_127_style_6_variant_4_화전민_사수",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "127",
      "카테고리": "캐릭터",
      "이름(명칭)": "화전민 사수",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"털가죽",
      "비고(용도/특징)": "사냥 활"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_0_variant_0_타락한_암행어사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_0_variant_1_타락한_암행어사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_0_variant_2_타락한_암행어사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_0_variant_3_타락한_암행어사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_0_variant_4_타락한_암행어사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_1_variant_0_타락한_암행어사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_1_variant_1_타락한_암행어사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_1_variant_2_타락한_암행어사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_1_variant_3_타락한_암행어사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_1_variant_4_타락한_암행어사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_2_variant_0_타락한_암행어사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_2_variant_1_타락한_암행어사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_2_variant_2_타락한_암행어사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_2_variant_3_타락한_암행어사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_2_variant_4_타락한_암행어사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_3_variant_0_타락한_암행어사",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_3_variant_1_타락한_암행어사",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_3_variant_2_타락한_암행어사",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_3_variant_3_타락한_암행어사",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_3_variant_4_타락한_암행어사",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_4_variant_0_타락한_암행어사",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_4_variant_1_타락한_암행어사",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_4_variant_2_타락한_암행어사",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_4_variant_3_타락한_암행어사",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_4_variant_4_타락한_암행어사",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_5_variant_0_타락한_암행어사",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_5_variant_1_타락한_암행어사",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_5_variant_2_타락한_암행어사",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_5_variant_3_타락한_암행어사",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_5_variant_4_타락한_암행어사",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_6_variant_0_타락한_암행어사",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_6_variant_1_타락한_암행어사",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_6_variant_2_타락한_암행어사",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_6_variant_3_타락한_암행어사",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_128_style_6_variant_4_타락한_암행어사",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "128",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 암행어사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"찌그러진 마패",
      "비고(용도/특징)": "낡은 갓"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_0_variant_0_신비의_가야금_악사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_0_variant_1_신비의_가야금_악사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_0_variant_2_신비의_가야금_악사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_0_variant_3_신비의_가야금_악사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_0_variant_4_신비의_가야금_악사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_1_variant_0_신비의_가야금_악사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_1_variant_1_신비의_가야금_악사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_1_variant_2_신비의_가야금_악사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_1_variant_3_신비의_가야금_악사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_1_variant_4_신비의_가야금_악사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_2_variant_0_신비의_가야금_악사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_2_variant_1_신비의_가야금_악사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_2_variant_2_신비의_가야금_악사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_2_variant_3_신비의_가야금_악사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_2_variant_4_신비의_가야금_악사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_3_variant_0_신비의_가야금_악사",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_3_variant_1_신비의_가야금_악사",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_3_variant_2_신비의_가야금_악사",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_3_variant_3_신비의_가야금_악사",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_3_variant_4_신비의_가야금_악사",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_4_variant_0_신비의_가야금_악사",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_4_variant_1_신비의_가야금_악사",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_4_variant_2_신비의_가야금_악사",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_4_variant_3_신비의_가야금_악사",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_4_variant_4_신비의_가야금_악사",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_5_variant_0_신비의_가야금_악사",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_5_variant_1_신비의_가야금_악사",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_5_variant_2_신비의_가야금_악사",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_5_variant_3_신비의_가야금_악사",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_5_variant_4_신비의_가야금_악사",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_6_variant_0_신비의_가야금_악사",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_6_variant_1_신비의_가야금_악사",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_6_variant_2_신비의_가야금_악사",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_6_variant_3_신비의_가야금_악사",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_129_style_6_variant_4_신비의_가야금_악사",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "129",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 가야금 악사",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"가야금",
      "비고(용도/특징)": "선율"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_0_variant_0_고구려_성벽_파수꾼",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_0_variant_1_고구려_성벽_파수꾼",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_0_variant_2_고구려_성벽_파수꾼",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_0_variant_3_고구려_성벽_파수꾼",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_0_variant_4_고구려_성벽_파수꾼",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_1_variant_0_고구려_성벽_파수꾼",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_1_variant_1_고구려_성벽_파수꾼",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_1_variant_2_고구려_성벽_파수꾼",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_1_variant_3_고구려_성벽_파수꾼",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_1_variant_4_고구려_성벽_파수꾼",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_2_variant_0_고구려_성벽_파수꾼",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_2_variant_1_고구려_성벽_파수꾼",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_2_variant_2_고구려_성벽_파수꾼",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_2_variant_3_고구려_성벽_파수꾼",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_2_variant_4_고구려_성벽_파수꾼",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_3_variant_0_고구려_성벽_파수꾼",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_3_variant_1_고구려_성벽_파수꾼",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_3_variant_2_고구려_성벽_파수꾼",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_3_variant_3_고구려_성벽_파수꾼",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_3_variant_4_고구려_성벽_파수꾼",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_4_variant_0_고구려_성벽_파수꾼",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_4_variant_1_고구려_성벽_파수꾼",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_4_variant_2_고구려_성벽_파수꾼",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_4_variant_3_고구려_성벽_파수꾼",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_4_variant_4_고구려_성벽_파수꾼",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_5_variant_0_고구려_성벽_파수꾼",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_5_variant_1_고구려_성벽_파수꾼",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_5_variant_2_고구려_성벽_파수꾼",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_5_variant_3_고구려_성벽_파수꾼",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_5_variant_4_고구려_성벽_파수꾼",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_6_variant_0_고구려_성벽_파수꾼",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_6_variant_1_고구려_성벽_파수꾼",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_6_variant_2_고구려_성벽_파수꾼",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_6_variant_3_고구려_성벽_파수꾼",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_130_style_6_variant_4_고구려_성벽_파수꾼",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "130",
      "카테고리": "캐릭터",
      "이름(명칭)": "고구려 성벽 파수꾼",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강철 투구"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_0_variant_0_해녀_(Haenyeo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_0_variant_1_해녀_(Haenyeo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_0_variant_2_해녀_(Haenyeo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_0_variant_3_해녀_(Haenyeo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_0_variant_4_해녀_(Haenyeo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_1_variant_0_해녀_(Haenyeo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_1_variant_1_해녀_(Haenyeo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_1_variant_2_해녀_(Haenyeo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_1_variant_3_해녀_(Haenyeo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_1_variant_4_해녀_(Haenyeo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_2_variant_0_해녀_(Haenyeo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_2_variant_1_해녀_(Haenyeo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_2_variant_2_해녀_(Haenyeo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_2_variant_3_해녀_(Haenyeo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_2_variant_4_해녀_(Haenyeo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_3_variant_0_해녀_(Haenyeo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_3_variant_1_해녀_(Haenyeo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_3_variant_2_해녀_(Haenyeo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_3_variant_3_해녀_(Haenyeo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_3_variant_4_해녀_(Haenyeo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_4_variant_0_해녀_(Haenyeo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_4_variant_1_해녀_(Haenyeo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_4_variant_2_해녀_(Haenyeo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_4_variant_3_해녀_(Haenyeo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_4_variant_4_해녀_(Haenyeo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_5_variant_0_해녀_(Haenyeo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_5_variant_1_해녀_(Haenyeo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_5_variant_2_해녀_(Haenyeo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_5_variant_3_해녀_(Haenyeo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_5_variant_4_해녀_(Haenyeo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_6_variant_0_해녀_(Haenyeo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_6_variant_1_해녀_(Haenyeo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_6_variant_2_해녀_(Haenyeo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_6_variant_3_해녀_(Haenyeo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_131_style_6_variant_4_해녀_(Haenyeo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "131",
      "카테고리": "캐릭터",
      "이름(명칭)": "해녀 (Haenyeo)",
      "시대/배경": "제주/공통",
      "핵심 디자인 키워드 (3개)": "\"태왁",
      "비고(용도/특징)": "작살"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_0_variant_0_말_부리는_역졸",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_0_variant_1_말_부리는_역졸",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_0_variant_2_말_부리는_역졸",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_0_variant_3_말_부리는_역졸",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_0_variant_4_말_부리는_역졸",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_1_variant_0_말_부리는_역졸",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_1_variant_1_말_부리는_역졸",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_1_variant_2_말_부리는_역졸",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_1_variant_3_말_부리는_역졸",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_1_variant_4_말_부리는_역졸",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_2_variant_0_말_부리는_역졸",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_2_variant_1_말_부리는_역졸",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_2_variant_2_말_부리는_역졸",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_2_variant_3_말_부리는_역졸",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_2_variant_4_말_부리는_역졸",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_3_variant_0_말_부리는_역졸",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_3_variant_1_말_부리는_역졸",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_3_variant_2_말_부리는_역졸",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_3_variant_3_말_부리는_역졸",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_3_variant_4_말_부리는_역졸",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_4_variant_0_말_부리는_역졸",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_4_variant_1_말_부리는_역졸",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_4_variant_2_말_부리는_역졸",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_4_variant_3_말_부리는_역졸",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_4_variant_4_말_부리는_역졸",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_5_variant_0_말_부리는_역졸",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_5_variant_1_말_부리는_역졸",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_5_variant_2_말_부리는_역졸",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_5_variant_3_말_부리는_역졸",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_5_variant_4_말_부리는_역졸",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_6_variant_0_말_부리는_역졸",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_6_variant_1_말_부리는_역졸",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_6_variant_2_말_부리는_역졸",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_6_variant_3_말_부리는_역졸",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_132_style_6_variant_4_말_부리는_역졸",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "132",
      "카테고리": "캐릭터",
      "이름(명칭)": "말 부리는 역졸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호루라기",
      "비고(용도/특징)": "채찍"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_0_variant_0_신라의_향가_술사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_0_variant_1_신라의_향가_술사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_0_variant_2_신라의_향가_술사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_0_variant_3_신라의_향가_술사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_0_variant_4_신라의_향가_술사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_1_variant_0_신라의_향가_술사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_1_variant_1_신라의_향가_술사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_1_variant_2_신라의_향가_술사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_1_variant_3_신라의_향가_술사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_1_variant_4_신라의_향가_술사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_2_variant_0_신라의_향가_술사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_2_variant_1_신라의_향가_술사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_2_variant_2_신라의_향가_술사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_2_variant_3_신라의_향가_술사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_2_variant_4_신라의_향가_술사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_3_variant_0_신라의_향가_술사",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_3_variant_1_신라의_향가_술사",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_3_variant_2_신라의_향가_술사",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_3_variant_3_신라의_향가_술사",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_3_variant_4_신라의_향가_술사",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_4_variant_0_신라의_향가_술사",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_4_variant_1_신라의_향가_술사",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_4_variant_2_신라의_향가_술사",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_4_variant_3_신라의_향가_술사",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_4_variant_4_신라의_향가_술사",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_5_variant_0_신라의_향가_술사",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_5_variant_1_신라의_향가_술사",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_5_variant_2_신라의_향가_술사",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_5_variant_3_신라의_향가_술사",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_5_variant_4_신라의_향가_술사",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_6_variant_0_신라의_향가_술사",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_6_variant_1_신라의_향가_술사",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_6_variant_2_신라의_향가_술사",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_6_variant_3_신라의_향가_술사",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_133_style_6_variant_4_신라의_향가_술사",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "133",
      "카테고리": "캐릭터",
      "이름(명칭)": "신라의 향가 술사",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향가 소절",
      "비고(용도/특징)": "연꽃"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_0_variant_0_조선_화포장_(Gunsmith)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_0_variant_1_조선_화포장_(Gunsmith)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_0_variant_2_조선_화포장_(Gunsmith)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_0_variant_3_조선_화포장_(Gunsmith)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_0_variant_4_조선_화포장_(Gunsmith)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_1_variant_0_조선_화포장_(Gunsmith)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_1_variant_1_조선_화포장_(Gunsmith)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_1_variant_2_조선_화포장_(Gunsmith)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_1_variant_3_조선_화포장_(Gunsmith)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_1_variant_4_조선_화포장_(Gunsmith)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_2_variant_0_조선_화포장_(Gunsmith)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_2_variant_1_조선_화포장_(Gunsmith)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_2_variant_2_조선_화포장_(Gunsmith)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_2_variant_3_조선_화포장_(Gunsmith)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_2_variant_4_조선_화포장_(Gunsmith)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_3_variant_0_조선_화포장_(Gunsmith)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_3_variant_1_조선_화포장_(Gunsmith)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_3_variant_2_조선_화포장_(Gunsmith)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_3_variant_3_조선_화포장_(Gunsmith)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_3_variant_4_조선_화포장_(Gunsmith)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_4_variant_0_조선_화포장_(Gunsmith)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_4_variant_1_조선_화포장_(Gunsmith)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_4_variant_2_조선_화포장_(Gunsmith)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_4_variant_3_조선_화포장_(Gunsmith)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_4_variant_4_조선_화포장_(Gunsmith)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_5_variant_0_조선_화포장_(Gunsmith)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_5_variant_1_조선_화포장_(Gunsmith)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_5_variant_2_조선_화포장_(Gunsmith)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_5_variant_3_조선_화포장_(Gunsmith)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_5_variant_4_조선_화포장_(Gunsmith)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_6_variant_0_조선_화포장_(Gunsmith)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_6_variant_1_조선_화포장_(Gunsmith)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_6_variant_2_조선_화포장_(Gunsmith)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_6_variant_3_조선_화포장_(Gunsmith)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_134_style_6_variant_4_조선_화포장_(Gunsmith)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "134",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선 화포장 (Gunsmith)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약 가루",
      "비고(용도/특징)": "설계도"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_0_variant_0_비운의_왕비_원혼",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_0_variant_1_비운의_왕비_원혼",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_0_variant_2_비운의_왕비_원혼",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_0_variant_3_비운의_왕비_원혼",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_0_variant_4_비운의_왕비_원혼",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_1_variant_0_비운의_왕비_원혼",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_1_variant_1_비운의_왕비_원혼",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_1_variant_2_비운의_왕비_원혼",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_1_variant_3_비운의_왕비_원혼",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_1_variant_4_비운의_왕비_원혼",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_2_variant_0_비운의_왕비_원혼",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_2_variant_1_비운의_왕비_원혼",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_2_variant_2_비운의_왕비_원혼",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_2_variant_3_비운의_왕비_원혼",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_2_variant_4_비운의_왕비_원혼",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_3_variant_0_비운의_왕비_원혼",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_3_variant_1_비운의_왕비_원혼",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_3_variant_2_비운의_왕비_원혼",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_3_variant_3_비운의_왕비_원혼",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_3_variant_4_비운의_왕비_원혼",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_4_variant_0_비운의_왕비_원혼",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_4_variant_1_비운의_왕비_원혼",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_4_variant_2_비운의_왕비_원혼",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_4_variant_3_비운의_왕비_원혼",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_4_variant_4_비운의_왕비_원혼",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_5_variant_0_비운의_왕비_원혼",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_5_variant_1_비운의_왕비_원혼",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_5_variant_2_비운의_왕비_원혼",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_5_variant_3_비운의_왕비_원혼",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_5_variant_4_비운의_왕비_원혼",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_6_variant_0_비운의_왕비_원혼",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_6_variant_1_비운의_왕비_원혼",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_6_variant_2_비운의_왕비_원혼",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_6_variant_3_비운의_왕비_원혼",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_135_style_6_variant_4_비운의_왕비_원혼",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "135",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕비 원혼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 치마",
      "비고(용도/특징)": "피 묻은 비녀"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_0_variant_0_괴력의_돌쇠",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_0_variant_1_괴력의_돌쇠",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_0_variant_2_괴력의_돌쇠",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_0_variant_3_괴력의_돌쇠",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_0_variant_4_괴력의_돌쇠",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_1_variant_0_괴력의_돌쇠",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_1_variant_1_괴력의_돌쇠",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_1_variant_2_괴력의_돌쇠",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_1_variant_3_괴력의_돌쇠",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_1_variant_4_괴력의_돌쇠",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_2_variant_0_괴력의_돌쇠",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_2_variant_1_괴력의_돌쇠",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_2_variant_2_괴력의_돌쇠",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_2_variant_3_괴력의_돌쇠",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_2_variant_4_괴력의_돌쇠",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_3_variant_0_괴력의_돌쇠",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_3_variant_1_괴력의_돌쇠",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_3_variant_2_괴력의_돌쇠",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_3_variant_3_괴력의_돌쇠",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_3_variant_4_괴력의_돌쇠",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_4_variant_0_괴력의_돌쇠",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_4_variant_1_괴력의_돌쇠",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_4_variant_2_괴력의_돌쇠",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_4_variant_3_괴력의_돌쇠",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_4_variant_4_괴력의_돌쇠",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_5_variant_0_괴력의_돌쇠",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_5_variant_1_괴력의_돌쇠",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_5_variant_2_괴력의_돌쇠",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_5_variant_3_괴력의_돌쇠",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_5_variant_4_괴력의_돌쇠",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_6_variant_0_괴력의_돌쇠",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_6_variant_1_괴력의_돌쇠",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_6_variant_2_괴력의_돌쇠",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_6_variant_3_괴력의_돌쇠",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_136_style_6_variant_4_괴력의_돌쇠",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "136",
      "카테고리": "캐릭터",
      "이름(명칭)": "괴력의 돌쇠",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"맨몸",
      "비고(용도/특징)": "밧줄"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_0_variant_0_매사냥꾼_(Falconer)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_0_variant_1_매사냥꾼_(Falconer)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_0_variant_2_매사냥꾼_(Falconer)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_0_variant_3_매사냥꾼_(Falconer)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_0_variant_4_매사냥꾼_(Falconer)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_1_variant_0_매사냥꾼_(Falconer)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_1_variant_1_매사냥꾼_(Falconer)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_1_variant_2_매사냥꾼_(Falconer)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_1_variant_3_매사냥꾼_(Falconer)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_1_variant_4_매사냥꾼_(Falconer)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_2_variant_0_매사냥꾼_(Falconer)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_2_variant_1_매사냥꾼_(Falconer)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_2_variant_2_매사냥꾼_(Falconer)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_2_variant_3_매사냥꾼_(Falconer)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_2_variant_4_매사냥꾼_(Falconer)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_3_variant_0_매사냥꾼_(Falconer)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_3_variant_1_매사냥꾼_(Falconer)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_3_variant_2_매사냥꾼_(Falconer)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_3_variant_3_매사냥꾼_(Falconer)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_3_variant_4_매사냥꾼_(Falconer)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_4_variant_0_매사냥꾼_(Falconer)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_4_variant_1_매사냥꾼_(Falconer)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_4_variant_2_매사냥꾼_(Falconer)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_4_variant_3_매사냥꾼_(Falconer)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_4_variant_4_매사냥꾼_(Falconer)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_5_variant_0_매사냥꾼_(Falconer)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_5_variant_1_매사냥꾼_(Falconer)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_5_variant_2_매사냥꾼_(Falconer)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_5_variant_3_매사냥꾼_(Falconer)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_5_variant_4_매사냥꾼_(Falconer)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_6_variant_0_매사냥꾼_(Falconer)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_6_variant_1_매사냥꾼_(Falconer)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_6_variant_2_매사냥꾼_(Falconer)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_6_variant_3_매사냥꾼_(Falconer)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_137_style_6_variant_4_매사냥꾼_(Falconer)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "137",
      "카테고리": "캐릭터",
      "이름(명칭)": "매사냥꾼 (Falconer)",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"가죽 토시",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_0_variant_0_관상가_(Physiognomist)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_0_variant_1_관상가_(Physiognomist)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_0_variant_2_관상가_(Physiognomist)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_0_variant_3_관상가_(Physiognomist)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_0_variant_4_관상가_(Physiognomist)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_1_variant_0_관상가_(Physiognomist)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_1_variant_1_관상가_(Physiognomist)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_1_variant_2_관상가_(Physiognomist)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_1_variant_3_관상가_(Physiognomist)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_1_variant_4_관상가_(Physiognomist)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_2_variant_0_관상가_(Physiognomist)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_2_variant_1_관상가_(Physiognomist)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_2_variant_2_관상가_(Physiognomist)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_2_variant_3_관상가_(Physiognomist)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_2_variant_4_관상가_(Physiognomist)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_3_variant_0_관상가_(Physiognomist)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_3_variant_1_관상가_(Physiognomist)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_3_variant_2_관상가_(Physiognomist)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_3_variant_3_관상가_(Physiognomist)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_3_variant_4_관상가_(Physiognomist)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_4_variant_0_관상가_(Physiognomist)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_4_variant_1_관상가_(Physiognomist)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_4_variant_2_관상가_(Physiognomist)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_4_variant_3_관상가_(Physiognomist)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_4_variant_4_관상가_(Physiognomist)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_5_variant_0_관상가_(Physiognomist)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_5_variant_1_관상가_(Physiognomist)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_5_variant_2_관상가_(Physiognomist)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_5_variant_3_관상가_(Physiognomist)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_5_variant_4_관상가_(Physiognomist)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_6_variant_0_관상가_(Physiognomist)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_6_variant_1_관상가_(Physiognomist)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_6_variant_2_관상가_(Physiognomist)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_6_variant_3_관상가_(Physiognomist)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_138_style_6_variant_4_관상가_(Physiognomist)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "138",
      "카테고리": "캐릭터",
      "이름(명칭)": "관상가 (Physiognomist)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거울",
      "비고(용도/특징)": "운명 교본"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_0_variant_0_그림자_살수_대장",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_0_variant_1_그림자_살수_대장",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_0_variant_2_그림자_살수_대장",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_0_variant_3_그림자_살수_대장",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_0_variant_4_그림자_살수_대장",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_1_variant_0_그림자_살수_대장",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_1_variant_1_그림자_살수_대장",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_1_variant_2_그림자_살수_대장",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_1_variant_3_그림자_살수_대장",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_1_variant_4_그림자_살수_대장",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_2_variant_0_그림자_살수_대장",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_2_variant_1_그림자_살수_대장",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_2_variant_2_그림자_살수_대장",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_2_variant_3_그림자_살수_대장",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_2_variant_4_그림자_살수_대장",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_3_variant_0_그림자_살수_대장",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_3_variant_1_그림자_살수_대장",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_3_variant_2_그림자_살수_대장",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_3_variant_3_그림자_살수_대장",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_3_variant_4_그림자_살수_대장",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_4_variant_0_그림자_살수_대장",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_4_variant_1_그림자_살수_대장",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_4_variant_2_그림자_살수_대장",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_4_variant_3_그림자_살수_대장",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_4_variant_4_그림자_살수_대장",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_5_variant_0_그림자_살수_대장",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_5_variant_1_그림자_살수_대장",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_5_variant_2_그림자_살수_대장",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_5_variant_3_그림자_살수_대장",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_5_variant_4_그림자_살수_대장",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_6_variant_0_그림자_살수_대장",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_6_variant_1_그림자_살수_대장",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_6_variant_2_그림자_살수_대장",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_6_variant_3_그림자_살수_대장",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_139_style_6_variant_4_그림자_살수_대장",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "139",
      "카테고리": "캐릭터",
      "이름(명칭)": "그림자 살수 대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 깃털",
      "비고(용도/특징)": "짧은 칼"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_0_variant_0_동자승_(Young_Monk)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_0_variant_1_동자승_(Young_Monk)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_0_variant_2_동자승_(Young_Monk)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_0_variant_3_동자승_(Young_Monk)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_0_variant_4_동자승_(Young_Monk)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_1_variant_0_동자승_(Young_Monk)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_1_variant_1_동자승_(Young_Monk)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_1_variant_2_동자승_(Young_Monk)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_1_variant_3_동자승_(Young_Monk)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_1_variant_4_동자승_(Young_Monk)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_2_variant_0_동자승_(Young_Monk)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_2_variant_1_동자승_(Young_Monk)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_2_variant_2_동자승_(Young_Monk)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_2_variant_3_동자승_(Young_Monk)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_2_variant_4_동자승_(Young_Monk)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_3_variant_0_동자승_(Young_Monk)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_3_variant_1_동자승_(Young_Monk)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_3_variant_2_동자승_(Young_Monk)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_3_variant_3_동자승_(Young_Monk)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_3_variant_4_동자승_(Young_Monk)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_4_variant_0_동자승_(Young_Monk)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_4_variant_1_동자승_(Young_Monk)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_4_variant_2_동자승_(Young_Monk)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_4_variant_3_동자승_(Young_Monk)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_4_variant_4_동자승_(Young_Monk)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_5_variant_0_동자승_(Young_Monk)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_5_variant_1_동자승_(Young_Monk)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_5_variant_2_동자승_(Young_Monk)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_5_variant_3_동자승_(Young_Monk)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_5_variant_4_동자승_(Young_Monk)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_6_variant_0_동자승_(Young_Monk)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_6_variant_1_동자승_(Young_Monk)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_6_variant_2_동자승_(Young_Monk)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_6_variant_3_동자승_(Young_Monk)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_140_style_6_variant_4_동자승_(Young_Monk)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "140",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자승 (Young Monk)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"삭발",
      "비고(용도/특징)": "목탁"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_0_variant_0_타락한_곡예단장",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_0_variant_1_타락한_곡예단장",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_0_variant_2_타락한_곡예단장",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_0_variant_3_타락한_곡예단장",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_0_variant_4_타락한_곡예단장",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_1_variant_0_타락한_곡예단장",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_1_variant_1_타락한_곡예단장",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_1_variant_2_타락한_곡예단장",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_1_variant_3_타락한_곡예단장",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_1_variant_4_타락한_곡예단장",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_2_variant_0_타락한_곡예단장",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_2_variant_1_타락한_곡예단장",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_2_variant_2_타락한_곡예단장",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_2_variant_3_타락한_곡예단장",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_2_variant_4_타락한_곡예단장",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_3_variant_0_타락한_곡예단장",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_3_variant_1_타락한_곡예단장",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_3_variant_2_타락한_곡예단장",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_3_variant_3_타락한_곡예단장",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_3_variant_4_타락한_곡예단장",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_4_variant_0_타락한_곡예단장",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_4_variant_1_타락한_곡예단장",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_4_variant_2_타락한_곡예단장",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_4_variant_3_타락한_곡예단장",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_4_variant_4_타락한_곡예단장",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_5_variant_0_타락한_곡예단장",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_5_variant_1_타락한_곡예단장",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_5_variant_2_타락한_곡예단장",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_5_variant_3_타락한_곡예단장",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_5_variant_4_타락한_곡예단장",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_6_variant_0_타락한_곡예단장",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_6_variant_1_타락한_곡예단장",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_6_variant_2_타락한_곡예단장",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_6_variant_3_타락한_곡예단장",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_141_style_6_variant_4_타락한_곡예단장",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "141",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 곡예단장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"채찍",
      "비고(용도/특징)": "화염 링"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_0_variant_0_조선식_닌자_(체탐인)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_0_variant_1_조선식_닌자_(체탐인)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_0_variant_2_조선식_닌자_(체탐인)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_0_variant_3_조선식_닌자_(체탐인)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_0_variant_4_조선식_닌자_(체탐인)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_1_variant_0_조선식_닌자_(체탐인)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_1_variant_1_조선식_닌자_(체탐인)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_1_variant_2_조선식_닌자_(체탐인)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_1_variant_3_조선식_닌자_(체탐인)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_1_variant_4_조선식_닌자_(체탐인)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_2_variant_0_조선식_닌자_(체탐인)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_2_variant_1_조선식_닌자_(체탐인)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_2_variant_2_조선식_닌자_(체탐인)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_2_variant_3_조선식_닌자_(체탐인)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_2_variant_4_조선식_닌자_(체탐인)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_3_variant_0_조선식_닌자_(체탐인)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_3_variant_1_조선식_닌자_(체탐인)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_3_variant_2_조선식_닌자_(체탐인)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_3_variant_3_조선식_닌자_(체탐인)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_3_variant_4_조선식_닌자_(체탐인)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_4_variant_0_조선식_닌자_(체탐인)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_4_variant_1_조선식_닌자_(체탐인)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_4_variant_2_조선식_닌자_(체탐인)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_4_variant_3_조선식_닌자_(체탐인)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_4_variant_4_조선식_닌자_(체탐인)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_5_variant_0_조선식_닌자_(체탐인)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_5_variant_1_조선식_닌자_(체탐인)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_5_variant_2_조선식_닌자_(체탐인)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_5_variant_3_조선식_닌자_(체탐인)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_5_variant_4_조선식_닌자_(체탐인)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_6_variant_0_조선식_닌자_(체탐인)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_6_variant_1_조선식_닌자_(체탐인)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_6_variant_2_조선식_닌자_(체탐인)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_6_variant_3_조선식_닌자_(체탐인)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_142_style_6_variant_4_조선식_닌자_(체탐인)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "142",
      "카테고리": "캐릭터",
      "이름(명칭)": "조선식 닌자 (체탐인)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"수리검(비수)",
      "비고(용도/특징)": "쇠사슬"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_0_variant_0_신비의_도자기_정령",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_0_variant_1_신비의_도자기_정령",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_0_variant_2_신비의_도자기_정령",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_0_variant_3_신비의_도자기_정령",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_0_variant_4_신비의_도자기_정령",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_1_variant_0_신비의_도자기_정령",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_1_variant_1_신비의_도자기_정령",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_1_variant_2_신비의_도자기_정령",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_1_variant_3_신비의_도자기_정령",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_1_variant_4_신비의_도자기_정령",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_2_variant_0_신비의_도자기_정령",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_2_variant_1_신비의_도자기_정령",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_2_variant_2_신비의_도자기_정령",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_2_variant_3_신비의_도자기_정령",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_2_variant_4_신비의_도자기_정령",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_3_variant_0_신비의_도자기_정령",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_3_variant_1_신비의_도자기_정령",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_3_variant_2_신비의_도자기_정령",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_3_variant_3_신비의_도자기_정령",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_3_variant_4_신비의_도자기_정령",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_4_variant_0_신비의_도자기_정령",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_4_variant_1_신비의_도자기_정령",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_4_variant_2_신비의_도자기_정령",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_4_variant_3_신비의_도자기_정령",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_4_variant_4_신비의_도자기_정령",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_5_variant_0_신비의_도자기_정령",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_5_variant_1_신비의_도자기_정령",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_5_variant_2_신비의_도자기_정령",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_5_variant_3_신비의_도자기_정령",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_5_variant_4_신비의_도자기_정령",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_6_variant_0_신비의_도자기_정령",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_6_variant_1_신비의_도자기_정령",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_6_variant_2_신비의_도자기_정령",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_6_variant_3_신비의_도자기_정령",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_143_style_6_variant_4_신비의_도자기_정령",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "143",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비의 도자기 정령",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비색 도포",
      "비고(용도/특징)": "깨진 청자 파편"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_0_variant_0_망나니_보조자",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_0_variant_1_망나니_보조자",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_0_variant_2_망나니_보조자",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_0_variant_3_망나니_보조자",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_0_variant_4_망나니_보조자",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_1_variant_0_망나니_보조자",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_1_variant_1_망나니_보조자",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_1_variant_2_망나니_보조자",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_1_variant_3_망나니_보조자",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_1_variant_4_망나니_보조자",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_2_variant_0_망나니_보조자",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_2_variant_1_망나니_보조자",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_2_variant_2_망나니_보조자",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_2_variant_3_망나니_보조자",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_2_variant_4_망나니_보조자",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_3_variant_0_망나니_보조자",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_3_variant_1_망나니_보조자",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_3_variant_2_망나니_보조자",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_3_variant_3_망나니_보조자",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_3_variant_4_망나니_보조자",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_4_variant_0_망나니_보조자",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_4_variant_1_망나니_보조자",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_4_variant_2_망나니_보조자",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_4_variant_3_망나니_보조자",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_4_variant_4_망나니_보조자",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_5_variant_0_망나니_보조자",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_5_variant_1_망나니_보조자",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_5_variant_2_망나니_보조자",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_5_variant_3_망나니_보조자",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_5_variant_4_망나니_보조자",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_6_variant_0_망나니_보조자",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_6_variant_1_망나니_보조자",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_6_variant_2_망나니_보조자",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_6_variant_3_망나니_보조자",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_144_style_6_variant_4_망나니_보조자",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "144",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니 보조자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"숫돌",
      "비고(용도/특징)": "술병"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_0_variant_0_가야의_철기_기사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_0_variant_1_가야의_철기_기사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_0_variant_2_가야의_철기_기사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_0_variant_3_가야의_철기_기사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_0_variant_4_가야의_철기_기사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_1_variant_0_가야의_철기_기사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_1_variant_1_가야의_철기_기사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_1_variant_2_가야의_철기_기사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_1_variant_3_가야의_철기_기사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_1_variant_4_가야의_철기_기사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_2_variant_0_가야의_철기_기사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_2_variant_1_가야의_철기_기사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_2_variant_2_가야의_철기_기사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_2_variant_3_가야의_철기_기사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_2_variant_4_가야의_철기_기사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_3_variant_0_가야의_철기_기사",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_3_variant_1_가야의_철기_기사",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_3_variant_2_가야의_철기_기사",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_3_variant_3_가야의_철기_기사",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_3_variant_4_가야의_철기_기사",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_4_variant_0_가야의_철기_기사",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_4_variant_1_가야의_철기_기사",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_4_variant_2_가야의_철기_기사",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_4_variant_3_가야의_철기_기사",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_4_variant_4_가야의_철기_기사",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_5_variant_0_가야의_철기_기사",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_5_variant_1_가야의_철기_기사",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_5_variant_2_가야의_철기_기사",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_5_variant_3_가야의_철기_기사",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_5_variant_4_가야의_철기_기사",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_6_variant_0_가야의_철기_기사",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_6_variant_1_가야의_철기_기사",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_6_variant_2_가야의_철기_기사",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_6_variant_3_가야의_철기_기사",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_145_style_6_variant_4_가야의_철기_기사",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "145",
      "카테고리": "캐릭터",
      "이름(명칭)": "가야의 철기 기사",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"전신 철갑",
      "비고(용도/특징)": "말 비늘 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_0_variant_0_등롱을_든_여인",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_0_variant_1_등롱을_든_여인",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_0_variant_2_등롱을_든_여인",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_0_variant_3_등롱을_든_여인",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_0_variant_4_등롱을_든_여인",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_1_variant_0_등롱을_든_여인",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_1_variant_1_등롱을_든_여인",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_1_variant_2_등롱을_든_여인",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_1_variant_3_등롱을_든_여인",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_1_variant_4_등롱을_든_여인",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_2_variant_0_등롱을_든_여인",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_2_variant_1_등롱을_든_여인",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_2_variant_2_등롱을_든_여인",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_2_variant_3_등롱을_든_여인",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_2_variant_4_등롱을_든_여인",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_3_variant_0_등롱을_든_여인",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_3_variant_1_등롱을_든_여인",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_3_variant_2_등롱을_든_여인",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_3_variant_3_등롱을_든_여인",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_3_variant_4_등롱을_든_여인",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_4_variant_0_등롱을_든_여인",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_4_variant_1_등롱을_든_여인",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_4_variant_2_등롱을_든_여인",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_4_variant_3_등롱을_든_여인",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_4_variant_4_등롱을_든_여인",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_5_variant_0_등롱을_든_여인",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_5_variant_1_등롱을_든_여인",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_5_variant_2_등롱을_든_여인",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_5_variant_3_등롱을_든_여인",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_5_variant_4_등롱을_든_여인",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_6_variant_0_등롱을_든_여인",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_6_variant_1_등롱을_든_여인",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_6_variant_2_등롱을_든_여인",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_6_variant_3_등롱을_든_여인",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_146_style_6_variant_4_등롱을_든_여인",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "146",
      "카테고리": "캐릭터",
      "이름(명칭)": "등롱을 든 여인",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"흰 소복",
      "비고(용도/특징)": "붉은 등롱"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_0_variant_0_타락한_지관_(Geomancer)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_0_variant_1_타락한_지관_(Geomancer)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_0_variant_2_타락한_지관_(Geomancer)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_0_variant_3_타락한_지관_(Geomancer)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_0_variant_4_타락한_지관_(Geomancer)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_1_variant_0_타락한_지관_(Geomancer)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_1_variant_1_타락한_지관_(Geomancer)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_1_variant_2_타락한_지관_(Geomancer)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_1_variant_3_타락한_지관_(Geomancer)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_1_variant_4_타락한_지관_(Geomancer)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_2_variant_0_타락한_지관_(Geomancer)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_2_variant_1_타락한_지관_(Geomancer)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_2_variant_2_타락한_지관_(Geomancer)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_2_variant_3_타락한_지관_(Geomancer)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_2_variant_4_타락한_지관_(Geomancer)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_3_variant_0_타락한_지관_(Geomancer)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_3_variant_1_타락한_지관_(Geomancer)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_3_variant_2_타락한_지관_(Geomancer)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_3_variant_3_타락한_지관_(Geomancer)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_3_variant_4_타락한_지관_(Geomancer)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_4_variant_0_타락한_지관_(Geomancer)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_4_variant_1_타락한_지관_(Geomancer)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_4_variant_2_타락한_지관_(Geomancer)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_4_variant_3_타락한_지관_(Geomancer)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_4_variant_4_타락한_지관_(Geomancer)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_5_variant_0_타락한_지관_(Geomancer)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_5_variant_1_타락한_지관_(Geomancer)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_5_variant_2_타락한_지관_(Geomancer)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_5_variant_3_타락한_지관_(Geomancer)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_5_variant_4_타락한_지관_(Geomancer)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_6_variant_0_타락한_지관_(Geomancer)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_6_variant_1_타락한_지관_(Geomancer)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_6_variant_2_타락한_지관_(Geomancer)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_6_variant_3_타락한_지관_(Geomancer)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_147_style_6_variant_4_타락한_지관_(Geomancer)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "147",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 지관 (Geomancer)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"나침반",
      "비고(용도/특징)": "흙먼지"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_0_variant_0_비거_비행사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_0_variant_1_비거_비행사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_0_variant_2_비거_비행사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_0_variant_3_비거_비행사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_0_variant_4_비거_비행사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_1_variant_0_비거_비행사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_1_variant_1_비거_비행사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_1_variant_2_비거_비행사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_1_variant_3_비거_비행사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_1_variant_4_비거_비행사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_2_variant_0_비거_비행사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_2_variant_1_비거_비행사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_2_variant_2_비거_비행사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_2_variant_3_비거_비행사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_2_variant_4_비거_비행사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_3_variant_0_비거_비행사",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_3_variant_1_비거_비행사",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_3_variant_2_비거_비행사",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_3_variant_3_비거_비행사",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_3_variant_4_비거_비행사",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_4_variant_0_비거_비행사",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_4_variant_1_비거_비행사",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_4_variant_2_비거_비행사",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_4_variant_3_비거_비행사",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_4_variant_4_비거_비행사",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_5_variant_0_비거_비행사",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_5_variant_1_비거_비행사",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_5_variant_2_비거_비행사",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_5_variant_3_비거_비행사",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_5_variant_4_비거_비행사",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_6_variant_0_비거_비행사",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_6_variant_1_비거_비행사",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_6_variant_2_비거_비행사",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_6_variant_3_비거_비행사",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_148_style_6_variant_4_비거_비행사",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "148",
      "카테고리": "캐릭터",
      "이름(명칭)": "비거 비행사",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"목재 날개",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_0_variant_0_저승_사자의_조수",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_0_variant_1_저승_사자의_조수",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_0_variant_2_저승_사자의_조수",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_0_variant_3_저승_사자의_조수",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_0_variant_4_저승_사자의_조수",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_1_variant_0_저승_사자의_조수",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_1_variant_1_저승_사자의_조수",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_1_variant_2_저승_사자의_조수",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_1_variant_3_저승_사자의_조수",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_1_variant_4_저승_사자의_조수",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_2_variant_0_저승_사자의_조수",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_2_variant_1_저승_사자의_조수",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_2_variant_2_저승_사자의_조수",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_2_variant_3_저승_사자의_조수",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_2_variant_4_저승_사자의_조수",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_3_variant_0_저승_사자의_조수",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_3_variant_1_저승_사자의_조수",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_3_variant_2_저승_사자의_조수",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_3_variant_3_저승_사자의_조수",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_3_variant_4_저승_사자의_조수",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_4_variant_0_저승_사자의_조수",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_4_variant_1_저승_사자의_조수",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_4_variant_2_저승_사자의_조수",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_4_variant_3_저승_사자의_조수",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_4_variant_4_저승_사자의_조수",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_5_variant_0_저승_사자의_조수",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_5_variant_1_저승_사자의_조수",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_5_variant_2_저승_사자의_조수",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_5_variant_3_저승_사자의_조수",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_5_variant_4_저승_사자의_조수",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_6_variant_0_저승_사자의_조수",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_6_variant_1_저승_사자의_조수",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_6_variant_2_저승_사자의_조수",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_6_variant_3_저승_사자의_조수",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_149_style_6_variant_4_저승_사자의_조수",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "149",
      "카테고리": "캐릭터",
      "이름(명칭)": "저승 사자의 조수",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"검은 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_150_style_0_variant_0_역사의_수호자_(Guardian)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_0_variant_1_역사의_수호자_(Guardian)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_0_variant_2_역사의_수호자_(Guardian)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_0_variant_3_역사의_수호자_(Guardian)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_0_variant_4_역사의_수호자_(Guardian)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_1_variant_0_역사의_수호자_(Guardian)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_1_variant_1_역사의_수호자_(Guardian)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_1_variant_2_역사의_수호자_(Guardian)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_1_variant_3_역사의_수호자_(Guardian)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_1_variant_4_역사의_수호자_(Guardian)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_2_variant_0_역사의_수호자_(Guardian)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_2_variant_1_역사의_수호자_(Guardian)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_2_variant_2_역사의_수호자_(Guardian)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_2_variant_3_역사의_수호자_(Guardian)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_2_variant_4_역사의_수호자_(Guardian)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_3_variant_0_역사의_수호자_(Guardian)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_3_variant_1_역사의_수호자_(Guardian)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_3_variant_2_역사의_수호자_(Guardian)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_3_variant_3_역사의_수호자_(Guardian)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_3_variant_4_역사의_수호자_(Guardian)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_4_variant_0_역사의_수호자_(Guardian)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_4_variant_1_역사의_수호자_(Guardian)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_4_variant_2_역사의_수호자_(Guardian)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_4_variant_3_역사의_수호자_(Guardian)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_4_variant_4_역사의_수호자_(Guardian)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_5_variant_0_역사의_수호자_(Guardian)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_5_variant_1_역사의_수호자_(Guardian)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_5_variant_2_역사의_수호자_(Guardian)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_5_variant_3_역사의_수호자_(Guardian)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_5_variant_4_역사의_수호자_(Guardian)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_6_variant_0_역사의_수호자_(Guardian)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_6_variant_1_역사의_수호자_(Guardian)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_6_variant_2_역사의_수호자_(Guardian)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_6_variant_3_역사의_수호자_(Guardian)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_150_style_6_variant_4_역사의_수호자_(Guardian)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "150",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사의 수호자 (Guardian)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 도서관 열쇠",
      "비고(용도/특징)": "갑옷 위 도포\""
    },
    "keywords": []
  },
  {
    "name": "character_151_style_0_variant_0_마을_당산_할머니",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_0_variant_1_마을_당산_할머니",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_0_variant_2_마을_당산_할머니",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_0_variant_3_마을_당산_할머니",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_0_variant_4_마을_당산_할머니",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_1_variant_0_마을_당산_할머니",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_1_variant_1_마을_당산_할머니",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_1_variant_2_마을_당산_할머니",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_1_variant_3_마을_당산_할머니",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_1_variant_4_마을_당산_할머니",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_2_variant_0_마을_당산_할머니",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_2_variant_1_마을_당산_할머니",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_2_variant_2_마을_당산_할머니",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_2_variant_3_마을_당산_할머니",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_2_variant_4_마을_당산_할머니",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_3_variant_0_마을_당산_할머니",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_3_variant_1_마을_당산_할머니",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_3_variant_2_마을_당산_할머니",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_3_variant_3_마을_당산_할머니",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_3_variant_4_마을_당산_할머니",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_4_variant_0_마을_당산_할머니",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_4_variant_1_마을_당산_할머니",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_4_variant_2_마을_당산_할머니",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_4_variant_3_마을_당산_할머니",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_4_variant_4_마을_당산_할머니",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_5_variant_0_마을_당산_할머니",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_5_variant_1_마을_당산_할머니",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_5_variant_2_마을_당산_할머니",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_5_variant_3_마을_당산_할머니",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_5_variant_4_마을_당산_할머니",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_6_variant_0_마을_당산_할머니",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_6_variant_1_마을_당산_할머니",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_6_variant_2_마을_당산_할머니",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_6_variant_3_마을_당산_할머니",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_151_style_6_variant_4_마을_당산_할머니",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "151",
      "카테고리": "캐릭터",
      "이름(명칭)": "마을 당산 할머니",
      "시대/배경": "공통/민담",
      "핵심 디자인 키워드 (3개)": "\"흰 비녀",
      "비고(용도/특징)": "오색 천"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_0_variant_0_타락한_포도부장",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_0_variant_1_타락한_포도부장",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_0_variant_2_타락한_포도부장",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_0_variant_3_타락한_포도부장",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_0_variant_4_타락한_포도부장",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_1_variant_0_타락한_포도부장",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_1_variant_1_타락한_포도부장",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_1_variant_2_타락한_포도부장",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_1_variant_3_타락한_포도부장",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_1_variant_4_타락한_포도부장",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_2_variant_0_타락한_포도부장",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_2_variant_1_타락한_포도부장",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_2_variant_2_타락한_포도부장",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_2_variant_3_타락한_포도부장",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_2_variant_4_타락한_포도부장",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_3_variant_0_타락한_포도부장",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_3_variant_1_타락한_포도부장",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_3_variant_2_타락한_포도부장",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_3_variant_3_타락한_포도부장",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_3_variant_4_타락한_포도부장",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_4_variant_0_타락한_포도부장",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_4_variant_1_타락한_포도부장",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_4_variant_2_타락한_포도부장",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_4_variant_3_타락한_포도부장",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_4_variant_4_타락한_포도부장",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_5_variant_0_타락한_포도부장",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_5_variant_1_타락한_포도부장",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_5_variant_2_타락한_포도부장",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_5_variant_3_타락한_포도부장",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_5_variant_4_타락한_포도부장",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_6_variant_0_타락한_포도부장",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_6_variant_1_타락한_포도부장",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_6_variant_2_타락한_포도부장",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_6_variant_3_타락한_포도부장",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_152_style_6_variant_4_타락한_포도부장",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "152",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 포도부장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삐딱한 전립",
      "비고(용도/특징)": "부러진 육각봉"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_0_variant_0_유랑_탈꾼",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_0_variant_1_유랑_탈꾼",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_0_variant_2_유랑_탈꾼",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_0_variant_3_유랑_탈꾼",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_0_variant_4_유랑_탈꾼",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_1_variant_0_유랑_탈꾼",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_1_variant_1_유랑_탈꾼",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_1_variant_2_유랑_탈꾼",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_1_variant_3_유랑_탈꾼",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_1_variant_4_유랑_탈꾼",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_2_variant_0_유랑_탈꾼",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_2_variant_1_유랑_탈꾼",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_2_variant_2_유랑_탈꾼",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_2_variant_3_유랑_탈꾼",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_2_variant_4_유랑_탈꾼",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_3_variant_0_유랑_탈꾼",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_3_variant_1_유랑_탈꾼",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_3_variant_2_유랑_탈꾼",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_3_variant_3_유랑_탈꾼",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_3_variant_4_유랑_탈꾼",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_4_variant_0_유랑_탈꾼",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_4_variant_1_유랑_탈꾼",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_4_variant_2_유랑_탈꾼",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_4_variant_3_유랑_탈꾼",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_4_variant_4_유랑_탈꾼",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_5_variant_0_유랑_탈꾼",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_5_variant_1_유랑_탈꾼",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_5_variant_2_유랑_탈꾼",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_5_variant_3_유랑_탈꾼",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_5_variant_4_유랑_탈꾼",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_6_variant_0_유랑_탈꾼",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_6_variant_1_유랑_탈꾼",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_6_variant_2_유랑_탈꾼",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_6_variant_3_유랑_탈꾼",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_153_style_6_variant_4_유랑_탈꾼",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "153",
      "카테고리": "캐릭터",
      "이름(명칭)": "유랑 탈꾼",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말뚝이 탈",
      "비고(용도/특징)": "화려한 춤사위"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_0_variant_0_백정의_딸",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_0_variant_1_백정의_딸",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_0_variant_2_백정의_딸",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_0_variant_3_백정의_딸",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_0_variant_4_백정의_딸",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_1_variant_0_백정의_딸",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_1_variant_1_백정의_딸",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_1_variant_2_백정의_딸",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_1_variant_3_백정의_딸",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_1_variant_4_백정의_딸",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_2_variant_0_백정의_딸",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_2_variant_1_백정의_딸",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_2_variant_2_백정의_딸",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_2_variant_3_백정의_딸",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_2_variant_4_백정의_딸",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_3_variant_0_백정의_딸",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_3_variant_1_백정의_딸",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_3_variant_2_백정의_딸",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_3_variant_3_백정의_딸",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_3_variant_4_백정의_딸",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_4_variant_0_백정의_딸",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_4_variant_1_백정의_딸",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_4_variant_2_백정의_딸",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_4_variant_3_백정의_딸",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_4_variant_4_백정의_딸",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_5_variant_0_백정의_딸",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_5_variant_1_백정의_딸",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_5_variant_2_백정의_딸",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_5_variant_3_백정의_딸",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_5_variant_4_백정의_딸",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_6_variant_0_백정의_딸",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_6_variant_1_백정의_딸",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_6_variant_2_백정의_딸",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_6_variant_3_백정의_딸",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_154_style_6_variant_4_백정의_딸",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "154",
      "카테고리": "캐릭터",
      "이름(명칭)": "백정의 딸",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "가죽 앞치마"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_0_variant_0_비구름을_부르는_기우사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_0_variant_1_비구름을_부르는_기우사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_0_variant_2_비구름을_부르는_기우사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_0_variant_3_비구름을_부르는_기우사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_0_variant_4_비구름을_부르는_기우사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_1_variant_0_비구름을_부르는_기우사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_1_variant_1_비구름을_부르는_기우사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_1_variant_2_비구름을_부르는_기우사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_1_variant_3_비구름을_부르는_기우사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_1_variant_4_비구름을_부르는_기우사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_2_variant_0_비구름을_부르는_기우사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_2_variant_1_비구름을_부르는_기우사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_2_variant_2_비구름을_부르는_기우사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_2_variant_3_비구름을_부르는_기우사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_2_variant_4_비구름을_부르는_기우사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_3_variant_0_비구름을_부르는_기우사",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_3_variant_1_비구름을_부르는_기우사",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_3_variant_2_비구름을_부르는_기우사",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_3_variant_3_비구름을_부르는_기우사",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_3_variant_4_비구름을_부르는_기우사",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_4_variant_0_비구름을_부르는_기우사",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_4_variant_1_비구름을_부르는_기우사",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_4_variant_2_비구름을_부르는_기우사",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_4_variant_3_비구름을_부르는_기우사",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_4_variant_4_비구름을_부르는_기우사",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_5_variant_0_비구름을_부르는_기우사",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_5_variant_1_비구름을_부르는_기우사",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_5_variant_2_비구름을_부르는_기우사",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_5_variant_3_비구름을_부르는_기우사",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_5_variant_4_비구름을_부르는_기우사",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_6_variant_0_비구름을_부르는_기우사",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_6_variant_1_비구름을_부르는_기우사",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_6_variant_2_비구름을_부르는_기우사",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_6_variant_3_비구름을_부르는_기우사",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_155_style_6_variant_4_비구름을_부르는_기우사",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "155",
      "카테고리": "캐릭터",
      "이름(명칭)": "비구름을 부르는 기우사",
      "시대/배경": "삼국/공통",
      "핵심 디자인 키워드 (3개)": "\"대나무 지팡이",
      "비고(용도/특징)": "젖은 도포"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_0_variant_0_신비한_지우산_장수",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_0_variant_1_신비한_지우산_장수",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_0_variant_2_신비한_지우산_장수",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_0_variant_3_신비한_지우산_장수",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_0_variant_4_신비한_지우산_장수",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_1_variant_0_신비한_지우산_장수",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_1_variant_1_신비한_지우산_장수",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_1_variant_2_신비한_지우산_장수",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_1_variant_3_신비한_지우산_장수",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_1_variant_4_신비한_지우산_장수",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_2_variant_0_신비한_지우산_장수",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_2_variant_1_신비한_지우산_장수",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_2_variant_2_신비한_지우산_장수",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_2_variant_3_신비한_지우산_장수",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_2_variant_4_신비한_지우산_장수",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_3_variant_0_신비한_지우산_장수",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_3_variant_1_신비한_지우산_장수",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_3_variant_2_신비한_지우산_장수",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_3_variant_3_신비한_지우산_장수",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_3_variant_4_신비한_지우산_장수",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_4_variant_0_신비한_지우산_장수",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_4_variant_1_신비한_지우산_장수",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_4_variant_2_신비한_지우산_장수",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_4_variant_3_신비한_지우산_장수",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_4_variant_4_신비한_지우산_장수",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_5_variant_0_신비한_지우산_장수",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_5_variant_1_신비한_지우산_장수",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_5_variant_2_신비한_지우산_장수",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_5_variant_3_신비한_지우산_장수",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_5_variant_4_신비한_지우산_장수",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_6_variant_0_신비한_지우산_장수",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_6_variant_1_신비한_지우산_장수",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_6_variant_2_신비한_지우산_장수",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_6_variant_3_신비한_지우산_장수",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_156_style_6_variant_4_신비한_지우산_장수",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "156",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비한 지우산 장수",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"기름종이 우산",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_0_variant_0_동자신_들린_소년",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_0_variant_1_동자신_들린_소년",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_0_variant_2_동자신_들린_소년",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_0_variant_3_동자신_들린_소년",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_0_variant_4_동자신_들린_소년",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_1_variant_0_동자신_들린_소년",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_1_variant_1_동자신_들린_소년",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_1_variant_2_동자신_들린_소년",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_1_variant_3_동자신_들린_소년",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_1_variant_4_동자신_들린_소년",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_2_variant_0_동자신_들린_소년",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_2_variant_1_동자신_들린_소년",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_2_variant_2_동자신_들린_소년",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_2_variant_3_동자신_들린_소년",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_2_variant_4_동자신_들린_소년",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_3_variant_0_동자신_들린_소년",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_3_variant_1_동자신_들린_소년",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_3_variant_2_동자신_들린_소년",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_3_variant_3_동자신_들린_소년",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_3_variant_4_동자신_들린_소년",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_4_variant_0_동자신_들린_소년",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_4_variant_1_동자신_들린_소년",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_4_variant_2_동자신_들린_소년",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_4_variant_3_동자신_들린_소년",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_4_variant_4_동자신_들린_소년",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_5_variant_0_동자신_들린_소년",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_5_variant_1_동자신_들린_소년",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_5_variant_2_동자신_들린_소년",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_5_variant_3_동자신_들린_소년",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_5_variant_4_동자신_들린_소년",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_6_variant_0_동자신_들린_소년",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_6_variant_1_동자신_들린_소년",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_6_variant_2_동자신_들린_소년",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_6_variant_3_동자신_들린_소년",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_157_style_6_variant_4_동자신_들린_소년",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "157",
      "카테고리": "캐릭터",
      "이름(명칭)": "동자신 들린 소년",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"색동옷",
      "비고(용도/특징)": "방울"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_0_variant_0_몰락한_양반_낭인",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_0_variant_1_몰락한_양반_낭인",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_0_variant_2_몰락한_양반_낭인",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_0_variant_3_몰락한_양반_낭인",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_0_variant_4_몰락한_양반_낭인",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_1_variant_0_몰락한_양반_낭인",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_1_variant_1_몰락한_양반_낭인",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_1_variant_2_몰락한_양반_낭인",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_1_variant_3_몰락한_양반_낭인",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_1_variant_4_몰락한_양반_낭인",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_2_variant_0_몰락한_양반_낭인",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_2_variant_1_몰락한_양반_낭인",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_2_variant_2_몰락한_양반_낭인",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_2_variant_3_몰락한_양반_낭인",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_2_variant_4_몰락한_양반_낭인",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_3_variant_0_몰락한_양반_낭인",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_3_variant_1_몰락한_양반_낭인",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_3_variant_2_몰락한_양반_낭인",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_3_variant_3_몰락한_양반_낭인",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_3_variant_4_몰락한_양반_낭인",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_4_variant_0_몰락한_양반_낭인",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_4_variant_1_몰락한_양반_낭인",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_4_variant_2_몰락한_양반_낭인",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_4_variant_3_몰락한_양반_낭인",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_4_variant_4_몰락한_양반_낭인",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_5_variant_0_몰락한_양반_낭인",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_5_variant_1_몰락한_양반_낭인",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_5_variant_2_몰락한_양반_낭인",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_5_variant_3_몰락한_양반_낭인",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_5_variant_4_몰락한_양반_낭인",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_6_variant_0_몰락한_양반_낭인",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_6_variant_1_몰락한_양반_낭인",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_6_variant_2_몰락한_양반_낭인",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_6_variant_3_몰락한_양반_낭인",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_158_style_6_variant_4_몰락한_양반_낭인",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "158",
      "카테고리": "캐릭터",
      "이름(명칭)": "몰락한 양반 낭인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"갓의 파편",
      "비고(용도/특징)": "녹슨 환도"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_0_variant_0_거구의_장승_조각가",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_0_variant_1_거구의_장승_조각가",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_0_variant_2_거구의_장승_조각가",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_0_variant_3_거구의_장승_조각가",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_0_variant_4_거구의_장승_조각가",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_1_variant_0_거구의_장승_조각가",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_1_variant_1_거구의_장승_조각가",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_1_variant_2_거구의_장승_조각가",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_1_variant_3_거구의_장승_조각가",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_1_variant_4_거구의_장승_조각가",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_2_variant_0_거구의_장승_조각가",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_2_variant_1_거구의_장승_조각가",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_2_variant_2_거구의_장승_조각가",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_2_variant_3_거구의_장승_조각가",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_2_variant_4_거구의_장승_조각가",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_3_variant_0_거구의_장승_조각가",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_3_variant_1_거구의_장승_조각가",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_3_variant_2_거구의_장승_조각가",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_3_variant_3_거구의_장승_조각가",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_3_variant_4_거구의_장승_조각가",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_4_variant_0_거구의_장승_조각가",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_4_variant_1_거구의_장승_조각가",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_4_variant_2_거구의_장승_조각가",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_4_variant_3_거구의_장승_조각가",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_4_variant_4_거구의_장승_조각가",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_5_variant_0_거구의_장승_조각가",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_5_variant_1_거구의_장승_조각가",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_5_variant_2_거구의_장승_조각가",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_5_variant_3_거구의_장승_조각가",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_5_variant_4_거구의_장승_조각가",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_6_variant_0_거구의_장승_조각가",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_6_variant_1_거구의_장승_조각가",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_6_variant_2_거구의_장승_조각가",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_6_variant_3_거구의_장승_조각가",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_159_style_6_variant_4_거구의_장승_조각가",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "159",
      "카테고리": "캐릭터",
      "이름(명칭)": "거구의 장승 조각가",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"거대 끌",
      "비고(용도/특징)": "통나무"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_0_variant_0_비운의_왕실_의녀",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_0_variant_1_비운의_왕실_의녀",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_0_variant_2_비운의_왕실_의녀",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_0_variant_3_비운의_왕실_의녀",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_0_variant_4_비운의_왕실_의녀",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_1_variant_0_비운의_왕실_의녀",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_1_variant_1_비운의_왕실_의녀",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_1_variant_2_비운의_왕실_의녀",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_1_variant_3_비운의_왕실_의녀",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_1_variant_4_비운의_왕실_의녀",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_2_variant_0_비운의_왕실_의녀",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_2_variant_1_비운의_왕실_의녀",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_2_variant_2_비운의_왕실_의녀",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_2_variant_3_비운의_왕실_의녀",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_2_variant_4_비운의_왕실_의녀",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_3_variant_0_비운의_왕실_의녀",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_3_variant_1_비운의_왕실_의녀",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_3_variant_2_비운의_왕실_의녀",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_3_variant_3_비운의_왕실_의녀",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_3_variant_4_비운의_왕실_의녀",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_4_variant_0_비운의_왕실_의녀",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_4_variant_1_비운의_왕실_의녀",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_4_variant_2_비운의_왕실_의녀",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_4_variant_3_비운의_왕실_의녀",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_4_variant_4_비운의_왕실_의녀",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_5_variant_0_비운의_왕실_의녀",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_5_variant_1_비운의_왕실_의녀",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_5_variant_2_비운의_왕실_의녀",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_5_variant_3_비운의_왕실_의녀",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_5_variant_4_비운의_왕실_의녀",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_6_variant_0_비운의_왕실_의녀",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_6_variant_1_비운의_왕실_의녀",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_6_variant_2_비운의_왕실_의녀",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_6_variant_3_비운의_왕실_의녀",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_160_style_6_variant_4_비운의_왕실_의녀",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "160",
      "카테고리": "캐릭터",
      "이름(명칭)": "비운의 왕실 의녀",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"약탕기",
      "비고(용도/특징)": "은침"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_0_variant_0_서해안_노선장",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_0_variant_1_서해안_노선장",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_0_variant_2_서해안_노선장",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_0_variant_3_서해안_노선장",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_0_variant_4_서해안_노선장",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_1_variant_0_서해안_노선장",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_1_variant_1_서해안_노선장",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_1_variant_2_서해안_노선장",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_1_variant_3_서해안_노선장",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_1_variant_4_서해안_노선장",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_2_variant_0_서해안_노선장",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_2_variant_1_서해안_노선장",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_2_variant_2_서해안_노선장",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_2_variant_3_서해안_노선장",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_2_variant_4_서해안_노선장",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_3_variant_0_서해안_노선장",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_3_variant_1_서해안_노선장",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_3_variant_2_서해안_노선장",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_3_variant_3_서해안_노선장",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_3_variant_4_서해안_노선장",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_4_variant_0_서해안_노선장",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_4_variant_1_서해안_노선장",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_4_variant_2_서해안_노선장",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_4_variant_3_서해안_노선장",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_4_variant_4_서해안_노선장",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_5_variant_0_서해안_노선장",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_5_variant_1_서해안_노선장",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_5_variant_2_서해안_노선장",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_5_variant_3_서해안_노선장",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_5_variant_4_서해안_노선장",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_6_variant_0_서해안_노선장",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_6_variant_1_서해안_노선장",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_6_variant_2_서해안_노선장",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_6_variant_3_서해안_노선장",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_161_style_6_variant_4_서해안_노선장",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "161",
      "카테고리": "캐릭터",
      "이름(명칭)": "서해안 노선장",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"닻 문신",
      "비고(용도/특징)": "외눈"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_0_variant_0_검은_옷의_척후병",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_0_variant_1_검은_옷의_척후병",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_0_variant_2_검은_옷의_척후병",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_0_variant_3_검은_옷의_척후병",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_0_variant_4_검은_옷의_척후병",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_1_variant_0_검은_옷의_척후병",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_1_variant_1_검은_옷의_척후병",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_1_variant_2_검은_옷의_척후병",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_1_variant_3_검은_옷의_척후병",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_1_variant_4_검은_옷의_척후병",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_2_variant_0_검은_옷의_척후병",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_2_variant_1_검은_옷의_척후병",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_2_variant_2_검은_옷의_척후병",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_2_variant_3_검은_옷의_척후병",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_2_variant_4_검은_옷의_척후병",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_3_variant_0_검은_옷의_척후병",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_3_variant_1_검은_옷의_척후병",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_3_variant_2_검은_옷의_척후병",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_3_variant_3_검은_옷의_척후병",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_3_variant_4_검은_옷의_척후병",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_4_variant_0_검은_옷의_척후병",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_4_variant_1_검은_옷의_척후병",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_4_variant_2_검은_옷의_척후병",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_4_variant_3_검은_옷의_척후병",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_4_variant_4_검은_옷의_척후병",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_5_variant_0_검은_옷의_척후병",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_5_variant_1_검은_옷의_척후병",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_5_variant_2_검은_옷의_척후병",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_5_variant_3_검은_옷의_척후병",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_5_variant_4_검은_옷의_척후병",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_6_variant_0_검은_옷의_척후병",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_6_variant_1_검은_옷의_척후병",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_6_variant_2_검은_옷의_척후병",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_6_variant_3_검은_옷의_척후병",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_162_style_6_variant_4_검은_옷의_척후병",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "162",
      "카테고리": "캐릭터",
      "이름(명칭)": "검은 옷의 척후병",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"가죽 갑옷",
      "비고(용도/특징)": "짧은 활"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_0_variant_0_망나니의_여동생",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_0_variant_1_망나니의_여동생",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_0_variant_2_망나니의_여동생",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_0_variant_3_망나니의_여동생",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_0_variant_4_망나니의_여동생",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_1_variant_0_망나니의_여동생",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_1_variant_1_망나니의_여동생",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_1_variant_2_망나니의_여동생",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_1_variant_3_망나니의_여동생",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_1_variant_4_망나니의_여동생",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_2_variant_0_망나니의_여동생",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_2_variant_1_망나니의_여동생",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_2_variant_2_망나니의_여동생",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_2_variant_3_망나니의_여동생",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_2_variant_4_망나니의_여동생",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_3_variant_0_망나니의_여동생",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_3_variant_1_망나니의_여동생",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_3_variant_2_망나니의_여동생",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_3_variant_3_망나니의_여동생",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_3_variant_4_망나니의_여동생",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_4_variant_0_망나니의_여동생",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_4_variant_1_망나니의_여동생",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_4_variant_2_망나니의_여동생",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_4_variant_3_망나니의_여동생",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_4_variant_4_망나니의_여동생",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_5_variant_0_망나니의_여동생",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_5_variant_1_망나니의_여동생",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_5_variant_2_망나니의_여동생",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_5_variant_3_망나니의_여동생",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_5_variant_4_망나니의_여동생",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_6_variant_0_망나니의_여동생",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_6_variant_1_망나니의_여동생",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_6_variant_2_망나니의_여동생",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_6_variant_3_망나니의_여동생",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_163_style_6_variant_4_망나니의_여동생",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "163",
      "카테고리": "캐릭터",
      "이름(명칭)": "망나니의 여동생",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 머리띠",
      "비고(용도/특징)": "숫돌"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_0_variant_0_한지를_다루는_도사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_0_variant_1_한지를_다루는_도사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_0_variant_2_한지를_다루는_도사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_0_variant_3_한지를_다루는_도사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_0_variant_4_한지를_다루는_도사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_1_variant_0_한지를_다루는_도사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_1_variant_1_한지를_다루는_도사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_1_variant_2_한지를_다루는_도사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_1_variant_3_한지를_다루는_도사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_1_variant_4_한지를_다루는_도사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_2_variant_0_한지를_다루는_도사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_2_variant_1_한지를_다루는_도사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_2_variant_2_한지를_다루는_도사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_2_variant_3_한지를_다루는_도사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_2_variant_4_한지를_다루는_도사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_3_variant_0_한지를_다루는_도사",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_3_variant_1_한지를_다루는_도사",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_3_variant_2_한지를_다루는_도사",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_3_variant_3_한지를_다루는_도사",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_3_variant_4_한지를_다루는_도사",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_4_variant_0_한지를_다루는_도사",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_4_variant_1_한지를_다루는_도사",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_4_variant_2_한지를_다루는_도사",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_4_variant_3_한지를_다루는_도사",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_4_variant_4_한지를_다루는_도사",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_5_variant_0_한지를_다루는_도사",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_5_variant_1_한지를_다루는_도사",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_5_variant_2_한지를_다루는_도사",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_5_variant_3_한지를_다루는_도사",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_5_variant_4_한지를_다루는_도사",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_6_variant_0_한지를_다루는_도사",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_6_variant_1_한지를_다루는_도사",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_6_variant_2_한지를_다루는_도사",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_6_variant_3_한지를_다루는_도사",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_164_style_6_variant_4_한지를_다루는_도사",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "164",
      "카테고리": "캐릭터",
      "이름(명칭)": "한지를 다루는 도사",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한지 두루마리",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_0_variant_0_짚신_짜는_은둔자",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_0_variant_1_짚신_짜는_은둔자",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_0_variant_2_짚신_짜는_은둔자",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_0_variant_3_짚신_짜는_은둔자",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_0_variant_4_짚신_짜는_은둔자",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_1_variant_0_짚신_짜는_은둔자",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_1_variant_1_짚신_짜는_은둔자",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_1_variant_2_짚신_짜는_은둔자",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_1_variant_3_짚신_짜는_은둔자",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_1_variant_4_짚신_짜는_은둔자",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_2_variant_0_짚신_짜는_은둔자",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_2_variant_1_짚신_짜는_은둔자",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_2_variant_2_짚신_짜는_은둔자",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_2_variant_3_짚신_짜는_은둔자",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_2_variant_4_짚신_짜는_은둔자",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_3_variant_0_짚신_짜는_은둔자",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_3_variant_1_짚신_짜는_은둔자",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_3_variant_2_짚신_짜는_은둔자",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_3_variant_3_짚신_짜는_은둔자",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_3_variant_4_짚신_짜는_은둔자",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_4_variant_0_짚신_짜는_은둔자",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_4_variant_1_짚신_짜는_은둔자",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_4_variant_2_짚신_짜는_은둔자",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_4_variant_3_짚신_짜는_은둔자",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_4_variant_4_짚신_짜는_은둔자",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_5_variant_0_짚신_짜는_은둔자",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_5_variant_1_짚신_짜는_은둔자",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_5_variant_2_짚신_짜는_은둔자",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_5_variant_3_짚신_짜는_은둔자",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_5_variant_4_짚신_짜는_은둔자",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_6_variant_0_짚신_짜는_은둔자",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_6_variant_1_짚신_짜는_은둔자",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_6_variant_2_짚신_짜는_은둔자",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_6_variant_3_짚신_짜는_은둔자",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_165_style_6_variant_4_짚신_짜는_은둔자",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "165",
      "카테고리": "캐릭터",
      "이름(명칭)": "짚신 짜는 은둔자",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"볏짚",
      "비고(용도/특징)": "낡은 낫"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_0_variant_0_타락한_기생_자객",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_0_variant_1_타락한_기생_자객",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_0_variant_2_타락한_기생_자객",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_0_variant_3_타락한_기생_자객",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_0_variant_4_타락한_기생_자객",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_1_variant_0_타락한_기생_자객",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_1_variant_1_타락한_기생_자객",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_1_variant_2_타락한_기생_자객",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_1_variant_3_타락한_기생_자객",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_1_variant_4_타락한_기생_자객",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_2_variant_0_타락한_기생_자객",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_2_variant_1_타락한_기생_자객",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_2_variant_2_타락한_기생_자객",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_2_variant_3_타락한_기생_자객",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_2_variant_4_타락한_기생_자객",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_3_variant_0_타락한_기생_자객",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_3_variant_1_타락한_기생_자객",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_3_variant_2_타락한_기생_자객",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_3_variant_3_타락한_기생_자객",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_3_variant_4_타락한_기생_자객",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_4_variant_0_타락한_기생_자객",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_4_variant_1_타락한_기생_자객",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_4_variant_2_타락한_기생_자객",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_4_variant_3_타락한_기생_자객",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_4_variant_4_타락한_기생_자객",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_5_variant_0_타락한_기생_자객",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_5_variant_1_타락한_기생_자객",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_5_variant_2_타락한_기생_자객",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_5_variant_3_타락한_기생_자객",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_5_variant_4_타락한_기생_자객",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_6_variant_0_타락한_기생_자객",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_6_variant_1_타락한_기생_자객",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_6_variant_2_타락한_기생_자객",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_6_variant_3_타락한_기생_자객",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_166_style_6_variant_4_타락한_기생_자객",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "166",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 기생 자객",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"독 비녀",
      "비고(용도/특징)": "붉은 비단 부채"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_0_variant_0_기계_의수_대장장이",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_0_variant_1_기계_의수_대장장이",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_0_variant_2_기계_의수_대장장이",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_0_variant_3_기계_의수_대장장이",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_0_variant_4_기계_의수_대장장이",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_1_variant_0_기계_의수_대장장이",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_1_variant_1_기계_의수_대장장이",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_1_variant_2_기계_의수_대장장이",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_1_variant_3_기계_의수_대장장이",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_1_variant_4_기계_의수_대장장이",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_2_variant_0_기계_의수_대장장이",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_2_variant_1_기계_의수_대장장이",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_2_variant_2_기계_의수_대장장이",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_2_variant_3_기계_의수_대장장이",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_2_variant_4_기계_의수_대장장이",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_3_variant_0_기계_의수_대장장이",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_3_variant_1_기계_의수_대장장이",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_3_variant_2_기계_의수_대장장이",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_3_variant_3_기계_의수_대장장이",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_3_variant_4_기계_의수_대장장이",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_4_variant_0_기계_의수_대장장이",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_4_variant_1_기계_의수_대장장이",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_4_variant_2_기계_의수_대장장이",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_4_variant_3_기계_의수_대장장이",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_4_variant_4_기계_의수_대장장이",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_5_variant_0_기계_의수_대장장이",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_5_variant_1_기계_의수_대장장이",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_5_variant_2_기계_의수_대장장이",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_5_variant_3_기계_의수_대장장이",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_5_variant_4_기계_의수_대장장이",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_6_variant_0_기계_의수_대장장이",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_6_variant_1_기계_의수_대장장이",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_6_variant_2_기계_의수_대장장이",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_6_variant_3_기계_의수_대장장이",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_167_style_6_variant_4_기계_의수_대장장이",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "167",
      "카테고리": "캐릭터",
      "이름(명칭)": "기계 의수 대장장이",
      "시대/배경": "가야/가상",
      "핵심 디자인 키워드 (3개)": "\"강철 팔",
      "비고(용도/특징)": "화로"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_0_variant_0_글_읽는_도깨비",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_0_variant_1_글_읽는_도깨비",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_0_variant_2_글_읽는_도깨비",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_0_variant_3_글_읽는_도깨비",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_0_variant_4_글_읽는_도깨비",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_1_variant_0_글_읽는_도깨비",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_1_variant_1_글_읽는_도깨비",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_1_variant_2_글_읽는_도깨비",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_1_variant_3_글_읽는_도깨비",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_1_variant_4_글_읽는_도깨비",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_2_variant_0_글_읽는_도깨비",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_2_variant_1_글_읽는_도깨비",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_2_variant_2_글_읽는_도깨비",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_2_variant_3_글_읽는_도깨비",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_2_variant_4_글_읽는_도깨비",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_3_variant_0_글_읽는_도깨비",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_3_variant_1_글_읽는_도깨비",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_3_variant_2_글_읽는_도깨비",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_3_variant_3_글_읽는_도깨비",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_3_variant_4_글_읽는_도깨비",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_4_variant_0_글_읽는_도깨비",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_4_variant_1_글_읽는_도깨비",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_4_variant_2_글_읽는_도깨비",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_4_variant_3_글_읽는_도깨비",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_4_variant_4_글_읽는_도깨비",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_5_variant_0_글_읽는_도깨비",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_5_variant_1_글_읽는_도깨비",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_5_variant_2_글_읽는_도깨비",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_5_variant_3_글_읽는_도깨비",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_5_variant_4_글_읽는_도깨비",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_6_variant_0_글_읽는_도깨비",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_6_variant_1_글_읽는_도깨비",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_6_variant_2_글_읽는_도깨비",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_6_variant_3_글_읽는_도깨비",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_168_style_6_variant_4_글_읽는_도깨비",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "168",
      "카테고리": "캐릭터",
      "이름(명칭)": "글 읽는 도깨비",
      "시대/배경": "민담",
      "핵심 디자인 키워드 (3개)": "\"훈장 복식",
      "비고(용도/특징)": "메밀묵"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_0_variant_0_황금_들녘의_민병대장",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_0_variant_1_황금_들녘의_민병대장",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_0_variant_2_황금_들녘의_민병대장",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_0_variant_3_황금_들녘의_민병대장",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_0_variant_4_황금_들녘의_민병대장",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_1_variant_0_황금_들녘의_민병대장",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_1_variant_1_황금_들녘의_민병대장",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_1_variant_2_황금_들녘의_민병대장",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_1_variant_3_황금_들녘의_민병대장",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_1_variant_4_황금_들녘의_민병대장",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_2_variant_0_황금_들녘의_민병대장",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_2_variant_1_황금_들녘의_민병대장",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_2_variant_2_황금_들녘의_민병대장",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_2_variant_3_황금_들녘의_민병대장",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_2_variant_4_황금_들녘의_민병대장",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_3_variant_0_황금_들녘의_민병대장",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_3_variant_1_황금_들녘의_민병대장",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_3_variant_2_황금_들녘의_민병대장",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_3_variant_3_황금_들녘의_민병대장",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_3_variant_4_황금_들녘의_민병대장",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_4_variant_0_황금_들녘의_민병대장",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_4_variant_1_황금_들녘의_민병대장",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_4_variant_2_황금_들녘의_민병대장",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_4_variant_3_황금_들녘의_민병대장",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_4_variant_4_황금_들녘의_민병대장",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_5_variant_0_황금_들녘의_민병대장",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_5_variant_1_황금_들녘의_민병대장",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_5_variant_2_황금_들녘의_민병대장",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_5_variant_3_황금_들녘의_민병대장",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_5_variant_4_황금_들녘의_민병대장",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_6_variant_0_황금_들녘의_민병대장",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_6_variant_1_황금_들녘의_민병대장",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_6_variant_2_황금_들녘의_민병대장",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_6_variant_3_황금_들녘의_민병대장",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_169_style_6_variant_4_황금_들녘의_민병대장",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "169",
      "카테고리": "캐릭터",
      "이름(명칭)": "황금 들녘의 민병대장",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"낫",
      "비고(용도/특징)": "쇠멀끄덩(갈퀴)"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_0_variant_0_소라_나팔_파수꾼",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_0_variant_1_소라_나팔_파수꾼",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_0_variant_2_소라_나팔_파수꾼",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_0_variant_3_소라_나팔_파수꾼",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_0_variant_4_소라_나팔_파수꾼",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_1_variant_0_소라_나팔_파수꾼",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_1_variant_1_소라_나팔_파수꾼",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_1_variant_2_소라_나팔_파수꾼",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_1_variant_3_소라_나팔_파수꾼",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_1_variant_4_소라_나팔_파수꾼",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_2_variant_0_소라_나팔_파수꾼",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_2_variant_1_소라_나팔_파수꾼",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_2_variant_2_소라_나팔_파수꾼",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_2_variant_3_소라_나팔_파수꾼",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_2_variant_4_소라_나팔_파수꾼",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_3_variant_0_소라_나팔_파수꾼",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_3_variant_1_소라_나팔_파수꾼",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_3_variant_2_소라_나팔_파수꾼",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_3_variant_3_소라_나팔_파수꾼",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_3_variant_4_소라_나팔_파수꾼",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_4_variant_0_소라_나팔_파수꾼",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_4_variant_1_소라_나팔_파수꾼",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_4_variant_2_소라_나팔_파수꾼",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_4_variant_3_소라_나팔_파수꾼",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_4_variant_4_소라_나팔_파수꾼",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_5_variant_0_소라_나팔_파수꾼",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_5_variant_1_소라_나팔_파수꾼",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_5_variant_2_소라_나팔_파수꾼",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_5_variant_3_소라_나팔_파수꾼",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_5_variant_4_소라_나팔_파수꾼",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_6_variant_0_소라_나팔_파수꾼",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_6_variant_1_소라_나팔_파수꾼",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_6_variant_2_소라_나팔_파수꾼",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_6_variant_3_소라_나팔_파수꾼",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_170_style_6_variant_4_소라_나팔_파수꾼",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "170",
      "카테고리": "캐릭터",
      "이름(명칭)": "소라 나팔 파수꾼",
      "시대/배경": "고려/조선",
      "핵심 디자인 키워드 (3개)": "\"거대 소라 고동",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_0_variant_0_버려진_옹기_정령",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_0_variant_1_버려진_옹기_정령",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_0_variant_2_버려진_옹기_정령",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_0_variant_3_버려진_옹기_정령",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_0_variant_4_버려진_옹기_정령",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_1_variant_0_버려진_옹기_정령",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_1_variant_1_버려진_옹기_정령",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_1_variant_2_버려진_옹기_정령",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_1_variant_3_버려진_옹기_정령",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_1_variant_4_버려진_옹기_정령",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_2_variant_0_버려진_옹기_정령",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_2_variant_1_버려진_옹기_정령",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_2_variant_2_버려진_옹기_정령",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_2_variant_3_버려진_옹기_정령",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_2_variant_4_버려진_옹기_정령",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_3_variant_0_버려진_옹기_정령",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_3_variant_1_버려진_옹기_정령",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_3_variant_2_버려진_옹기_정령",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_3_variant_3_버려진_옹기_정령",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_3_variant_4_버려진_옹기_정령",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_4_variant_0_버려진_옹기_정령",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_4_variant_1_버려진_옹기_정령",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_4_variant_2_버려진_옹기_정령",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_4_variant_3_버려진_옹기_정령",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_4_variant_4_버려진_옹기_정령",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_5_variant_0_버려진_옹기_정령",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_5_variant_1_버려진_옹기_정령",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_5_variant_2_버려진_옹기_정령",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_5_variant_3_버려진_옹기_정령",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_5_variant_4_버려진_옹기_정령",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_6_variant_0_버려진_옹기_정령",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_6_variant_1_버려진_옹기_정령",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_6_variant_2_버려진_옹기_정령",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_6_variant_3_버려진_옹기_정령",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_171_style_6_variant_4_버려진_옹기_정령",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "171",
      "카테고리": "캐릭터",
      "이름(명칭)": "버려진 옹기 정령",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"깨진 항아리",
      "비고(용도/특징)": "진흙 몸"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_0_variant_0_상단_호위_무사",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_0_variant_1_상단_호위_무사",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_0_variant_2_상단_호위_무사",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_0_variant_3_상단_호위_무사",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_0_variant_4_상단_호위_무사",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_1_variant_0_상단_호위_무사",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_1_variant_1_상단_호위_무사",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_1_variant_2_상단_호위_무사",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_1_variant_3_상단_호위_무사",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_1_variant_4_상단_호위_무사",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_2_variant_0_상단_호위_무사",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_2_variant_1_상단_호위_무사",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_2_variant_2_상단_호위_무사",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_2_variant_3_상단_호위_무사",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  },
  {
    "name": "character_172_style_2_variant_4_상단_호위_무사",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "172",
      "카테고리": "캐릭터",
      "이름(명칭)": "상단 호위 무사",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"비단 띠",
      "비고(용도/특징)": "쌍검"
    },
    "keywords": []
  }
];

test.describe('Character', () => {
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
      }, tc.params, 'Character');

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
