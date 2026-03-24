const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "character_058_style_1_variant_0_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_1_variant_1_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_1_variant_2_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_1_variant_3_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_1_variant_4_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_2_variant_0_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_2_variant_1_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_2_variant_2_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_2_variant_3_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_2_variant_4_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_3_variant_0_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_3_variant_1_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_3_variant_2_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_3_variant_3_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_3_variant_4_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_4_variant_0_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_4_variant_1_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_4_variant_2_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_4_variant_3_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_4_variant_4_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_5_variant_0_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_5_variant_1_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_5_variant_2_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_5_variant_3_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_5_variant_4_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_6_variant_0_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_6_variant_1_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_6_variant_2_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_6_variant_3_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_6_variant_4_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "058",
      "카테고리": "캐릭터",
      "이름(명칭)": "전봉준 (Jeon Bong-jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"죽창",
      "비고(용도/특징)": "하얀 도복"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_0_variant_0_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_0_variant_1_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_0_variant_2_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_0_variant_3_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_0_variant_4_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_1_variant_0_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_1_variant_1_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_1_variant_2_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_1_variant_3_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_1_variant_4_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_2_variant_0_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_2_variant_1_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_2_variant_2_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_2_variant_3_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_2_variant_4_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_3_variant_0_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_3_variant_1_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_3_variant_2_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_3_variant_3_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_3_variant_4_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_4_variant_0_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_4_variant_1_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_4_variant_2_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_4_variant_3_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_4_variant_4_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_5_variant_0_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_5_variant_1_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_5_variant_2_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_5_variant_3_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_5_variant_4_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_6_variant_0_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_6_variant_1_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_6_variant_2_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_6_variant_3_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_059_style_6_variant_4_유관순_(Yu_Gwan-sun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "059",
      "카테고리": "캐릭터",
      "이름(명칭)": "유관순 (Yu Gwan-sun)",
      "시대/배경": "근대",
      "핵심 디자인 키워드 (3개)": "\"태극기",
      "비고(용도/특징)": "등불"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_0_variant_0_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_0_variant_1_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_0_variant_2_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_0_variant_3_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_0_variant_4_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_1_variant_0_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_1_variant_1_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_1_variant_2_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_1_variant_3_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_1_variant_4_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_2_variant_0_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_2_variant_1_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_2_variant_2_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_2_variant_3_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_2_variant_4_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_3_variant_0_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_3_variant_1_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_3_variant_2_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_3_variant_3_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_3_variant_4_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_4_variant_0_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_4_variant_1_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_4_variant_2_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_4_variant_3_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_4_variant_4_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_5_variant_0_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_5_variant_1_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_5_variant_2_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_5_variant_3_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_5_variant_4_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_6_variant_0_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_6_variant_1_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_6_variant_2_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_6_variant_3_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_060_style_6_variant_4_신돌석_(Shin_Dol-seok)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "060",
      "카테고리": "캐릭터",
      "이름(명칭)": "신돌석 (Shin Dol-seok)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"바위",
      "비고(용도/특징)": "거대 도끼"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_0_variant_0_타락한_사또_(Magistrate)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_0_variant_1_타락한_사또_(Magistrate)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_0_variant_2_타락한_사또_(Magistrate)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_0_variant_3_타락한_사또_(Magistrate)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_0_variant_4_타락한_사또_(Magistrate)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_1_variant_0_타락한_사또_(Magistrate)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_1_variant_1_타락한_사또_(Magistrate)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_1_variant_2_타락한_사또_(Magistrate)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_1_variant_3_타락한_사또_(Magistrate)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_1_variant_4_타락한_사또_(Magistrate)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_2_variant_0_타락한_사또_(Magistrate)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_2_variant_1_타락한_사또_(Magistrate)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_2_variant_2_타락한_사또_(Magistrate)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_2_variant_3_타락한_사또_(Magistrate)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_2_variant_4_타락한_사또_(Magistrate)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_3_variant_0_타락한_사또_(Magistrate)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_3_variant_1_타락한_사또_(Magistrate)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_3_variant_2_타락한_사또_(Magistrate)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_3_variant_3_타락한_사또_(Magistrate)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_3_variant_4_타락한_사또_(Magistrate)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_4_variant_0_타락한_사또_(Magistrate)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_4_variant_1_타락한_사또_(Magistrate)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_4_variant_2_타락한_사또_(Magistrate)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_4_variant_3_타락한_사또_(Magistrate)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_4_variant_4_타락한_사또_(Magistrate)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_5_variant_0_타락한_사또_(Magistrate)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_5_variant_1_타락한_사또_(Magistrate)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_5_variant_2_타락한_사또_(Magistrate)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_5_variant_3_타락한_사또_(Magistrate)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_5_variant_4_타락한_사또_(Magistrate)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_6_variant_0_타락한_사또_(Magistrate)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_6_variant_1_타락한_사또_(Magistrate)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_6_variant_2_타락한_사또_(Magistrate)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_6_variant_3_타락한_사또_(Magistrate)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_061_style_6_variant_4_타락한_사또_(Magistrate)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "061",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 사또 (Magistrate)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"탐욕스러운 배",
      "비고(용도/특징)": "엽전 꾸러미"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_0_variant_0_신비로운_심마니",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_0_variant_1_신비로운_심마니",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_0_variant_2_신비로운_심마니",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_0_variant_3_신비로운_심마니",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_0_variant_4_신비로운_심마니",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_1_variant_0_신비로운_심마니",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_1_variant_1_신비로운_심마니",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_1_variant_2_신비로운_심마니",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_1_variant_3_신비로운_심마니",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_1_variant_4_신비로운_심마니",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_2_variant_0_신비로운_심마니",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_2_variant_1_신비로운_심마니",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_2_variant_2_신비로운_심마니",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_2_variant_3_신비로운_심마니",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_2_variant_4_신비로운_심마니",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_3_variant_0_신비로운_심마니",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_3_variant_1_신비로운_심마니",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_3_variant_2_신비로운_심마니",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_3_variant_3_신비로운_심마니",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_3_variant_4_신비로운_심마니",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_4_variant_0_신비로운_심마니",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_4_variant_1_신비로운_심마니",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_4_variant_2_신비로운_심마니",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_4_variant_3_신비로운_심마니",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_4_variant_4_신비로운_심마니",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_5_variant_0_신비로운_심마니",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_5_variant_1_신비로운_심마니",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_5_variant_2_신비로운_심마니",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_5_variant_3_신비로운_심마니",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_5_variant_4_신비로운_심마니",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_6_variant_0_신비로운_심마니",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_6_variant_1_신비로운_심마니",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_6_variant_2_신비로운_심마니",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_6_variant_3_신비로운_심마니",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_062_style_6_variant_4_신비로운_심마니",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "062",
      "카테고리": "캐릭터",
      "이름(명칭)": "신비로운 심마니",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"이끼 낀 도포",
      "비고(용도/특징)": "곡괭이"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_0_variant_0_눈먼_소리꾼",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_0_variant_1_눈먼_소리꾼",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_0_variant_2_눈먼_소리꾼",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_0_variant_3_눈먼_소리꾼",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_0_variant_4_눈먼_소리꾼",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_1_variant_0_눈먼_소리꾼",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_1_variant_1_눈먼_소리꾼",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_1_variant_2_눈먼_소리꾼",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_1_variant_3_눈먼_소리꾼",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_1_variant_4_눈먼_소리꾼",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_2_variant_0_눈먼_소리꾼",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_2_variant_1_눈먼_소리꾼",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_2_variant_2_눈먼_소리꾼",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_2_variant_3_눈먼_소리꾼",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_2_variant_4_눈먼_소리꾼",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_3_variant_0_눈먼_소리꾼",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_3_variant_1_눈먼_소리꾼",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_3_variant_2_눈먼_소리꾼",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_3_variant_3_눈먼_소리꾼",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_3_variant_4_눈먼_소리꾼",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_4_variant_0_눈먼_소리꾼",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_4_variant_1_눈먼_소리꾼",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_4_variant_2_눈먼_소리꾼",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_4_variant_3_눈먼_소리꾼",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_4_variant_4_눈먼_소리꾼",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_5_variant_0_눈먼_소리꾼",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_5_variant_1_눈먼_소리꾼",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_5_variant_2_눈먼_소리꾼",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_5_variant_3_눈먼_소리꾼",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_5_variant_4_눈먼_소리꾼",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_6_variant_0_눈먼_소리꾼",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_6_variant_1_눈먼_소리꾼",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_6_variant_2_눈먼_소리꾼",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_6_variant_3_눈먼_소리꾼",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_063_style_6_variant_4_눈먼_소리꾼",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "063",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 소리꾼",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"고수(북)",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_0_variant_0_마고할미_(Mago)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_0_variant_1_마고할미_(Mago)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_0_variant_2_마고할미_(Mago)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_0_variant_3_마고할미_(Mago)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_0_variant_4_마고할미_(Mago)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_1_variant_0_마고할미_(Mago)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_1_variant_1_마고할미_(Mago)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_1_variant_2_마고할미_(Mago)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_1_variant_3_마고할미_(Mago)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_1_variant_4_마고할미_(Mago)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_2_variant_0_마고할미_(Mago)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_2_variant_1_마고할미_(Mago)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_2_variant_2_마고할미_(Mago)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_2_variant_3_마고할미_(Mago)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_2_variant_4_마고할미_(Mago)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_3_variant_0_마고할미_(Mago)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_3_variant_1_마고할미_(Mago)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_3_variant_2_마고할미_(Mago)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_3_variant_3_마고할미_(Mago)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_3_variant_4_마고할미_(Mago)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_4_variant_0_마고할미_(Mago)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_4_variant_1_마고할미_(Mago)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_4_variant_2_마고할미_(Mago)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_4_variant_3_마고할미_(Mago)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_4_variant_4_마고할미_(Mago)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_5_variant_0_마고할미_(Mago)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_5_variant_1_마고할미_(Mago)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_5_variant_2_마고할미_(Mago)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_5_variant_3_마고할미_(Mago)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_5_variant_4_마고할미_(Mago)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_6_variant_0_마고할미_(Mago)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_6_variant_1_마고할미_(Mago)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_6_variant_2_마고할미_(Mago)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_6_variant_3_마고할미_(Mago)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_064_style_6_variant_4_마고할미_(Mago)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "064",
      "카테고리": "캐릭터",
      "이름(명칭)": "마고할미 (Mago)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"거인",
      "비고(용도/특징)": "흙"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_0_variant_0_나무꾼_(Woodcutter)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_0_variant_1_나무꾼_(Woodcutter)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_0_variant_2_나무꾼_(Woodcutter)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_0_variant_3_나무꾼_(Woodcutter)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_0_variant_4_나무꾼_(Woodcutter)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_1_variant_0_나무꾼_(Woodcutter)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_1_variant_1_나무꾼_(Woodcutter)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_1_variant_2_나무꾼_(Woodcutter)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_1_variant_3_나무꾼_(Woodcutter)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_1_variant_4_나무꾼_(Woodcutter)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_2_variant_0_나무꾼_(Woodcutter)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_2_variant_1_나무꾼_(Woodcutter)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_2_variant_2_나무꾼_(Woodcutter)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_2_variant_3_나무꾼_(Woodcutter)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_2_variant_4_나무꾼_(Woodcutter)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_3_variant_0_나무꾼_(Woodcutter)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_3_variant_1_나무꾼_(Woodcutter)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_3_variant_2_나무꾼_(Woodcutter)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_3_variant_3_나무꾼_(Woodcutter)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_3_variant_4_나무꾼_(Woodcutter)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_4_variant_0_나무꾼_(Woodcutter)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_4_variant_1_나무꾼_(Woodcutter)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_4_variant_2_나무꾼_(Woodcutter)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_4_variant_3_나무꾼_(Woodcutter)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_4_variant_4_나무꾼_(Woodcutter)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_5_variant_0_나무꾼_(Woodcutter)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_5_variant_1_나무꾼_(Woodcutter)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_5_variant_2_나무꾼_(Woodcutter)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_5_variant_3_나무꾼_(Woodcutter)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_5_variant_4_나무꾼_(Woodcutter)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_6_variant_0_나무꾼_(Woodcutter)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_6_variant_1_나무꾼_(Woodcutter)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_6_variant_2_나무꾼_(Woodcutter)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_6_variant_3_나무꾼_(Woodcutter)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_065_style_6_variant_4_나무꾼_(Woodcutter)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "065",
      "카테고리": "캐릭터",
      "이름(명칭)": "나무꾼 (Woodcutter)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"도끼",
      "비고(용도/특징)": "사슴"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_0_variant_0_콩쥐_(Kongji)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_0_variant_1_콩쥐_(Kongji)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_0_variant_2_콩쥐_(Kongji)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_0_variant_3_콩쥐_(Kongji)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_0_variant_4_콩쥐_(Kongji)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_1_variant_0_콩쥐_(Kongji)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_1_variant_1_콩쥐_(Kongji)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_1_variant_2_콩쥐_(Kongji)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_1_variant_3_콩쥐_(Kongji)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_1_variant_4_콩쥐_(Kongji)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_2_variant_0_콩쥐_(Kongji)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_2_variant_1_콩쥐_(Kongji)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_2_variant_2_콩쥐_(Kongji)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_2_variant_3_콩쥐_(Kongji)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_2_variant_4_콩쥐_(Kongji)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_3_variant_0_콩쥐_(Kongji)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_3_variant_1_콩쥐_(Kongji)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_3_variant_2_콩쥐_(Kongji)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_3_variant_3_콩쥐_(Kongji)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_3_variant_4_콩쥐_(Kongji)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_4_variant_0_콩쥐_(Kongji)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_4_variant_1_콩쥐_(Kongji)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_4_variant_2_콩쥐_(Kongji)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_4_variant_3_콩쥐_(Kongji)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_4_variant_4_콩쥐_(Kongji)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_5_variant_0_콩쥐_(Kongji)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_5_variant_1_콩쥐_(Kongji)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_5_variant_2_콩쥐_(Kongji)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_5_variant_3_콩쥐_(Kongji)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_5_variant_4_콩쥐_(Kongji)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_6_variant_0_콩쥐_(Kongji)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_6_variant_1_콩쥐_(Kongji)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_6_variant_2_콩쥐_(Kongji)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_6_variant_3_콩쥐_(Kongji)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_066_style_6_variant_4_콩쥐_(Kongji)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "066",
      "카테고리": "캐릭터",
      "이름(명칭)": "콩쥐 (Kongji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"두꺼비",
      "비고(용도/특징)": "깨진 항아리"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_0_variant_0_팥쥐_(Patji)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_0_variant_1_팥쥐_(Patji)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_0_variant_2_팥쥐_(Patji)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_0_variant_3_팥쥐_(Patji)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_0_variant_4_팥쥐_(Patji)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_1_variant_0_팥쥐_(Patji)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_1_variant_1_팥쥐_(Patji)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_1_variant_2_팥쥐_(Patji)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_1_variant_3_팥쥐_(Patji)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_1_variant_4_팥쥐_(Patji)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_2_variant_0_팥쥐_(Patji)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_2_variant_1_팥쥐_(Patji)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_2_variant_2_팥쥐_(Patji)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_2_variant_3_팥쥐_(Patji)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_2_variant_4_팥쥐_(Patji)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_3_variant_0_팥쥐_(Patji)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_3_variant_1_팥쥐_(Patji)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_3_variant_2_팥쥐_(Patji)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_3_variant_3_팥쥐_(Patji)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_3_variant_4_팥쥐_(Patji)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_4_variant_0_팥쥐_(Patji)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_4_variant_1_팥쥐_(Patji)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_4_variant_2_팥쥐_(Patji)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_4_variant_3_팥쥐_(Patji)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_4_variant_4_팥쥐_(Patji)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_5_variant_0_팥쥐_(Patji)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_5_variant_1_팥쥐_(Patji)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_5_variant_2_팥쥐_(Patji)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_5_variant_3_팥쥐_(Patji)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_5_variant_4_팥쥐_(Patji)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_6_variant_0_팥쥐_(Patji)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_6_variant_1_팥쥐_(Patji)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_6_variant_2_팥쥐_(Patji)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_6_variant_3_팥쥐_(Patji)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_067_style_6_variant_4_팥쥐_(Patji)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "067",
      "카테고리": "캐릭터",
      "이름(명칭)": "팥쥐 (Patji)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"팥 쥐",
      "비고(용도/특징)": "질투의 거울"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_0_variant_0_김덕령_장군",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_0_variant_1_김덕령_장군",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_0_variant_2_김덕령_장군",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_0_variant_3_김덕령_장군",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_0_variant_4_김덕령_장군",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_1_variant_0_김덕령_장군",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_1_variant_1_김덕령_장군",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_1_variant_2_김덕령_장군",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_1_variant_3_김덕령_장군",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_1_variant_4_김덕령_장군",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_2_variant_0_김덕령_장군",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_2_variant_1_김덕령_장군",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_2_variant_2_김덕령_장군",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_2_variant_3_김덕령_장군",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_2_variant_4_김덕령_장군",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_3_variant_0_김덕령_장군",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_3_variant_1_김덕령_장군",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_3_variant_2_김덕령_장군",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_3_variant_3_김덕령_장군",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_3_variant_4_김덕령_장군",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_4_variant_0_김덕령_장군",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_4_variant_1_김덕령_장군",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_4_variant_2_김덕령_장군",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_4_variant_3_김덕령_장군",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_4_variant_4_김덕령_장군",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_5_variant_0_김덕령_장군",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_5_variant_1_김덕령_장군",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_5_variant_2_김덕령_장군",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_5_variant_3_김덕령_장군",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_5_variant_4_김덕령_장군",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_6_variant_0_김덕령_장군",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_6_variant_1_김덕령_장군",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_6_variant_2_김덕령_장군",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_6_variant_3_김덕령_장군",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_068_style_6_variant_4_김덕령_장군",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "068",
      "카테고리": "캐릭터",
      "이름(명칭)": "김덕령 장군",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 갑옷",
      "비고(용도/특징)": "철퇴"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_0_variant_0_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_0_variant_1_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_0_variant_2_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_0_variant_3_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_0_variant_4_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_1_variant_0_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_1_variant_1_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_1_variant_2_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_1_variant_3_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_1_variant_4_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_2_variant_0_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_2_variant_1_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_2_variant_2_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_2_variant_3_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_2_variant_4_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_3_variant_0_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_3_variant_1_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_3_variant_2_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_3_variant_3_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_3_variant_4_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_4_variant_0_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_4_variant_1_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_4_variant_2_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_4_variant_3_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_4_variant_4_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_5_variant_0_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_5_variant_1_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_5_variant_2_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_5_variant_3_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_5_variant_4_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_6_variant_0_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_6_variant_1_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_6_variant_2_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_6_variant_3_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_069_style_6_variant_4_성삼문_(Seong_Sam-mun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "069",
      "카테고리": "캐릭터",
      "이름(명칭)": "성삼문 (Seong Sam-mun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"피 묻은 붓",
      "비고(용도/특징)": "쇠칼"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_0_variant_0_김시습_(Kim_Si-seup)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_0_variant_1_김시습_(Kim_Si-seup)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_0_variant_2_김시습_(Kim_Si-seup)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_0_variant_3_김시습_(Kim_Si-seup)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_0_variant_4_김시습_(Kim_Si-seup)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_1_variant_0_김시습_(Kim_Si-seup)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_1_variant_1_김시습_(Kim_Si-seup)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_1_variant_2_김시습_(Kim_Si-seup)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_1_variant_3_김시습_(Kim_Si-seup)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_1_variant_4_김시습_(Kim_Si-seup)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_2_variant_0_김시습_(Kim_Si-seup)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_2_variant_1_김시습_(Kim_Si-seup)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_2_variant_2_김시습_(Kim_Si-seup)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_2_variant_3_김시습_(Kim_Si-seup)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_2_variant_4_김시습_(Kim_Si-seup)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_3_variant_0_김시습_(Kim_Si-seup)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_3_variant_1_김시습_(Kim_Si-seup)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_3_variant_2_김시습_(Kim_Si-seup)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_3_variant_3_김시습_(Kim_Si-seup)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_3_variant_4_김시습_(Kim_Si-seup)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_4_variant_0_김시습_(Kim_Si-seup)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_4_variant_1_김시습_(Kim_Si-seup)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_4_variant_2_김시습_(Kim_Si-seup)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_4_variant_3_김시습_(Kim_Si-seup)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_4_variant_4_김시습_(Kim_Si-seup)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_5_variant_0_김시습_(Kim_Si-seup)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_5_variant_1_김시습_(Kim_Si-seup)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_5_variant_2_김시습_(Kim_Si-seup)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_5_variant_3_김시습_(Kim_Si-seup)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_5_variant_4_김시습_(Kim_Si-seup)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_6_variant_0_김시습_(Kim_Si-seup)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_6_variant_1_김시습_(Kim_Si-seup)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_6_variant_2_김시습_(Kim_Si-seup)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_6_variant_3_김시습_(Kim_Si-seup)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_070_style_6_variant_4_김시습_(Kim_Si-seup)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "070",
      "카테고리": "캐릭터",
      "이름(명칭)": "김시습 (Kim Si-seup)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"방랑 도포",
      "비고(용도/특징)": "괴담집"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_0_variant_0_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_0_variant_1_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_0_variant_2_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_0_variant_3_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_0_variant_4_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_1_variant_0_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_1_variant_1_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_1_variant_2_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_1_variant_3_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_1_variant_4_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_2_variant_0_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_2_variant_1_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_2_variant_2_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_2_variant_3_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_2_variant_4_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_3_variant_0_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_3_variant_1_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_3_variant_2_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_3_variant_3_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_3_variant_4_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_4_variant_0_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_4_variant_1_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_4_variant_2_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_4_variant_3_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_4_variant_4_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_5_variant_0_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_5_variant_1_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_5_variant_2_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_5_variant_3_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_5_variant_4_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_6_variant_0_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_6_variant_1_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_6_variant_2_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_6_variant_3_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_071_style_6_variant_4_박팽년_(Bak_Paeng-nyeon)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "071",
      "카테고리": "캐릭터",
      "이름(명칭)": "박팽년 (Bak Paeng-nyeon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"인장",
      "비고(용도/특징)": "두루마리"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_0_variant_0_오성과_한음",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_0_variant_1_오성과_한음",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_0_variant_2_오성과_한음",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_0_variant_3_오성과_한음",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_0_variant_4_오성과_한음",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_1_variant_0_오성과_한음",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_1_variant_1_오성과_한음",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_1_variant_2_오성과_한음",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_1_variant_3_오성과_한음",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_1_variant_4_오성과_한음",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_2_variant_0_오성과_한음",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_2_variant_1_오성과_한음",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_2_variant_2_오성과_한음",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_2_variant_3_오성과_한음",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_2_variant_4_오성과_한음",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_3_variant_0_오성과_한음",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_3_variant_1_오성과_한음",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_3_variant_2_오성과_한음",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_3_variant_3_오성과_한음",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_3_variant_4_오성과_한음",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_4_variant_0_오성과_한음",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_4_variant_1_오성과_한음",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_4_variant_2_오성과_한음",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_4_variant_3_오성과_한음",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_4_variant_4_오성과_한음",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_5_variant_0_오성과_한음",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_5_variant_1_오성과_한음",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_5_variant_2_오성과_한음",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_5_variant_3_오성과_한음",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_5_variant_4_오성과_한음",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_6_variant_0_오성과_한음",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_6_variant_1_오성과_한음",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_6_variant_2_오성과_한음",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_6_variant_3_오성과_한음",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_072_style_6_variant_4_오성과_한음",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "072",
      "카테고리": "캐릭터",
      "이름(명칭)": "오성과 한음",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"감나무",
      "비고(용도/특징)": "장난기"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_0_variant_0_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_0_variant_1_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_0_variant_2_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_0_variant_3_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_0_variant_4_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_1_variant_0_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_1_variant_1_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_1_variant_2_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_1_variant_3_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_1_variant_4_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_2_variant_0_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_2_variant_1_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_2_variant_2_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_2_variant_3_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_2_variant_4_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_3_variant_0_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_3_variant_1_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_3_variant_2_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_3_variant_3_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_3_variant_4_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_4_variant_0_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_4_variant_1_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_4_variant_2_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_4_variant_3_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_4_variant_4_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_5_variant_0_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_5_variant_1_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_5_variant_2_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_5_variant_3_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_5_variant_4_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_6_variant_0_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_6_variant_1_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_6_variant_2_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_6_variant_3_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_073_style_6_variant_4_곽재우_(Gwak_Jae-u)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "073",
      "카테고리": "캐릭터",
      "이름(명칭)": "곽재우 (Gwak Jae-u)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"붉은 옷(천강홍의)",
      "비고(용도/특징)": "백마"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_0_variant_0_사명대사_(Samyeong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_0_variant_1_사명대사_(Samyeong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_0_variant_2_사명대사_(Samyeong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_0_variant_3_사명대사_(Samyeong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_0_variant_4_사명대사_(Samyeong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_1_variant_0_사명대사_(Samyeong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_1_variant_1_사명대사_(Samyeong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_1_variant_2_사명대사_(Samyeong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_1_variant_3_사명대사_(Samyeong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_1_variant_4_사명대사_(Samyeong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_2_variant_0_사명대사_(Samyeong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_2_variant_1_사명대사_(Samyeong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_2_variant_2_사명대사_(Samyeong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_2_variant_3_사명대사_(Samyeong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_2_variant_4_사명대사_(Samyeong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_3_variant_0_사명대사_(Samyeong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_3_variant_1_사명대사_(Samyeong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_3_variant_2_사명대사_(Samyeong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_3_variant_3_사명대사_(Samyeong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_3_variant_4_사명대사_(Samyeong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_4_variant_0_사명대사_(Samyeong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_4_variant_1_사명대사_(Samyeong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_4_variant_2_사명대사_(Samyeong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_4_variant_3_사명대사_(Samyeong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_4_variant_4_사명대사_(Samyeong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_5_variant_0_사명대사_(Samyeong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_5_variant_1_사명대사_(Samyeong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_5_variant_2_사명대사_(Samyeong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_5_variant_3_사명대사_(Samyeong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_5_variant_4_사명대사_(Samyeong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_6_variant_0_사명대사_(Samyeong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_6_variant_1_사명대사_(Samyeong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_6_variant_2_사명대사_(Samyeong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_6_variant_3_사명대사_(Samyeong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_074_style_6_variant_4_사명대사_(Samyeong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "074",
      "카테고리": "캐릭터",
      "이름(명칭)": "사명대사 (Samyeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"육환장",
      "비고(용도/특징)": "염주"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_0_variant_0_서산대사_(Seosan)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_0_variant_1_서산대사_(Seosan)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_0_variant_2_서산대사_(Seosan)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_0_variant_3_서산대사_(Seosan)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_0_variant_4_서산대사_(Seosan)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_1_variant_0_서산대사_(Seosan)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_1_variant_1_서산대사_(Seosan)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_1_variant_2_서산대사_(Seosan)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_1_variant_3_서산대사_(Seosan)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_1_variant_4_서산대사_(Seosan)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_2_variant_0_서산대사_(Seosan)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_2_variant_1_서산대사_(Seosan)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_2_variant_2_서산대사_(Seosan)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_2_variant_3_서산대사_(Seosan)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_2_variant_4_서산대사_(Seosan)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_3_variant_0_서산대사_(Seosan)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_3_variant_1_서산대사_(Seosan)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_3_variant_2_서산대사_(Seosan)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_3_variant_3_서산대사_(Seosan)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_3_variant_4_서산대사_(Seosan)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_4_variant_0_서산대사_(Seosan)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_4_variant_1_서산대사_(Seosan)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_4_variant_2_서산대사_(Seosan)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_4_variant_3_서산대사_(Seosan)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_4_variant_4_서산대사_(Seosan)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_5_variant_0_서산대사_(Seosan)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_5_variant_1_서산대사_(Seosan)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_5_variant_2_서산대사_(Seosan)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_5_variant_3_서산대사_(Seosan)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_5_variant_4_서산대사_(Seosan)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_6_variant_0_서산대사_(Seosan)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_6_variant_1_서산대사_(Seosan)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_6_variant_2_서산대사_(Seosan)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_6_variant_3_서산대사_(Seosan)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_075_style_6_variant_4_서산대사_(Seosan)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "075",
      "카테고리": "캐릭터",
      "이름(명칭)": "서산대사 (Seosan)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"안개",
      "비고(용도/특징)": "지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_0_variant_0_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_0_variant_1_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_0_variant_2_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_0_variant_3_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_0_variant_4_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_1_variant_0_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_1_variant_1_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_1_variant_2_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_1_variant_3_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_1_variant_4_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_2_variant_0_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_2_variant_1_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_2_variant_2_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_2_variant_3_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_2_variant_4_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_3_variant_0_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_3_variant_1_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_3_variant_2_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_3_variant_3_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_3_variant_4_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_4_variant_0_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_4_variant_1_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_4_variant_2_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_4_variant_3_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_4_variant_4_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_5_variant_0_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_5_variant_1_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_5_variant_2_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_5_variant_3_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_5_variant_4_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_6_variant_0_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_6_variant_1_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_6_variant_2_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_6_variant_3_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_076_style_6_variant_4_허난설헌_(Heo_Nanseolheon)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "076",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌 (Heo Nanseolheon)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "붓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_0_variant_0_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_0_variant_1_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_0_variant_2_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_0_variant_3_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_0_variant_4_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_1_variant_0_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_1_variant_1_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_1_variant_2_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_1_variant_3_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_1_variant_4_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_2_variant_0_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_2_variant_1_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_2_variant_2_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_2_variant_3_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_2_variant_4_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_3_variant_0_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_3_variant_1_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_3_variant_2_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_3_variant_3_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_3_variant_4_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_4_variant_0_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_4_variant_1_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_4_variant_2_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_4_variant_3_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_4_variant_4_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_5_variant_0_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_5_variant_1_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_5_variant_2_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_5_variant_3_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_5_variant_4_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_6_variant_0_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_6_variant_1_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_6_variant_2_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_6_variant_3_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_077_style_6_variant_4_김홍도_(Kim_Hong-do)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "077",
      "카테고리": "캐릭터",
      "이름(명칭)": "김홍도 (Kim Hong-do)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"풍속화 붓",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_0_variant_0_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_0_variant_1_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_0_variant_2_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_0_variant_3_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_0_variant_4_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_1_variant_0_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_1_variant_1_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_1_variant_2_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_1_variant_3_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_1_variant_4_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_2_variant_0_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_2_variant_1_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_2_variant_2_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_2_variant_3_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_2_variant_4_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_3_variant_0_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_3_variant_1_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_3_variant_2_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_3_variant_3_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_3_variant_4_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_4_variant_0_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_4_variant_1_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_4_variant_2_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_4_variant_3_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_4_variant_4_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_5_variant_0_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_5_variant_1_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_5_variant_2_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_5_variant_3_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_5_variant_4_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_6_variant_0_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_6_variant_1_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_6_variant_2_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_6_variant_3_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_078_style_6_variant_4_신윤복_(Shin_Yun-bok)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "078",
      "카테고리": "캐릭터",
      "이름(명칭)": "신윤복 (Shin Yun-bok)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화려한 한복",
      "비고(용도/특징)": "달빛"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_0_variant_0_타락한_무녀",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_0_variant_1_타락한_무녀",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_0_variant_2_타락한_무녀",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_0_variant_3_타락한_무녀",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_0_variant_4_타락한_무녀",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_1_variant_0_타락한_무녀",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_1_variant_1_타락한_무녀",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_1_variant_2_타락한_무녀",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_1_variant_3_타락한_무녀",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_1_variant_4_타락한_무녀",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_2_variant_0_타락한_무녀",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_2_variant_1_타락한_무녀",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_2_variant_2_타락한_무녀",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_2_variant_3_타락한_무녀",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_2_variant_4_타락한_무녀",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_3_variant_0_타락한_무녀",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_3_variant_1_타락한_무녀",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_3_variant_2_타락한_무녀",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_3_variant_3_타락한_무녀",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_3_variant_4_타락한_무녀",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_4_variant_0_타락한_무녀",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_4_variant_1_타락한_무녀",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_4_variant_2_타락한_무녀",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_4_variant_3_타락한_무녀",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_4_variant_4_타락한_무녀",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_5_variant_0_타락한_무녀",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_5_variant_1_타락한_무녀",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_5_variant_2_타락한_무녀",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_5_variant_3_타락한_무녀",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_5_variant_4_타락한_무녀",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_6_variant_0_타락한_무녀",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_6_variant_1_타락한_무녀",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_6_variant_2_타락한_무녀",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_6_variant_3_타락한_무녀",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_079_style_6_variant_4_타락한_무녀",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "079",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 무녀",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"검은 방울",
      "비고(용도/특징)": "저주 부적"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_0_variant_0_아기장수_우투리",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_0_variant_1_아기장수_우투리",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_0_variant_2_아기장수_우투리",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_0_variant_3_아기장수_우투리",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_0_variant_4_아기장수_우투리",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_1_variant_0_아기장수_우투리",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_1_variant_1_아기장수_우투리",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_1_variant_2_아기장수_우투리",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_1_variant_3_아기장수_우투리",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_1_variant_4_아기장수_우투리",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_2_variant_0_아기장수_우투리",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_2_variant_1_아기장수_우투리",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_2_variant_2_아기장수_우투리",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_2_variant_3_아기장수_우투리",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_2_variant_4_아기장수_우투리",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_3_variant_0_아기장수_우투리",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_3_variant_1_아기장수_우투리",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_3_variant_2_아기장수_우투리",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_3_variant_3_아기장수_우투리",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_3_variant_4_아기장수_우투리",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_4_variant_0_아기장수_우투리",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_4_variant_1_아기장수_우투리",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_4_variant_2_아기장수_우투리",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_4_variant_3_아기장수_우투리",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_4_variant_4_아기장수_우투리",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_5_variant_0_아기장수_우투리",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_5_variant_1_아기장수_우투리",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_5_variant_2_아기장수_우투리",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_5_variant_3_아기장수_우투리",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_5_variant_4_아기장수_우투리",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_6_variant_0_아기장수_우투리",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_6_variant_1_아기장수_우투리",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_6_variant_2_아기장수_우투리",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_6_variant_3_아기장수_우투리",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_080_style_6_variant_4_아기장수_우투리",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "080",
      "카테고리": "캐릭터",
      "이름(명칭)": "아기장수 우투리",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"겨드랑이 날개",
      "비고(용도/특징)": "바위"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_0_variant_0_두두리_(Duduri)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_0_variant_1_두두리_(Duduri)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_0_variant_2_두두리_(Duduri)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_0_variant_3_두두리_(Duduri)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_0_variant_4_두두리_(Duduri)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_1_variant_0_두두리_(Duduri)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_1_variant_1_두두리_(Duduri)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_1_variant_2_두두리_(Duduri)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_1_variant_3_두두리_(Duduri)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_1_variant_4_두두리_(Duduri)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_2_variant_0_두두리_(Duduri)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_2_variant_1_두두리_(Duduri)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_2_variant_2_두두리_(Duduri)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_2_variant_3_두두리_(Duduri)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_2_variant_4_두두리_(Duduri)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_3_variant_0_두두리_(Duduri)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_3_variant_1_두두리_(Duduri)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_3_variant_2_두두리_(Duduri)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_3_variant_3_두두리_(Duduri)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_3_variant_4_두두리_(Duduri)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_4_variant_0_두두리_(Duduri)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_4_variant_1_두두리_(Duduri)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_4_variant_2_두두리_(Duduri)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_4_variant_3_두두리_(Duduri)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_4_variant_4_두두리_(Duduri)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_5_variant_0_두두리_(Duduri)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_5_variant_1_두두리_(Duduri)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_5_variant_2_두두리_(Duduri)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_5_variant_3_두두리_(Duduri)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_5_variant_4_두두리_(Duduri)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_6_variant_0_두두리_(Duduri)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_6_variant_1_두두리_(Duduri)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_6_variant_2_두두리_(Duduri)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_6_variant_3_두두리_(Duduri)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_081_style_6_variant_4_두두리_(Duduri)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "081",
      "카테고리": "캐릭터",
      "이름(명칭)": "두두리 (Duduri)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"망치",
      "비고(용도/특징)": "도깨비불"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_0_variant_0_치우천왕_(Chiyuu)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_0_variant_1_치우천왕_(Chiyuu)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_0_variant_2_치우천왕_(Chiyuu)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_0_variant_3_치우천왕_(Chiyuu)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_0_variant_4_치우천왕_(Chiyuu)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_1_variant_0_치우천왕_(Chiyuu)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_1_variant_1_치우천왕_(Chiyuu)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_1_variant_2_치우천왕_(Chiyuu)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_1_variant_3_치우천왕_(Chiyuu)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_1_variant_4_치우천왕_(Chiyuu)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_2_variant_0_치우천왕_(Chiyuu)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_2_variant_1_치우천왕_(Chiyuu)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_2_variant_2_치우천왕_(Chiyuu)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_2_variant_3_치우천왕_(Chiyuu)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_2_variant_4_치우천왕_(Chiyuu)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_3_variant_0_치우천왕_(Chiyuu)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_3_variant_1_치우천왕_(Chiyuu)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_3_variant_2_치우천왕_(Chiyuu)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_3_variant_3_치우천왕_(Chiyuu)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_3_variant_4_치우천왕_(Chiyuu)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_4_variant_0_치우천왕_(Chiyuu)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_4_variant_1_치우천왕_(Chiyuu)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_4_variant_2_치우천왕_(Chiyuu)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_4_variant_3_치우천왕_(Chiyuu)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_4_variant_4_치우천왕_(Chiyuu)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_5_variant_0_치우천왕_(Chiyuu)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_5_variant_1_치우천왕_(Chiyuu)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_5_variant_2_치우천왕_(Chiyuu)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_5_variant_3_치우천왕_(Chiyuu)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_5_variant_4_치우천왕_(Chiyuu)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_6_variant_0_치우천왕_(Chiyuu)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_6_variant_1_치우천왕_(Chiyuu)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_6_variant_2_치우천왕_(Chiyuu)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_6_variant_3_치우천왕_(Chiyuu)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_082_style_6_variant_4_치우천왕_(Chiyuu)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "082",
      "카테고리": "캐릭터",
      "이름(명칭)": "치우천왕 (Chiyuu)",
      "시대/배경": "신화",
      "핵심 디자인 키워드 (3개)": "\"뿔 투구",
      "비고(용도/특징)": "구리 이마"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_0_variant_0_박씨_부인",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_0_variant_1_박씨_부인",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_0_variant_2_박씨_부인",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_0_variant_3_박씨_부인",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_0_variant_4_박씨_부인",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_1_variant_0_박씨_부인",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_1_variant_1_박씨_부인",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_1_variant_2_박씨_부인",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_1_variant_3_박씨_부인",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_1_variant_4_박씨_부인",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_2_variant_0_박씨_부인",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_2_variant_1_박씨_부인",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_2_variant_2_박씨_부인",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_2_variant_3_박씨_부인",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_2_variant_4_박씨_부인",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_3_variant_0_박씨_부인",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_3_variant_1_박씨_부인",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_3_variant_2_박씨_부인",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_3_variant_3_박씨_부인",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_3_variant_4_박씨_부인",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_4_variant_0_박씨_부인",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_4_variant_1_박씨_부인",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_4_variant_2_박씨_부인",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_4_variant_3_박씨_부인",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_4_variant_4_박씨_부인",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_5_variant_0_박씨_부인",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_5_variant_1_박씨_부인",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_5_variant_2_박씨_부인",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_5_variant_3_박씨_부인",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_5_variant_4_박씨_부인",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_6_variant_0_박씨_부인",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_6_variant_1_박씨_부인",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_6_variant_2_박씨_부인",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_6_variant_3_박씨_부인",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_083_style_6_variant_4_박씨_부인",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "083",
      "카테고리": "캐릭터",
      "이름(명칭)": "박씨 부인",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"추한 가면",
      "비고(용도/특징)": "도술 부채"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_0_variant_0_강림도령_(Gangrim)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_0_variant_1_강림도령_(Gangrim)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_0_variant_2_강림도령_(Gangrim)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_0_variant_3_강림도령_(Gangrim)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_0_variant_4_강림도령_(Gangrim)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_1_variant_0_강림도령_(Gangrim)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_1_variant_1_강림도령_(Gangrim)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_1_variant_2_강림도령_(Gangrim)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_1_variant_3_강림도령_(Gangrim)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_1_variant_4_강림도령_(Gangrim)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_2_variant_0_강림도령_(Gangrim)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_2_variant_1_강림도령_(Gangrim)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_2_variant_2_강림도령_(Gangrim)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_2_variant_3_강림도령_(Gangrim)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_2_variant_4_강림도령_(Gangrim)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_3_variant_0_강림도령_(Gangrim)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_3_variant_1_강림도령_(Gangrim)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_3_variant_2_강림도령_(Gangrim)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_3_variant_3_강림도령_(Gangrim)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_3_variant_4_강림도령_(Gangrim)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_4_variant_0_강림도령_(Gangrim)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_4_variant_1_강림도령_(Gangrim)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_4_variant_2_강림도령_(Gangrim)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_4_variant_3_강림도령_(Gangrim)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_4_variant_4_강림도령_(Gangrim)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_5_variant_0_강림도령_(Gangrim)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_5_variant_1_강림도령_(Gangrim)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_5_variant_2_강림도령_(Gangrim)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_5_variant_3_강림도령_(Gangrim)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_5_variant_4_강림도령_(Gangrim)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_6_variant_0_강림도령_(Gangrim)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_6_variant_1_강림도령_(Gangrim)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_6_variant_2_강림도령_(Gangrim)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_6_variant_3_강림도령_(Gangrim)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_084_style_6_variant_4_강림도령_(Gangrim)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "084",
      "카테고리": "캐릭터",
      "이름(명칭)": "강림도령 (Gangrim)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 관복",
      "비고(용도/특징)": "사인검"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_0_variant_0_해원맥_(Haewonmaek)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_0_variant_1_해원맥_(Haewonmaek)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_0_variant_2_해원맥_(Haewonmaek)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_0_variant_3_해원맥_(Haewonmaek)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_0_variant_4_해원맥_(Haewonmaek)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_1_variant_0_해원맥_(Haewonmaek)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_1_variant_1_해원맥_(Haewonmaek)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_1_variant_2_해원맥_(Haewonmaek)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_1_variant_3_해원맥_(Haewonmaek)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_1_variant_4_해원맥_(Haewonmaek)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_2_variant_0_해원맥_(Haewonmaek)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_2_variant_1_해원맥_(Haewonmaek)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_2_variant_2_해원맥_(Haewonmaek)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_2_variant_3_해원맥_(Haewonmaek)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_2_variant_4_해원맥_(Haewonmaek)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_3_variant_0_해원맥_(Haewonmaek)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_3_variant_1_해원맥_(Haewonmaek)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_3_variant_2_해원맥_(Haewonmaek)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_3_variant_3_해원맥_(Haewonmaek)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_3_variant_4_해원맥_(Haewonmaek)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_4_variant_0_해원맥_(Haewonmaek)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_4_variant_1_해원맥_(Haewonmaek)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_4_variant_2_해원맥_(Haewonmaek)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_4_variant_3_해원맥_(Haewonmaek)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_4_variant_4_해원맥_(Haewonmaek)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_5_variant_0_해원맥_(Haewonmaek)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_5_variant_1_해원맥_(Haewonmaek)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_5_variant_2_해원맥_(Haewonmaek)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_5_variant_3_해원맥_(Haewonmaek)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_5_variant_4_해원맥_(Haewonmaek)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_6_variant_0_해원맥_(Haewonmaek)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_6_variant_1_해원맥_(Haewonmaek)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_6_variant_2_해원맥_(Haewonmaek)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_6_variant_3_해원맥_(Haewonmaek)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_085_style_6_variant_4_해원맥_(Haewonmaek)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "085",
      "카테고리": "캐릭터",
      "이름(명칭)": "해원맥 (Haewonmaek)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"거대 창",
      "비고(용도/특징)": "강인한 신체"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_0_variant_0_덕춘_(Deok-chun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_0_variant_1_덕춘_(Deok-chun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_0_variant_2_덕춘_(Deok-chun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_0_variant_3_덕춘_(Deok-chun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_0_variant_4_덕춘_(Deok-chun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_1_variant_0_덕춘_(Deok-chun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_1_variant_1_덕춘_(Deok-chun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_1_variant_2_덕춘_(Deok-chun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_1_variant_3_덕춘_(Deok-chun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_1_variant_4_덕춘_(Deok-chun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_2_variant_0_덕춘_(Deok-chun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_2_variant_1_덕춘_(Deok-chun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_2_variant_2_덕춘_(Deok-chun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_2_variant_3_덕춘_(Deok-chun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_2_variant_4_덕춘_(Deok-chun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_3_variant_0_덕춘_(Deok-chun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_3_variant_1_덕춘_(Deok-chun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_3_variant_2_덕춘_(Deok-chun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_3_variant_3_덕춘_(Deok-chun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_3_variant_4_덕춘_(Deok-chun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_4_variant_0_덕춘_(Deok-chun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_4_variant_1_덕춘_(Deok-chun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_4_variant_2_덕춘_(Deok-chun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_4_variant_3_덕춘_(Deok-chun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_4_variant_4_덕춘_(Deok-chun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_5_variant_0_덕춘_(Deok-chun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_5_variant_1_덕춘_(Deok-chun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_5_variant_2_덕춘_(Deok-chun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_5_variant_3_덕춘_(Deok-chun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_5_variant_4_덕춘_(Deok-chun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_6_variant_0_덕춘_(Deok-chun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_6_variant_1_덕춘_(Deok-chun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_6_variant_2_덕춘_(Deok-chun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_6_variant_3_덕춘_(Deok-chun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_086_style_6_variant_4_덕춘_(Deok-chun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "086",
      "카테고리": "캐릭터",
      "이름(명칭)": "덕춘 (Deok-chun)",
      "시대/배경": "설화/명부",
      "핵심 디자인 키워드 (3개)": "\"붉은 주머니",
      "비고(용도/특징)": "따뜻한 안광"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_0_variant_0_백결_선생",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_0_variant_1_백결_선생",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_0_variant_2_백결_선생",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_0_variant_3_백결_선생",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_0_variant_4_백결_선생",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_1_variant_0_백결_선생",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_1_variant_1_백결_선생",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_1_variant_2_백결_선생",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_1_variant_3_백결_선생",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_1_variant_4_백결_선생",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_2_variant_0_백결_선생",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_2_variant_1_백결_선생",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_2_variant_2_백결_선생",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_2_variant_3_백결_선생",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_2_variant_4_백결_선생",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_3_variant_0_백결_선생",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_3_variant_1_백결_선생",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_3_variant_2_백결_선생",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_3_variant_3_백결_선생",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_3_variant_4_백결_선생",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_4_variant_0_백결_선생",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_4_variant_1_백결_선생",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_4_variant_2_백결_선생",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_4_variant_3_백결_선생",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_4_variant_4_백결_선생",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_5_variant_0_백결_선생",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_5_variant_1_백결_선생",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_5_variant_2_백결_선생",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_5_variant_3_백결_선생",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_5_variant_4_백결_선생",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_6_variant_0_백결_선생",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_6_variant_1_백결_선생",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_6_variant_2_백결_선생",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_6_variant_3_백결_선생",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_087_style_6_variant_4_백결_선생",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "087",
      "카테고리": "캐릭터",
      "이름(명칭)": "백결 선생",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"낡은 거문고",
      "비고(용도/특징)": "떡방아 소리"
    },
    "keywords": []
  },
  {
    "name": "character_088_style_0_variant_0_솔거_(Sol-geo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_0_variant_1_솔거_(Sol-geo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_0_variant_2_솔거_(Sol-geo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_0_variant_3_솔거_(Sol-geo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_0_variant_4_솔거_(Sol-geo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_1_variant_0_솔거_(Sol-geo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_1_variant_1_솔거_(Sol-geo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_1_variant_2_솔거_(Sol-geo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_1_variant_3_솔거_(Sol-geo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_1_variant_4_솔거_(Sol-geo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_2_variant_0_솔거_(Sol-geo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_2_variant_1_솔거_(Sol-geo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_2_variant_2_솔거_(Sol-geo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_2_variant_3_솔거_(Sol-geo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_2_variant_4_솔거_(Sol-geo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_3_variant_0_솔거_(Sol-geo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_3_variant_1_솔거_(Sol-geo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_3_variant_2_솔거_(Sol-geo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_3_variant_3_솔거_(Sol-geo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_3_variant_4_솔거_(Sol-geo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_4_variant_0_솔거_(Sol-geo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_4_variant_1_솔거_(Sol-geo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_4_variant_2_솔거_(Sol-geo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_4_variant_3_솔거_(Sol-geo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_4_variant_4_솔거_(Sol-geo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_5_variant_0_솔거_(Sol-geo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_5_variant_1_솔거_(Sol-geo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_5_variant_2_솔거_(Sol-geo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_5_variant_3_솔거_(Sol-geo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_5_variant_4_솔거_(Sol-geo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_6_variant_0_솔거_(Sol-geo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_6_variant_1_솔거_(Sol-geo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_6_variant_2_솔거_(Sol-geo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_6_variant_3_솔거_(Sol-geo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_088_style_6_variant_4_솔거_(Sol-geo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "088",
      "카테고리": "캐릭터",
      "이름(명칭)": "솔거 (Sol-geo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"소나무 그림",
      "비고(용도/특징)": "극사실주의 붓\""
    },
    "keywords": []
  },
  {
    "name": "character_089_style_0_variant_0_이차돈_(Ichadon)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_0_variant_1_이차돈_(Ichadon)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_0_variant_2_이차돈_(Ichadon)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_0_variant_3_이차돈_(Ichadon)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_0_variant_4_이차돈_(Ichadon)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_1_variant_0_이차돈_(Ichadon)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_1_variant_1_이차돈_(Ichadon)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_1_variant_2_이차돈_(Ichadon)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_1_variant_3_이차돈_(Ichadon)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_1_variant_4_이차돈_(Ichadon)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_2_variant_0_이차돈_(Ichadon)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_2_variant_1_이차돈_(Ichadon)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_2_variant_2_이차돈_(Ichadon)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_2_variant_3_이차돈_(Ichadon)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_2_variant_4_이차돈_(Ichadon)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_3_variant_0_이차돈_(Ichadon)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_3_variant_1_이차돈_(Ichadon)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_3_variant_2_이차돈_(Ichadon)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_3_variant_3_이차돈_(Ichadon)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_3_variant_4_이차돈_(Ichadon)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_4_variant_0_이차돈_(Ichadon)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_4_variant_1_이차돈_(Ichadon)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_4_variant_2_이차돈_(Ichadon)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_4_variant_3_이차돈_(Ichadon)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_4_variant_4_이차돈_(Ichadon)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_5_variant_0_이차돈_(Ichadon)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_5_variant_1_이차돈_(Ichadon)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_5_variant_2_이차돈_(Ichadon)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_5_variant_3_이차돈_(Ichadon)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_5_variant_4_이차돈_(Ichadon)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_6_variant_0_이차돈_(Ichadon)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_6_variant_1_이차돈_(Ichadon)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_6_variant_2_이차돈_(Ichadon)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_6_variant_3_이차돈_(Ichadon)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_089_style_6_variant_4_이차돈_(Ichadon)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "089",
      "카테고리": "캐릭터",
      "이름(명칭)": "이차돈 (Ichadon)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"흰 피",
      "비고(용도/특징)": "꽃비"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_0_variant_0_관창_(Gwanchang)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_0_variant_1_관창_(Gwanchang)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_0_variant_2_관창_(Gwanchang)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_0_variant_3_관창_(Gwanchang)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_0_variant_4_관창_(Gwanchang)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_1_variant_0_관창_(Gwanchang)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_1_variant_1_관창_(Gwanchang)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_1_variant_2_관창_(Gwanchang)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_1_variant_3_관창_(Gwanchang)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_1_variant_4_관창_(Gwanchang)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_2_variant_0_관창_(Gwanchang)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_2_variant_1_관창_(Gwanchang)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_2_variant_2_관창_(Gwanchang)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_2_variant_3_관창_(Gwanchang)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_2_variant_4_관창_(Gwanchang)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_3_variant_0_관창_(Gwanchang)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_3_variant_1_관창_(Gwanchang)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_3_variant_2_관창_(Gwanchang)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_3_variant_3_관창_(Gwanchang)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_3_variant_4_관창_(Gwanchang)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_4_variant_0_관창_(Gwanchang)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_4_variant_1_관창_(Gwanchang)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_4_variant_2_관창_(Gwanchang)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_4_variant_3_관창_(Gwanchang)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_4_variant_4_관창_(Gwanchang)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_5_variant_0_관창_(Gwanchang)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_5_variant_1_관창_(Gwanchang)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_5_variant_2_관창_(Gwanchang)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_5_variant_3_관창_(Gwanchang)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_5_variant_4_관창_(Gwanchang)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_6_variant_0_관창_(Gwanchang)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_6_variant_1_관창_(Gwanchang)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_6_variant_2_관창_(Gwanchang)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_6_variant_3_관창_(Gwanchang)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_090_style_6_variant_4_관창_(Gwanchang)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "090",
      "카테고리": "캐릭터",
      "이름(명칭)": "관창 (Gwanchang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"어린 화랑",
      "비고(용도/특징)": "말"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_0_variant_0_사다함_(Sadaham)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_0_variant_1_사다함_(Sadaham)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_0_variant_2_사다함_(Sadaham)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_0_variant_3_사다함_(Sadaham)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_0_variant_4_사다함_(Sadaham)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_1_variant_0_사다함_(Sadaham)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_1_variant_1_사다함_(Sadaham)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_1_variant_2_사다함_(Sadaham)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_1_variant_3_사다함_(Sadaham)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_1_variant_4_사다함_(Sadaham)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_2_variant_0_사다함_(Sadaham)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_2_variant_1_사다함_(Sadaham)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_2_variant_2_사다함_(Sadaham)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_2_variant_3_사다함_(Sadaham)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_2_variant_4_사다함_(Sadaham)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_3_variant_0_사다함_(Sadaham)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_3_variant_1_사다함_(Sadaham)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_3_variant_2_사다함_(Sadaham)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_3_variant_3_사다함_(Sadaham)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_3_variant_4_사다함_(Sadaham)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_4_variant_0_사다함_(Sadaham)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_4_variant_1_사다함_(Sadaham)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_4_variant_2_사다함_(Sadaham)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_4_variant_3_사다함_(Sadaham)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_4_variant_4_사다함_(Sadaham)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_5_variant_0_사다함_(Sadaham)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_5_variant_1_사다함_(Sadaham)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_5_variant_2_사다함_(Sadaham)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_5_variant_3_사다함_(Sadaham)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_5_variant_4_사다함_(Sadaham)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_6_variant_0_사다함_(Sadaham)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_6_variant_1_사다함_(Sadaham)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_6_variant_2_사다함_(Sadaham)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_6_variant_3_사다함_(Sadaham)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_091_style_6_variant_4_사다함_(Sadaham)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "091",
      "카테고리": "캐릭터",
      "이름(명칭)": "사다함 (Sadaham)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"우정",
      "비고(용도/특징)": "화랑 무리"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_0_variant_0_연오랑_(Yeon-orang)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_0_variant_1_연오랑_(Yeon-orang)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_0_variant_2_연오랑_(Yeon-orang)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_0_variant_3_연오랑_(Yeon-orang)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_0_variant_4_연오랑_(Yeon-orang)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_1_variant_0_연오랑_(Yeon-orang)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_1_variant_1_연오랑_(Yeon-orang)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_1_variant_2_연오랑_(Yeon-orang)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_1_variant_3_연오랑_(Yeon-orang)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_1_variant_4_연오랑_(Yeon-orang)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_2_variant_0_연오랑_(Yeon-orang)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_2_variant_1_연오랑_(Yeon-orang)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_2_variant_2_연오랑_(Yeon-orang)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_2_variant_3_연오랑_(Yeon-orang)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_2_variant_4_연오랑_(Yeon-orang)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_3_variant_0_연오랑_(Yeon-orang)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_3_variant_1_연오랑_(Yeon-orang)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_3_variant_2_연오랑_(Yeon-orang)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_3_variant_3_연오랑_(Yeon-orang)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_3_variant_4_연오랑_(Yeon-orang)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_4_variant_0_연오랑_(Yeon-orang)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_4_variant_1_연오랑_(Yeon-orang)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_4_variant_2_연오랑_(Yeon-orang)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_4_variant_3_연오랑_(Yeon-orang)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_4_variant_4_연오랑_(Yeon-orang)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_5_variant_0_연오랑_(Yeon-orang)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_5_variant_1_연오랑_(Yeon-orang)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_5_variant_2_연오랑_(Yeon-orang)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_5_variant_3_연오랑_(Yeon-orang)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_5_variant_4_연오랑_(Yeon-orang)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_6_variant_0_연오랑_(Yeon-orang)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_6_variant_1_연오랑_(Yeon-orang)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_6_variant_2_연오랑_(Yeon-orang)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_6_variant_3_연오랑_(Yeon-orang)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_092_style_6_variant_4_연오랑_(Yeon-orang)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "092",
      "카테고리": "캐릭터",
      "이름(명칭)": "연오랑 (Yeon-orang)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"태양",
      "비고(용도/특징)": "바다"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_0_variant_0_세오녀_(Seo-nyeo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_0_variant_1_세오녀_(Seo-nyeo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_0_variant_2_세오녀_(Seo-nyeo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_0_variant_3_세오녀_(Seo-nyeo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_0_variant_4_세오녀_(Seo-nyeo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_1_variant_0_세오녀_(Seo-nyeo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_1_variant_1_세오녀_(Seo-nyeo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_1_variant_2_세오녀_(Seo-nyeo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_1_variant_3_세오녀_(Seo-nyeo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_1_variant_4_세오녀_(Seo-nyeo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_2_variant_0_세오녀_(Seo-nyeo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_2_variant_1_세오녀_(Seo-nyeo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_2_variant_2_세오녀_(Seo-nyeo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_2_variant_3_세오녀_(Seo-nyeo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_2_variant_4_세오녀_(Seo-nyeo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_3_variant_0_세오녀_(Seo-nyeo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_3_variant_1_세오녀_(Seo-nyeo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_3_variant_2_세오녀_(Seo-nyeo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_3_variant_3_세오녀_(Seo-nyeo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_3_variant_4_세오녀_(Seo-nyeo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_4_variant_0_세오녀_(Seo-nyeo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_4_variant_1_세오녀_(Seo-nyeo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_4_variant_2_세오녀_(Seo-nyeo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_4_variant_3_세오녀_(Seo-nyeo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_4_variant_4_세오녀_(Seo-nyeo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_5_variant_0_세오녀_(Seo-nyeo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_5_variant_1_세오녀_(Seo-nyeo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_5_variant_2_세오녀_(Seo-nyeo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_5_variant_3_세오녀_(Seo-nyeo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_5_variant_4_세오녀_(Seo-nyeo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_6_variant_0_세오녀_(Seo-nyeo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_6_variant_1_세오녀_(Seo-nyeo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_6_variant_2_세오녀_(Seo-nyeo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_6_variant_3_세오녀_(Seo-nyeo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_093_style_6_variant_4_세오녀_(Seo-nyeo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "093",
      "카테고리": "캐릭터",
      "이름(명칭)": "세오녀 (Seo-nyeo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"달",
      "비고(용도/특징)": "베틀"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_0_variant_0_단종_(Danjong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_0_variant_1_단종_(Danjong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_0_variant_2_단종_(Danjong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_0_variant_3_단종_(Danjong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_0_variant_4_단종_(Danjong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_1_variant_0_단종_(Danjong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_1_variant_1_단종_(Danjong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_1_variant_2_단종_(Danjong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_1_variant_3_단종_(Danjong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_1_variant_4_단종_(Danjong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_2_variant_0_단종_(Danjong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_2_variant_1_단종_(Danjong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_2_variant_2_단종_(Danjong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_2_variant_3_단종_(Danjong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_2_variant_4_단종_(Danjong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_3_variant_0_단종_(Danjong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_3_variant_1_단종_(Danjong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_3_variant_2_단종_(Danjong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_3_variant_3_단종_(Danjong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_3_variant_4_단종_(Danjong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_4_variant_0_단종_(Danjong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_4_variant_1_단종_(Danjong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_4_variant_2_단종_(Danjong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_4_variant_3_단종_(Danjong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_4_variant_4_단종_(Danjong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_5_variant_0_단종_(Danjong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_5_variant_1_단종_(Danjong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_5_variant_2_단종_(Danjong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_5_variant_3_단종_(Danjong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_5_variant_4_단종_(Danjong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_6_variant_0_단종_(Danjong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_6_variant_1_단종_(Danjong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_6_variant_2_단종_(Danjong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_6_variant_3_단종_(Danjong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_094_style_6_variant_4_단종_(Danjong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "094",
      "카테고리": "캐릭터",
      "이름(명칭)": "단종 (Danjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"어린 왕의 관",
      "비고(용도/특징)": "눈물"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_0_variant_0_수양대군_(Sejo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_0_variant_1_수양대군_(Sejo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_0_variant_2_수양대군_(Sejo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_0_variant_3_수양대군_(Sejo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_0_variant_4_수양대군_(Sejo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_1_variant_0_수양대군_(Sejo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_1_variant_1_수양대군_(Sejo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_1_variant_2_수양대군_(Sejo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_1_variant_3_수양대군_(Sejo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_1_variant_4_수양대군_(Sejo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_2_variant_0_수양대군_(Sejo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_2_variant_1_수양대군_(Sejo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_2_variant_2_수양대군_(Sejo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_2_variant_3_수양대군_(Sejo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_2_variant_4_수양대군_(Sejo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_3_variant_0_수양대군_(Sejo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_3_variant_1_수양대군_(Sejo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_3_variant_2_수양대군_(Sejo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_3_variant_3_수양대군_(Sejo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_3_variant_4_수양대군_(Sejo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_4_variant_0_수양대군_(Sejo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_4_variant_1_수양대군_(Sejo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_4_variant_2_수양대군_(Sejo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_4_variant_3_수양대군_(Sejo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_4_variant_4_수양대군_(Sejo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_5_variant_0_수양대군_(Sejo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_5_variant_1_수양대군_(Sejo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_5_variant_2_수양대군_(Sejo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_5_variant_3_수양대군_(Sejo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_5_variant_4_수양대군_(Sejo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_6_variant_0_수양대군_(Sejo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_6_variant_1_수양대군_(Sejo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_6_variant_2_수양대군_(Sejo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_6_variant_3_수양대군_(Sejo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_095_style_6_variant_4_수양대군_(Sejo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "095",
      "카테고리": "캐릭터",
      "이름(명칭)": "수양대군 (Sejo)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"활",
      "비고(용도/특징)": "독수리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_0_variant_0_성종_(Seongjong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_0_variant_1_성종_(Seongjong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_0_variant_2_성종_(Seongjong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_0_variant_3_성종_(Seongjong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_0_variant_4_성종_(Seongjong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_1_variant_0_성종_(Seongjong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_1_variant_1_성종_(Seongjong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_1_variant_2_성종_(Seongjong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_1_variant_3_성종_(Seongjong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_1_variant_4_성종_(Seongjong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_2_variant_0_성종_(Seongjong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_2_variant_1_성종_(Seongjong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_2_variant_2_성종_(Seongjong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_2_variant_3_성종_(Seongjong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_2_variant_4_성종_(Seongjong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_3_variant_0_성종_(Seongjong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_3_variant_1_성종_(Seongjong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_3_variant_2_성종_(Seongjong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_3_variant_3_성종_(Seongjong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_3_variant_4_성종_(Seongjong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_4_variant_0_성종_(Seongjong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_4_variant_1_성종_(Seongjong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_4_variant_2_성종_(Seongjong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_4_variant_3_성종_(Seongjong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_4_variant_4_성종_(Seongjong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_5_variant_0_성종_(Seongjong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_5_variant_1_성종_(Seongjong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_5_variant_2_성종_(Seongjong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_5_variant_3_성종_(Seongjong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_5_variant_4_성종_(Seongjong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_6_variant_0_성종_(Seongjong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_6_variant_1_성종_(Seongjong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_6_variant_2_성종_(Seongjong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_6_variant_3_성종_(Seongjong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_096_style_6_variant_4_성종_(Seongjong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "096",
      "카테고리": "캐릭터",
      "이름(명칭)": "성종 (Seongjong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"경국대전",
      "비고(용도/특징)": "피리"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_0_variant_0_연산군_(Yeonsangun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_0_variant_1_연산군_(Yeonsangun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_0_variant_2_연산군_(Yeonsangun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_0_variant_3_연산군_(Yeonsangun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_0_variant_4_연산군_(Yeonsangun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_1_variant_0_연산군_(Yeonsangun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_1_variant_1_연산군_(Yeonsangun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_1_variant_2_연산군_(Yeonsangun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_1_variant_3_연산군_(Yeonsangun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_1_variant_4_연산군_(Yeonsangun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_2_variant_0_연산군_(Yeonsangun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_2_variant_1_연산군_(Yeonsangun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_2_variant_2_연산군_(Yeonsangun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_2_variant_3_연산군_(Yeonsangun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_2_variant_4_연산군_(Yeonsangun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_3_variant_0_연산군_(Yeonsangun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_3_variant_1_연산군_(Yeonsangun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_3_variant_2_연산군_(Yeonsangun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_3_variant_3_연산군_(Yeonsangun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_3_variant_4_연산군_(Yeonsangun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_4_variant_0_연산군_(Yeonsangun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_4_variant_1_연산군_(Yeonsangun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_4_variant_2_연산군_(Yeonsangun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_4_variant_3_연산군_(Yeonsangun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_4_variant_4_연산군_(Yeonsangun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_5_variant_0_연산군_(Yeonsangun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_5_variant_1_연산군_(Yeonsangun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_5_variant_2_연산군_(Yeonsangun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_5_variant_3_연산군_(Yeonsangun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_5_variant_4_연산군_(Yeonsangun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_6_variant_0_연산군_(Yeonsangun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_6_variant_1_연산군_(Yeonsangun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_6_variant_2_연산군_(Yeonsangun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_6_variant_3_연산군_(Yeonsangun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_097_style_6_variant_4_연산군_(Yeonsangun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "097",
      "카테고리": "캐릭터",
      "이름(명칭)": "연산군 (Yeonsangun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"장미",
      "비고(용도/특징)": "가면"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_0_variant_0_광해군_(Gwanghae)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_0_variant_1_광해군_(Gwanghae)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_0_variant_2_광해군_(Gwanghae)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_0_variant_3_광해군_(Gwanghae)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_0_variant_4_광해군_(Gwanghae)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_1_variant_0_광해군_(Gwanghae)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_1_variant_1_광해군_(Gwanghae)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_1_variant_2_광해군_(Gwanghae)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_1_variant_3_광해군_(Gwanghae)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_1_variant_4_광해군_(Gwanghae)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_2_variant_0_광해군_(Gwanghae)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_2_variant_1_광해군_(Gwanghae)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_2_variant_2_광해군_(Gwanghae)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_2_variant_3_광해군_(Gwanghae)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_2_variant_4_광해군_(Gwanghae)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_3_variant_0_광해군_(Gwanghae)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_3_variant_1_광해군_(Gwanghae)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_3_variant_2_광해군_(Gwanghae)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_3_variant_3_광해군_(Gwanghae)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_3_variant_4_광해군_(Gwanghae)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_4_variant_0_광해군_(Gwanghae)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_4_variant_1_광해군_(Gwanghae)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_4_variant_2_광해군_(Gwanghae)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_4_variant_3_광해군_(Gwanghae)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_4_variant_4_광해군_(Gwanghae)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_5_variant_0_광해군_(Gwanghae)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_5_variant_1_광해군_(Gwanghae)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_5_variant_2_광해군_(Gwanghae)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_5_variant_3_광해군_(Gwanghae)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_5_variant_4_광해군_(Gwanghae)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_6_variant_0_광해군_(Gwanghae)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_6_variant_1_광해군_(Gwanghae)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_6_variant_2_광해군_(Gwanghae)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_6_variant_3_광해군_(Gwanghae)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_098_style_6_variant_4_광해군_(Gwanghae)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "098",
      "카테고리": "캐릭터",
      "이름(명칭)": "광해군 (Gwanghae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"화약",
      "비고(용도/특징)": "중립의 저울"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_0_variant_0_허난설헌의_그림자",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_0_variant_1_허난설헌의_그림자",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_0_variant_2_허난설헌의_그림자",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_0_variant_3_허난설헌의_그림자",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_0_variant_4_허난설헌의_그림자",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_1_variant_0_허난설헌의_그림자",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_1_variant_1_허난설헌의_그림자",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_1_variant_2_허난설헌의_그림자",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_1_variant_3_허난설헌의_그림자",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_1_variant_4_허난설헌의_그림자",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_2_variant_0_허난설헌의_그림자",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_2_variant_1_허난설헌의_그림자",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_2_variant_2_허난설헌의_그림자",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_2_variant_3_허난설헌의_그림자",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_2_variant_4_허난설헌의_그림자",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_3_variant_0_허난설헌의_그림자",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_3_variant_1_허난설헌의_그림자",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_3_variant_2_허난설헌의_그림자",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_3_variant_3_허난설헌의_그림자",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_3_variant_4_허난설헌의_그림자",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_4_variant_0_허난설헌의_그림자",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_4_variant_1_허난설헌의_그림자",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_4_variant_2_허난설헌의_그림자",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_4_variant_3_허난설헌의_그림자",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_4_variant_4_허난설헌의_그림자",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_5_variant_0_허난설헌의_그림자",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_5_variant_1_허난설헌의_그림자",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_5_variant_2_허난설헌의_그림자",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_5_variant_3_허난설헌의_그림자",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_5_variant_4_허난설헌의_그림자",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_6_variant_0_허난설헌의_그림자",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_6_variant_1_허난설헌의_그림자",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_6_variant_2_허난설헌의_그림자",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_6_variant_3_허난설헌의_그림자",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_099_style_6_variant_4_허난설헌의_그림자",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "099",
      "카테고리": "캐릭터",
      "이름(명칭)": "허난설헌의 그림자",
      "시대/배경": "조선/가상",
      "핵심 디자인 키워드 (3개)": "\"검은 연꽃",
      "비고(용도/특징)": "찢어진 시구"
    },
    "keywords": []
  },
  {
    "name": "character_100_style_0_variant_0_역사_아카이비스트_(Master)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_0_variant_1_역사_아카이비스트_(Master)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_0_variant_2_역사_아카이비스트_(Master)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_0_variant_3_역사_아카이비스트_(Master)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_0_variant_4_역사_아카이비스트_(Master)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_1_variant_0_역사_아카이비스트_(Master)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_1_variant_1_역사_아카이비스트_(Master)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_1_variant_2_역사_아카이비스트_(Master)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_1_variant_3_역사_아카이비스트_(Master)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_1_variant_4_역사_아카이비스트_(Master)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_2_variant_0_역사_아카이비스트_(Master)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_2_variant_1_역사_아카이비스트_(Master)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_2_variant_2_역사_아카이비스트_(Master)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_2_variant_3_역사_아카이비스트_(Master)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_2_variant_4_역사_아카이비스트_(Master)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_3_variant_0_역사_아카이비스트_(Master)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_3_variant_1_역사_아카이비스트_(Master)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_3_variant_2_역사_아카이비스트_(Master)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_3_variant_3_역사_아카이비스트_(Master)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_3_variant_4_역사_아카이비스트_(Master)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_4_variant_0_역사_아카이비스트_(Master)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_4_variant_1_역사_아카이비스트_(Master)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_4_variant_2_역사_아카이비스트_(Master)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_4_variant_3_역사_아카이비스트_(Master)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_4_variant_4_역사_아카이비스트_(Master)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_5_variant_0_역사_아카이비스트_(Master)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_5_variant_1_역사_아카이비스트_(Master)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_5_variant_2_역사_아카이비스트_(Master)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_5_variant_3_역사_아카이비스트_(Master)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_5_variant_4_역사_아카이비스트_(Master)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_6_variant_0_역사_아카이비스트_(Master)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_6_variant_1_역사_아카이비스트_(Master)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_6_variant_2_역사_아카이비스트_(Master)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_6_variant_3_역사_아카이비스트_(Master)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_100_style_6_variant_4_역사_아카이비스트_(Master)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "100",
      "카테고리": "캐릭터",
      "이름(명칭)": "역사 아카이비스트 (Master)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 서고",
      "비고(용도/특징)": "홀로그램 잉크\""
    },
    "keywords": []
  },
  {
    "name": "character_101_style_0_variant_0_효종_(Hyojong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_0_variant_1_효종_(Hyojong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_0_variant_2_효종_(Hyojong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_0_variant_3_효종_(Hyojong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_0_variant_4_효종_(Hyojong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_1_variant_0_효종_(Hyojong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_1_variant_1_효종_(Hyojong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_1_variant_2_효종_(Hyojong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_1_variant_3_효종_(Hyojong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_1_variant_4_효종_(Hyojong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_2_variant_0_효종_(Hyojong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_2_variant_1_효종_(Hyojong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_2_variant_2_효종_(Hyojong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_2_variant_3_효종_(Hyojong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_2_variant_4_효종_(Hyojong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_3_variant_0_효종_(Hyojong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_3_variant_1_효종_(Hyojong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_3_variant_2_효종_(Hyojong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_3_variant_3_효종_(Hyojong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_3_variant_4_효종_(Hyojong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_4_variant_0_효종_(Hyojong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_4_variant_1_효종_(Hyojong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_4_variant_2_효종_(Hyojong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_4_variant_3_효종_(Hyojong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_4_variant_4_효종_(Hyojong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_5_variant_0_효종_(Hyojong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_5_variant_1_효종_(Hyojong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_5_variant_2_효종_(Hyojong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_5_variant_3_효종_(Hyojong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_5_variant_4_효종_(Hyojong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_6_variant_0_효종_(Hyojong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_6_variant_1_효종_(Hyojong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_6_variant_2_효종_(Hyojong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_6_variant_3_효종_(Hyojong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_101_style_6_variant_4_효종_(Hyojong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "101",
      "카테고리": "캐릭터",
      "이름(명칭)": "효종 (Hyojong)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북벌론",
      "비고(용도/특징)": "거대 각궁"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_0_variant_0_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_0_variant_1_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_0_variant_2_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_0_variant_3_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_0_variant_4_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_1_variant_0_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_1_variant_1_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_1_variant_2_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_1_variant_3_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_1_variant_4_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_2_variant_0_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_2_variant_1_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_2_variant_2_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_2_variant_3_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_2_variant_4_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_3_variant_0_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_3_variant_1_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_3_variant_2_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_3_variant_3_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_3_variant_4_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_4_variant_0_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_4_variant_1_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_4_variant_2_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_4_variant_3_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_4_variant_4_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_5_variant_0_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_5_variant_1_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_5_variant_2_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_5_variant_3_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_5_variant_4_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_6_variant_0_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_6_variant_1_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_6_variant_2_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_6_variant_3_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_102_style_6_variant_4_명성황후_(Empress_Myeongseong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "102",
      "카테고리": "캐릭터",
      "이름(명칭)": "명성황후 (Empress Myeongseong)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"은비녀",
      "비고(용도/특징)": "외교 문서"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_0_variant_0_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_0_variant_1_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_0_variant_2_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_0_variant_3_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_0_variant_4_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_1_variant_0_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_1_variant_1_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_1_variant_2_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_1_variant_3_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_1_variant_4_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_2_variant_0_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_2_variant_1_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_2_variant_2_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_2_variant_3_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_2_variant_4_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_3_variant_0_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_3_variant_1_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_3_variant_2_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_3_variant_3_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_3_variant_4_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_4_variant_0_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_4_variant_1_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_4_variant_2_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_4_variant_3_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_4_variant_4_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_5_variant_0_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_5_variant_1_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_5_variant_2_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_5_variant_3_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_5_variant_4_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_6_variant_0_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_6_variant_1_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_6_variant_2_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_6_variant_3_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_103_style_6_variant_4_김옥균_(Kim_Ok-gyun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "103",
      "카테고리": "캐릭터",
      "이름(명칭)": "김옥균 (Kim Ok-gyun)",
      "시대/배경": "조선 말기",
      "핵심 디자인 키워드 (3개)": "\"서구식 정장",
      "비고(용도/특징)": "단도"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_0_variant_0_전우치의_스승_(Hermit)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_0_variant_1_전우치의_스승_(Hermit)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_0_variant_2_전우치의_스승_(Hermit)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_0_variant_3_전우치의_스승_(Hermit)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_0_variant_4_전우치의_스승_(Hermit)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_1_variant_0_전우치의_스승_(Hermit)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_1_variant_1_전우치의_스승_(Hermit)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_1_variant_2_전우치의_스승_(Hermit)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_1_variant_3_전우치의_스승_(Hermit)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_1_variant_4_전우치의_스승_(Hermit)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_2_variant_0_전우치의_스승_(Hermit)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_2_variant_1_전우치의_스승_(Hermit)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_2_variant_2_전우치의_스승_(Hermit)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_2_variant_3_전우치의_스승_(Hermit)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_2_variant_4_전우치의_스승_(Hermit)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_3_variant_0_전우치의_스승_(Hermit)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_3_variant_1_전우치의_스승_(Hermit)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_3_variant_2_전우치의_스승_(Hermit)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_3_variant_3_전우치의_스승_(Hermit)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_3_variant_4_전우치의_스승_(Hermit)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_4_variant_0_전우치의_스승_(Hermit)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_4_variant_1_전우치의_스승_(Hermit)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_4_variant_2_전우치의_스승_(Hermit)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_4_variant_3_전우치의_스승_(Hermit)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_4_variant_4_전우치의_스승_(Hermit)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_5_variant_0_전우치의_스승_(Hermit)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_5_variant_1_전우치의_스승_(Hermit)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_5_variant_2_전우치의_스승_(Hermit)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_5_variant_3_전우치의_스승_(Hermit)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_5_variant_4_전우치의_스승_(Hermit)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_6_variant_0_전우치의_스승_(Hermit)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_6_variant_1_전우치의_스승_(Hermit)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_6_variant_2_전우치의_스승_(Hermit)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_6_variant_3_전우치의_스승_(Hermit)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_104_style_6_variant_4_전우치의_스승_(Hermit)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "104",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치의 스승 (Hermit)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"하얀 수염",
      "비고(용도/특징)": "소나무 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_0_variant_0_백제_해상_상단주",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_0_variant_1_백제_해상_상단주",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_0_variant_2_백제_해상_상단주",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_0_variant_3_백제_해상_상단주",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_0_variant_4_백제_해상_상단주",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_1_variant_0_백제_해상_상단주",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_1_variant_1_백제_해상_상단주",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_1_variant_2_백제_해상_상단주",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_1_variant_3_백제_해상_상단주",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_1_variant_4_백제_해상_상단주",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_2_variant_0_백제_해상_상단주",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_2_variant_1_백제_해상_상단주",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_2_variant_2_백제_해상_상단주",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_2_variant_3_백제_해상_상단주",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_2_variant_4_백제_해상_상단주",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_3_variant_0_백제_해상_상단주",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_3_variant_1_백제_해상_상단주",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_3_variant_2_백제_해상_상단주",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_3_variant_3_백제_해상_상단주",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_3_variant_4_백제_해상_상단주",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_4_variant_0_백제_해상_상단주",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_4_variant_1_백제_해상_상단주",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_4_variant_2_백제_해상_상단주",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_4_variant_3_백제_해상_상단주",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_4_variant_4_백제_해상_상단주",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_5_variant_0_백제_해상_상단주",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_5_variant_1_백제_해상_상단주",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_5_variant_2_백제_해상_상단주",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_5_variant_3_백제_해상_상단주",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_5_variant_4_백제_해상_상단주",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_6_variant_0_백제_해상_상단주",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_6_variant_1_백제_해상_상단주",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_6_variant_2_백제_해상_상단주",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_6_variant_3_백제_해상_상단주",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_105_style_6_variant_4_백제_해상_상단주",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "105",
      "카테고리": "캐릭터",
      "이름(명칭)": "백제 해상 상단주",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"비단 가방",
      "비고(용도/특징)": "주판"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_0_variant_0_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_0_variant_1_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_0_variant_2_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_0_variant_3_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_0_variant_4_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_1_variant_0_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_1_variant_1_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_1_variant_2_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_1_variant_3_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_1_variant_4_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_2_variant_0_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_2_variant_1_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_2_variant_2_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_2_variant_3_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_2_variant_4_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_3_variant_0_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_3_variant_1_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_3_variant_2_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_3_variant_3_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_3_variant_4_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_4_variant_0_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_4_variant_1_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_4_variant_2_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_4_variant_3_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_4_variant_4_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_5_variant_0_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_5_variant_1_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_5_variant_2_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_5_variant_3_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_5_variant_4_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_6_variant_0_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_6_variant_1_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_6_variant_2_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_6_variant_3_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_106_style_6_variant_4_착호갑사_대장_(Tiger_Hunter)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "106",
      "카테고리": "캐릭터",
      "이름(명칭)": "착호갑사 대장 (Tiger Hunter)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"호랑이 가죽",
      "비고(용도/특징)": "화승총"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_0_variant_0_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_0_variant_1_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_0_variant_2_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_0_variant_3_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_0_variant_4_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_1_variant_0_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_1_variant_1_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_1_variant_2_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_1_variant_3_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_1_variant_4_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_2_variant_0_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_2_variant_1_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_2_variant_2_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_2_variant_3_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_2_variant_4_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_3_variant_0_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_3_variant_1_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_3_variant_2_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_3_variant_3_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_3_variant_4_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_4_variant_0_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_4_variant_1_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_4_variant_2_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_4_variant_3_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_4_variant_4_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_5_variant_0_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_5_variant_1_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_5_variant_2_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_5_variant_3_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_5_variant_4_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_6_variant_0_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_6_variant_1_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_6_variant_2_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_6_variant_3_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_107_style_6_variant_4_눈먼_검객_(Blind_Swordsman)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "107",
      "카테고리": "캐릭터",
      "이름(명칭)": "눈먼 검객 (Blind Swordsman)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"눈가리개",
      "비고(용도/특징)": "대나무 칼집"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_0_variant_0_강화도령_(Cheoljong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_0_variant_1_강화도령_(Cheoljong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_0_variant_2_강화도령_(Cheoljong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_0_variant_3_강화도령_(Cheoljong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_0_variant_4_강화도령_(Cheoljong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_1_variant_0_강화도령_(Cheoljong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_1_variant_1_강화도령_(Cheoljong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_1_variant_2_강화도령_(Cheoljong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_1_variant_3_강화도령_(Cheoljong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_1_variant_4_강화도령_(Cheoljong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_2_variant_0_강화도령_(Cheoljong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_2_variant_1_강화도령_(Cheoljong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_2_variant_2_강화도령_(Cheoljong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_2_variant_3_강화도령_(Cheoljong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_2_variant_4_강화도령_(Cheoljong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_3_variant_0_강화도령_(Cheoljong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_3_variant_1_강화도령_(Cheoljong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_3_variant_2_강화도령_(Cheoljong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_3_variant_3_강화도령_(Cheoljong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_3_variant_4_강화도령_(Cheoljong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_4_variant_0_강화도령_(Cheoljong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_4_variant_1_강화도령_(Cheoljong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_4_variant_2_강화도령_(Cheoljong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_4_variant_3_강화도령_(Cheoljong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_4_variant_4_강화도령_(Cheoljong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_5_variant_0_강화도령_(Cheoljong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_5_variant_1_강화도령_(Cheoljong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_5_variant_2_강화도령_(Cheoljong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_5_variant_3_강화도령_(Cheoljong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_5_variant_4_강화도령_(Cheoljong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_6_variant_0_강화도령_(Cheoljong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_6_variant_1_강화도령_(Cheoljong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_6_variant_2_강화도령_(Cheoljong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_6_variant_3_강화도령_(Cheoljong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_108_style_6_variant_4_강화도령_(Cheoljong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "108",
      "카테고리": "캐릭터",
      "이름(명칭)": "강화도령 (Cheoljong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"농사꾼 옷",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_0_variant_0_박제가_(Bak_Je-ga)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_0_variant_1_박제가_(Bak_Je-ga)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_0_variant_2_박제가_(Bak_Je-ga)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_0_variant_3_박제가_(Bak_Je-ga)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_0_variant_4_박제가_(Bak_Je-ga)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_1_variant_0_박제가_(Bak_Je-ga)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_1_variant_1_박제가_(Bak_Je-ga)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_1_variant_2_박제가_(Bak_Je-ga)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_1_variant_3_박제가_(Bak_Je-ga)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_1_variant_4_박제가_(Bak_Je-ga)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_2_variant_0_박제가_(Bak_Je-ga)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_2_variant_1_박제가_(Bak_Je-ga)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_2_variant_2_박제가_(Bak_Je-ga)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_2_variant_3_박제가_(Bak_Je-ga)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_2_variant_4_박제가_(Bak_Je-ga)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_3_variant_0_박제가_(Bak_Je-ga)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_3_variant_1_박제가_(Bak_Je-ga)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_3_variant_2_박제가_(Bak_Je-ga)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_3_variant_3_박제가_(Bak_Je-ga)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_3_variant_4_박제가_(Bak_Je-ga)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_4_variant_0_박제가_(Bak_Je-ga)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_4_variant_1_박제가_(Bak_Je-ga)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_4_variant_2_박제가_(Bak_Je-ga)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_4_variant_3_박제가_(Bak_Je-ga)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_4_variant_4_박제가_(Bak_Je-ga)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_5_variant_0_박제가_(Bak_Je-ga)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_5_variant_1_박제가_(Bak_Je-ga)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_5_variant_2_박제가_(Bak_Je-ga)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_5_variant_3_박제가_(Bak_Je-ga)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_5_variant_4_박제가_(Bak_Je-ga)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_6_variant_0_박제가_(Bak_Je-ga)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_6_variant_1_박제가_(Bak_Je-ga)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_6_variant_2_박제가_(Bak_Je-ga)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_6_variant_3_박제가_(Bak_Je-ga)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_109_style_6_variant_4_박제가_(Bak_Je-ga)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "109",
      "카테고리": "캐릭터",
      "이름(명칭)": "박제가 (Bak Je-ga)",
      "시대/배경": "조선 후기",
      "핵심 디자인 키워드 (3개)": "\"북학의",
      "비고(용도/특징)": "수레바퀴"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_0_variant_0_의문의_가야_대장장이",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_0_variant_1_의문의_가야_대장장이",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_0_variant_2_의문의_가야_대장장이",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_0_variant_3_의문의_가야_대장장이",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_0_variant_4_의문의_가야_대장장이",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_1_variant_0_의문의_가야_대장장이",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_1_variant_1_의문의_가야_대장장이",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_1_variant_2_의문의_가야_대장장이",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_1_variant_3_의문의_가야_대장장이",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_1_variant_4_의문의_가야_대장장이",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_2_variant_0_의문의_가야_대장장이",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_2_variant_1_의문의_가야_대장장이",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_2_variant_2_의문의_가야_대장장이",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_2_variant_3_의문의_가야_대장장이",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_2_variant_4_의문의_가야_대장장이",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_3_variant_0_의문의_가야_대장장이",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_3_variant_1_의문의_가야_대장장이",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_3_variant_2_의문의_가야_대장장이",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_3_variant_3_의문의_가야_대장장이",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_3_variant_4_의문의_가야_대장장이",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_4_variant_0_의문의_가야_대장장이",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_4_variant_1_의문의_가야_대장장이",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_4_variant_2_의문의_가야_대장장이",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_4_variant_3_의문의_가야_대장장이",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_4_variant_4_의문의_가야_대장장이",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_5_variant_0_의문의_가야_대장장이",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_5_variant_1_의문의_가야_대장장이",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_5_variant_2_의문의_가야_대장장이",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_5_variant_3_의문의_가야_대장장이",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_5_variant_4_의문의_가야_대장장이",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_6_variant_0_의문의_가야_대장장이",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_6_variant_1_의문의_가야_대장장이",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_6_variant_2_의문의_가야_대장장이",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_6_variant_3_의문의_가야_대장장이",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_110_style_6_variant_4_의문의_가야_대장장이",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "110",
      "카테고리": "캐릭터",
      "이름(명칭)": "의문의 가야 대장장이",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"용광로 열기",
      "비고(용도/특징)": "거대 망치"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_0_variant_0_타락한_불꽃_승려",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_0_variant_1_타락한_불꽃_승려",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_0_variant_2_타락한_불꽃_승려",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_0_variant_3_타락한_불꽃_승려",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_0_variant_4_타락한_불꽃_승려",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_1_variant_0_타락한_불꽃_승려",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_1_variant_1_타락한_불꽃_승려",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_1_variant_2_타락한_불꽃_승려",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_1_variant_3_타락한_불꽃_승려",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_1_variant_4_타락한_불꽃_승려",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_2_variant_0_타락한_불꽃_승려",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_2_variant_1_타락한_불꽃_승려",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_2_variant_2_타락한_불꽃_승려",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_2_variant_3_타락한_불꽃_승려",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_2_variant_4_타락한_불꽃_승려",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_3_variant_0_타락한_불꽃_승려",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_3_variant_1_타락한_불꽃_승려",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_3_variant_2_타락한_불꽃_승려",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_3_variant_3_타락한_불꽃_승려",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_3_variant_4_타락한_불꽃_승려",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_4_variant_0_타락한_불꽃_승려",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_4_variant_1_타락한_불꽃_승려",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_4_variant_2_타락한_불꽃_승려",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_4_variant_3_타락한_불꽃_승려",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_4_variant_4_타락한_불꽃_승려",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_5_variant_0_타락한_불꽃_승려",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_5_variant_1_타락한_불꽃_승려",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_5_variant_2_타락한_불꽃_승려",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_5_variant_3_타락한_불꽃_승려",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_5_variant_4_타락한_불꽃_승려",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_6_variant_0_타락한_불꽃_승려",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_6_variant_1_타락한_불꽃_승려",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_6_variant_2_타락한_불꽃_승려",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_6_variant_3_타락한_불꽃_승려",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_111_style_6_variant_4_타락한_불꽃_승려",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "111",
      "카테고리": "캐릭터",
      "이름(명칭)": "타락한 불꽃 승려",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"타오르는 염주",
      "비고(용도/특징)": "붉은 승복"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_0_variant_0_주막집_주모_(Innkeeper)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_0_variant_1_주막집_주모_(Innkeeper)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_0_variant_2_주막집_주모_(Innkeeper)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_0_variant_3_주막집_주모_(Innkeeper)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_0_variant_4_주막집_주모_(Innkeeper)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_1_variant_0_주막집_주모_(Innkeeper)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_1_variant_1_주막집_주모_(Innkeeper)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_1_variant_2_주막집_주모_(Innkeeper)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_1_variant_3_주막집_주모_(Innkeeper)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_1_variant_4_주막집_주모_(Innkeeper)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_2_variant_0_주막집_주모_(Innkeeper)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_2_variant_1_주막집_주모_(Innkeeper)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_2_variant_2_주막집_주모_(Innkeeper)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_2_variant_3_주막집_주모_(Innkeeper)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_2_variant_4_주막집_주모_(Innkeeper)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_3_variant_0_주막집_주모_(Innkeeper)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_3_variant_1_주막집_주모_(Innkeeper)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_3_variant_2_주막집_주모_(Innkeeper)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_3_variant_3_주막집_주모_(Innkeeper)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_3_variant_4_주막집_주모_(Innkeeper)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_4_variant_0_주막집_주모_(Innkeeper)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_4_variant_1_주막집_주모_(Innkeeper)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_4_variant_2_주막집_주모_(Innkeeper)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_4_variant_3_주막집_주모_(Innkeeper)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_4_variant_4_주막집_주모_(Innkeeper)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_5_variant_0_주막집_주모_(Innkeeper)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_5_variant_1_주막집_주모_(Innkeeper)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_5_variant_2_주막집_주모_(Innkeeper)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_5_variant_3_주막집_주모_(Innkeeper)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_5_variant_4_주막집_주모_(Innkeeper)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_6_variant_0_주막집_주모_(Innkeeper)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_6_variant_1_주막집_주모_(Innkeeper)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_6_variant_2_주막집_주모_(Innkeeper)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_6_variant_3_주막집_주모_(Innkeeper)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_112_style_6_variant_4_주막집_주모_(Innkeeper)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "112",
      "카테고리": "캐릭터",
      "이름(명칭)": "주막집 주모 (Innkeeper)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"국자",
      "비고(용도/특징)": "비녀"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_0_variant_0_방랑하는_갓_제작자",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_0_variant_1_방랑하는_갓_제작자",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_0_variant_2_방랑하는_갓_제작자",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_0_variant_3_방랑하는_갓_제작자",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_0_variant_4_방랑하는_갓_제작자",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_1_variant_0_방랑하는_갓_제작자",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_1_variant_1_방랑하는_갓_제작자",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_1_variant_2_방랑하는_갓_제작자",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_1_variant_3_방랑하는_갓_제작자",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_1_variant_4_방랑하는_갓_제작자",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_2_variant_0_방랑하는_갓_제작자",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_2_variant_1_방랑하는_갓_제작자",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_2_variant_2_방랑하는_갓_제작자",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_2_variant_3_방랑하는_갓_제작자",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_2_variant_4_방랑하는_갓_제작자",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_3_variant_0_방랑하는_갓_제작자",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_3_variant_1_방랑하는_갓_제작자",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_3_variant_2_방랑하는_갓_제작자",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_3_variant_3_방랑하는_갓_제작자",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_3_variant_4_방랑하는_갓_제작자",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_4_variant_0_방랑하는_갓_제작자",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_4_variant_1_방랑하는_갓_제작자",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_4_variant_2_방랑하는_갓_제작자",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_4_variant_3_방랑하는_갓_제작자",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_4_variant_4_방랑하는_갓_제작자",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_5_variant_0_방랑하는_갓_제작자",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_5_variant_1_방랑하는_갓_제작자",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_5_variant_2_방랑하는_갓_제작자",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_5_variant_3_방랑하는_갓_제작자",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_5_variant_4_방랑하는_갓_제작자",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_6_variant_0_방랑하는_갓_제작자",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_6_variant_1_방랑하는_갓_제작자",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_6_variant_2_방랑하는_갓_제작자",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_6_variant_3_방랑하는_갓_제작자",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_113_style_6_variant_4_방랑하는_갓_제작자",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "113",
      "카테고리": "캐릭터",
      "이름(명칭)": "방랑하는 갓 제작자",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"말총",
      "비고(용도/특징)": "대나무 살"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_0_variant_0_거대_지게꾼_(Porter)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_0_variant_1_거대_지게꾼_(Porter)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_0_variant_2_거대_지게꾼_(Porter)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_0_variant_3_거대_지게꾼_(Porter)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_0_variant_4_거대_지게꾼_(Porter)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_1_variant_0_거대_지게꾼_(Porter)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_1_variant_1_거대_지게꾼_(Porter)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_1_variant_2_거대_지게꾼_(Porter)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_1_variant_3_거대_지게꾼_(Porter)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_1_variant_4_거대_지게꾼_(Porter)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_2_variant_0_거대_지게꾼_(Porter)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_2_variant_1_거대_지게꾼_(Porter)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_2_variant_2_거대_지게꾼_(Porter)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_2_variant_3_거대_지게꾼_(Porter)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_2_variant_4_거대_지게꾼_(Porter)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_3_variant_0_거대_지게꾼_(Porter)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_3_variant_1_거대_지게꾼_(Porter)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_3_variant_2_거대_지게꾼_(Porter)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_3_variant_3_거대_지게꾼_(Porter)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_3_variant_4_거대_지게꾼_(Porter)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_4_variant_0_거대_지게꾼_(Porter)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_4_variant_1_거대_지게꾼_(Porter)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_4_variant_2_거대_지게꾼_(Porter)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_4_variant_3_거대_지게꾼_(Porter)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_4_variant_4_거대_지게꾼_(Porter)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_5_variant_0_거대_지게꾼_(Porter)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_5_variant_1_거대_지게꾼_(Porter)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_5_variant_2_거대_지게꾼_(Porter)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_5_variant_3_거대_지게꾼_(Porter)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_5_variant_4_거대_지게꾼_(Porter)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_6_variant_0_거대_지게꾼_(Porter)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_6_variant_1_거대_지게꾼_(Porter)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_6_variant_2_거대_지게꾼_(Porter)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_6_variant_3_거대_지게꾼_(Porter)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_114_style_6_variant_4_거대_지게꾼_(Porter)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "114",
      "카테고리": "캐릭터",
      "이름(명칭)": "거대 지게꾼 (Porter)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"거대 지게",
      "비고(용도/특징)": "근육질"
    },
    "keywords": []
  },
  {
    "name": "character_115_style_0_variant_0_신비로운_조각가",
    "params": {
      "style": 0,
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
    "name": "character_115_style_0_variant_1_신비로운_조각가",
    "params": {
      "style": 0,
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
    "name": "character_115_style_0_variant_2_신비로운_조각가",
    "params": {
      "style": 0,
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
    "name": "character_115_style_0_variant_3_신비로운_조각가",
    "params": {
      "style": 0,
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
    "name": "character_115_style_0_variant_4_신비로운_조각가",
    "params": {
      "style": 0,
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
    "name": "character_115_style_1_variant_0_신비로운_조각가",
    "params": {
      "style": 1,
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
    "name": "character_115_style_1_variant_1_신비로운_조각가",
    "params": {
      "style": 1,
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
    "name": "character_115_style_1_variant_2_신비로운_조각가",
    "params": {
      "style": 1,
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
    "name": "character_115_style_1_variant_3_신비로운_조각가",
    "params": {
      "style": 1,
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
    "name": "character_115_style_1_variant_4_신비로운_조각가",
    "params": {
      "style": 1,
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
