const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = [
  {
    "name": "character_001_style_0_variant_0_환웅_(Hwanung)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_0_variant_1_환웅_(Hwanung)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_0_variant_2_환웅_(Hwanung)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_0_variant_3_환웅_(Hwanung)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_0_variant_4_환웅_(Hwanung)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_1_variant_0_환웅_(Hwanung)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_1_variant_1_환웅_(Hwanung)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_1_variant_2_환웅_(Hwanung)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_1_variant_3_환웅_(Hwanung)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_1_variant_4_환웅_(Hwanung)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_2_variant_0_환웅_(Hwanung)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_2_variant_1_환웅_(Hwanung)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_2_variant_2_환웅_(Hwanung)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_2_variant_3_환웅_(Hwanung)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_2_variant_4_환웅_(Hwanung)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_3_variant_0_환웅_(Hwanung)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_3_variant_1_환웅_(Hwanung)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_3_variant_2_환웅_(Hwanung)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_3_variant_3_환웅_(Hwanung)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_3_variant_4_환웅_(Hwanung)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_4_variant_0_환웅_(Hwanung)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_4_variant_1_환웅_(Hwanung)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_4_variant_2_환웅_(Hwanung)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_4_variant_3_환웅_(Hwanung)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_4_variant_4_환웅_(Hwanung)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_5_variant_0_환웅_(Hwanung)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_5_variant_1_환웅_(Hwanung)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_5_variant_2_환웅_(Hwanung)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_5_variant_3_환웅_(Hwanung)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_5_variant_4_환웅_(Hwanung)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_6_variant_0_환웅_(Hwanung)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_6_variant_1_환웅_(Hwanung)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_6_variant_2_환웅_(Hwanung)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_6_variant_3_환웅_(Hwanung)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_001_style_6_variant_4_환웅_(Hwanung)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "001",
      "카테고리": "캐릭터",
      "이름(명칭)": "환웅 (Hwanung)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"천부인",
      "비고(용도/특징)": "구름/비/바람"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_0_variant_0_웅녀_(Ungnyeo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_0_variant_1_웅녀_(Ungnyeo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_0_variant_2_웅녀_(Ungnyeo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_0_variant_3_웅녀_(Ungnyeo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_0_variant_4_웅녀_(Ungnyeo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_1_variant_0_웅녀_(Ungnyeo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_1_variant_1_웅녀_(Ungnyeo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_1_variant_2_웅녀_(Ungnyeo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_1_variant_3_웅녀_(Ungnyeo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_1_variant_4_웅녀_(Ungnyeo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_2_variant_0_웅녀_(Ungnyeo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_2_variant_1_웅녀_(Ungnyeo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_2_variant_2_웅녀_(Ungnyeo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_2_variant_3_웅녀_(Ungnyeo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_2_variant_4_웅녀_(Ungnyeo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_3_variant_0_웅녀_(Ungnyeo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_3_variant_1_웅녀_(Ungnyeo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_3_variant_2_웅녀_(Ungnyeo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_3_variant_3_웅녀_(Ungnyeo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_3_variant_4_웅녀_(Ungnyeo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_4_variant_0_웅녀_(Ungnyeo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_4_variant_1_웅녀_(Ungnyeo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_4_variant_2_웅녀_(Ungnyeo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_4_variant_3_웅녀_(Ungnyeo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_4_variant_4_웅녀_(Ungnyeo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_5_variant_0_웅녀_(Ungnyeo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_5_variant_1_웅녀_(Ungnyeo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_5_variant_2_웅녀_(Ungnyeo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_5_variant_3_웅녀_(Ungnyeo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_5_variant_4_웅녀_(Ungnyeo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_6_variant_0_웅녀_(Ungnyeo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_6_variant_1_웅녀_(Ungnyeo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_6_variant_2_웅녀_(Ungnyeo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_6_variant_3_웅녀_(Ungnyeo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_002_style_6_variant_4_웅녀_(Ungnyeo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "002",
      "카테고리": "캐릭터",
      "이름(명칭)": "웅녀 (Ungnyeo)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"마늘과 쑥",
      "비고(용도/특징)": "곰의 모피"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_0_variant_0_단군왕검_(Dangun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_0_variant_1_단군왕검_(Dangun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_0_variant_2_단군왕검_(Dangun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_0_variant_3_단군왕검_(Dangun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_0_variant_4_단군왕검_(Dangun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_1_variant_0_단군왕검_(Dangun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_1_variant_1_단군왕검_(Dangun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_1_variant_2_단군왕검_(Dangun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_1_variant_3_단군왕검_(Dangun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_1_variant_4_단군왕검_(Dangun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_2_variant_0_단군왕검_(Dangun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_2_variant_1_단군왕검_(Dangun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_2_variant_2_단군왕검_(Dangun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_2_variant_3_단군왕검_(Dangun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_2_variant_4_단군왕검_(Dangun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_3_variant_0_단군왕검_(Dangun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_3_variant_1_단군왕검_(Dangun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_3_variant_2_단군왕검_(Dangun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_3_variant_3_단군왕검_(Dangun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_3_variant_4_단군왕검_(Dangun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_4_variant_0_단군왕검_(Dangun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_4_variant_1_단군왕검_(Dangun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_4_variant_2_단군왕검_(Dangun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_4_variant_3_단군왕검_(Dangun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_4_variant_4_단군왕검_(Dangun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_5_variant_0_단군왕검_(Dangun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_5_variant_1_단군왕검_(Dangun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_5_variant_2_단군왕검_(Dangun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_5_variant_3_단군왕검_(Dangun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_5_variant_4_단군왕검_(Dangun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_6_variant_0_단군왕검_(Dangun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_6_variant_1_단군왕검_(Dangun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_6_variant_2_단군왕검_(Dangun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_6_variant_3_단군왕검_(Dangun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_003_style_6_variant_4_단군왕검_(Dangun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "003",
      "카테고리": "캐릭터",
      "이름(명칭)": "단군왕검 (Dangun)",
      "시대/배경": "고조선/신화",
      "핵심 디자인 키워드 (3개)": "\"제사장",
      "비고(용도/특징)": "홍익인간"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_0_variant_0_주몽_(Jumong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_0_variant_1_주몽_(Jumong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_0_variant_2_주몽_(Jumong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_0_variant_3_주몽_(Jumong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_0_variant_4_주몽_(Jumong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_1_variant_0_주몽_(Jumong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_1_variant_1_주몽_(Jumong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_1_variant_2_주몽_(Jumong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_1_variant_3_주몽_(Jumong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_1_variant_4_주몽_(Jumong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_2_variant_0_주몽_(Jumong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_2_variant_1_주몽_(Jumong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_2_variant_2_주몽_(Jumong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_2_variant_3_주몽_(Jumong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_2_variant_4_주몽_(Jumong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_3_variant_0_주몽_(Jumong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_3_variant_1_주몽_(Jumong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_3_variant_2_주몽_(Jumong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_3_variant_3_주몽_(Jumong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_3_variant_4_주몽_(Jumong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_4_variant_0_주몽_(Jumong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_4_variant_1_주몽_(Jumong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_4_variant_2_주몽_(Jumong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_4_variant_3_주몽_(Jumong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_4_variant_4_주몽_(Jumong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_5_variant_0_주몽_(Jumong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_5_variant_1_주몽_(Jumong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_5_variant_2_주몽_(Jumong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_5_variant_3_주몽_(Jumong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_5_variant_4_주몽_(Jumong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_6_variant_0_주몽_(Jumong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_6_variant_1_주몽_(Jumong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_6_variant_2_주몽_(Jumong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_6_variant_3_주몽_(Jumong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_004_style_6_variant_4_주몽_(Jumong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "004",
      "카테고리": "캐릭터",
      "이름(명칭)": "주몽 (Jumong)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"각궁",
      "비고(용도/특징)": "알에서 탄생"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_0_variant_0_광개토대왕_(The_Great)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_0_variant_1_광개토대왕_(The_Great)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_0_variant_2_광개토대왕_(The_Great)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_0_variant_3_광개토대왕_(The_Great)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_0_variant_4_광개토대왕_(The_Great)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_1_variant_0_광개토대왕_(The_Great)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_1_variant_1_광개토대왕_(The_Great)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_1_variant_2_광개토대왕_(The_Great)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_1_variant_3_광개토대왕_(The_Great)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_1_variant_4_광개토대왕_(The_Great)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_2_variant_0_광개토대왕_(The_Great)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_2_variant_1_광개토대왕_(The_Great)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_2_variant_2_광개토대왕_(The_Great)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_2_variant_3_광개토대왕_(The_Great)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_2_variant_4_광개토대왕_(The_Great)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_3_variant_0_광개토대왕_(The_Great)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_3_variant_1_광개토대왕_(The_Great)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_3_variant_2_광개토대왕_(The_Great)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_3_variant_3_광개토대왕_(The_Great)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_3_variant_4_광개토대왕_(The_Great)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_4_variant_0_광개토대왕_(The_Great)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_4_variant_1_광개토대왕_(The_Great)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_4_variant_2_광개토대왕_(The_Great)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_4_variant_3_광개토대왕_(The_Great)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_4_variant_4_광개토대왕_(The_Great)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_5_variant_0_광개토대왕_(The_Great)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_5_variant_1_광개토대왕_(The_Great)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_5_variant_2_광개토대왕_(The_Great)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_5_variant_3_광개토대왕_(The_Great)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_5_variant_4_광개토대왕_(The_Great)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_6_variant_0_광개토대왕_(The_Great)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_6_variant_1_광개토대왕_(The_Great)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_6_variant_2_광개토대왕_(The_Great)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_6_variant_3_광개토대왕_(The_Great)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_005_style_6_variant_4_광개토대왕_(The_Great)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "005",
      "카테고리": "캐릭터",
      "이름(명칭)": "광개토대왕 (The Great)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비늘 갑옷",
      "비고(용도/특징)": "거대 비석"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_0_variant_0_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_0_variant_1_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_0_variant_2_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_0_variant_3_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_0_variant_4_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_1_variant_0_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_1_variant_1_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_1_variant_2_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_1_variant_3_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_1_variant_4_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_2_variant_0_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_2_variant_1_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_2_variant_2_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_2_variant_3_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_2_variant_4_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_3_variant_0_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_3_variant_1_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_3_variant_2_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_3_variant_3_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_3_variant_4_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_4_variant_0_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_4_variant_1_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_4_variant_2_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_4_variant_3_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_4_variant_4_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_5_variant_0_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_5_variant_1_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_5_variant_2_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_5_variant_3_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_5_variant_4_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_6_variant_0_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_6_variant_1_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_6_variant_2_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_6_variant_3_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_006_style_6_variant_4_을지문덕_(Ulchi_Mundok)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "006",
      "카테고리": "캐릭터",
      "이름(명칭)": "을지문덕 (Ulchi Mundok)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"살수(강물)",
      "비고(용도/특징)": "오언시"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_0_variant_0_연개소문_(Gaesomun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_0_variant_1_연개소문_(Gaesomun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_0_variant_2_연개소문_(Gaesomun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_0_variant_3_연개소문_(Gaesomun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_0_variant_4_연개소문_(Gaesomun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_1_variant_0_연개소문_(Gaesomun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_1_variant_1_연개소문_(Gaesomun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_1_variant_2_연개소문_(Gaesomun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_1_variant_3_연개소문_(Gaesomun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_1_variant_4_연개소문_(Gaesomun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_2_variant_0_연개소문_(Gaesomun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_2_variant_1_연개소문_(Gaesomun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_2_variant_2_연개소문_(Gaesomun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_2_variant_3_연개소문_(Gaesomun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_2_variant_4_연개소문_(Gaesomun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_3_variant_0_연개소문_(Gaesomun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_3_variant_1_연개소문_(Gaesomun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_3_variant_2_연개소문_(Gaesomun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_3_variant_3_연개소문_(Gaesomun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_3_variant_4_연개소문_(Gaesomun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_4_variant_0_연개소문_(Gaesomun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_4_variant_1_연개소문_(Gaesomun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_4_variant_2_연개소문_(Gaesomun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_4_variant_3_연개소문_(Gaesomun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_4_variant_4_연개소문_(Gaesomun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_5_variant_0_연개소문_(Gaesomun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_5_variant_1_연개소문_(Gaesomun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_5_variant_2_연개소문_(Gaesomun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_5_variant_3_연개소문_(Gaesomun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_5_variant_4_연개소문_(Gaesomun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_6_variant_0_연개소문_(Gaesomun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_6_variant_1_연개소문_(Gaesomun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_6_variant_2_연개소문_(Gaesomun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_6_variant_3_연개소문_(Gaesomun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_007_style_6_variant_4_연개소문_(Gaesomun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "007",
      "카테고리": "캐릭터",
      "이름(명칭)": "연개소문 (Gaesomun)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"다섯 자루 칼",
      "비고(용도/특징)": "가시 투구"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_0_variant_0_온달_(Ondal)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_0_variant_1_온달_(Ondal)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_0_variant_2_온달_(Ondal)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_0_variant_3_온달_(Ondal)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_0_variant_4_온달_(Ondal)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_1_variant_0_온달_(Ondal)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_1_variant_1_온달_(Ondal)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_1_variant_2_온달_(Ondal)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_1_variant_3_온달_(Ondal)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_1_variant_4_온달_(Ondal)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_2_variant_0_온달_(Ondal)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_2_variant_1_온달_(Ondal)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_2_variant_2_온달_(Ondal)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_2_variant_3_온달_(Ondal)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_2_variant_4_온달_(Ondal)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_3_variant_0_온달_(Ondal)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_3_variant_1_온달_(Ondal)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_3_variant_2_온달_(Ondal)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_3_variant_3_온달_(Ondal)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_3_variant_4_온달_(Ondal)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_4_variant_0_온달_(Ondal)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_4_variant_1_온달_(Ondal)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_4_variant_2_온달_(Ondal)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_4_variant_3_온달_(Ondal)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_4_variant_4_온달_(Ondal)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_5_variant_0_온달_(Ondal)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_5_variant_1_온달_(Ondal)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_5_variant_2_온달_(Ondal)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_5_variant_3_온달_(Ondal)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_5_variant_4_온달_(Ondal)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_6_variant_0_온달_(Ondal)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_6_variant_1_온달_(Ondal)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_6_variant_2_온달_(Ondal)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_6_variant_3_온달_(Ondal)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_008_style_6_variant_4_온달_(Ondal)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "008",
      "카테고리": "캐릭터",
      "이름(명칭)": "온달 (Ondal)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"찢어진 옷",
      "비고(용도/특징)": "나무칼"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_0_variant_0_평강공주_(Pyeonggang)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_0_variant_1_평강공주_(Pyeonggang)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_0_variant_2_평강공주_(Pyeonggang)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_0_variant_3_평강공주_(Pyeonggang)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_0_variant_4_평강공주_(Pyeonggang)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_1_variant_0_평강공주_(Pyeonggang)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_1_variant_1_평강공주_(Pyeonggang)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_1_variant_2_평강공주_(Pyeonggang)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_1_variant_3_평강공주_(Pyeonggang)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_1_variant_4_평강공주_(Pyeonggang)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_2_variant_0_평강공주_(Pyeonggang)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_2_variant_1_평강공주_(Pyeonggang)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_2_variant_2_평강공주_(Pyeonggang)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_2_variant_3_평강공주_(Pyeonggang)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_2_variant_4_평강공주_(Pyeonggang)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_3_variant_0_평강공주_(Pyeonggang)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_3_variant_1_평강공주_(Pyeonggang)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_3_variant_2_평강공주_(Pyeonggang)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_3_variant_3_평강공주_(Pyeonggang)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_3_variant_4_평강공주_(Pyeonggang)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_4_variant_0_평강공주_(Pyeonggang)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_4_variant_1_평강공주_(Pyeonggang)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_4_variant_2_평강공주_(Pyeonggang)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_4_variant_3_평강공주_(Pyeonggang)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_4_variant_4_평강공주_(Pyeonggang)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_5_variant_0_평강공주_(Pyeonggang)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_5_variant_1_평강공주_(Pyeonggang)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_5_variant_2_평강공주_(Pyeonggang)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_5_variant_3_평강공주_(Pyeonggang)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_5_variant_4_평강공주_(Pyeonggang)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_6_variant_0_평강공주_(Pyeonggang)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_6_variant_1_평강공주_(Pyeonggang)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_6_variant_2_평강공주_(Pyeonggang)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_6_variant_3_평강공주_(Pyeonggang)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_009_style_6_variant_4_평강공주_(Pyeonggang)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "009",
      "카테고리": "캐릭터",
      "이름(명칭)": "평강공주 (Pyeonggang)",
      "시대/배경": "고구려",
      "핵심 디자인 키워드 (3개)": "\"비단 자수",
      "비고(용도/특징)": "책"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_0_variant_0_바리공주_(Bari)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_0_variant_1_바리공주_(Bari)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_0_variant_2_바리공주_(Bari)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_0_variant_3_바리공주_(Bari)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_0_variant_4_바리공주_(Bari)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_1_variant_0_바리공주_(Bari)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_1_variant_1_바리공주_(Bari)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_1_variant_2_바리공주_(Bari)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_1_variant_3_바리공주_(Bari)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_1_variant_4_바리공주_(Bari)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_2_variant_0_바리공주_(Bari)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_2_variant_1_바리공주_(Bari)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_2_variant_2_바리공주_(Bari)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_2_variant_3_바리공주_(Bari)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_2_variant_4_바리공주_(Bari)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_3_variant_0_바리공주_(Bari)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_3_variant_1_바리공주_(Bari)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_3_variant_2_바리공주_(Bari)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_3_variant_3_바리공주_(Bari)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_3_variant_4_바리공주_(Bari)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_4_variant_0_바리공주_(Bari)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_4_variant_1_바리공주_(Bari)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_4_variant_2_바리공주_(Bari)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_4_variant_3_바리공주_(Bari)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_4_variant_4_바리공주_(Bari)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_5_variant_0_바리공주_(Bari)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_5_variant_1_바리공주_(Bari)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_5_variant_2_바리공주_(Bari)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_5_variant_3_바리공주_(Bari)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_5_variant_4_바리공주_(Bari)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_6_variant_0_바리공주_(Bari)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_6_variant_1_바리공주_(Bari)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_6_variant_2_바리공주_(Bari)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_6_variant_3_바리공주_(Bari)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_010_style_6_variant_4_바리공주_(Bari)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "010",
      "카테고리": "캐릭터",
      "이름(명칭)": "바리공주 (Bari)",
      "시대/배경": "설화/무속",
      "핵심 디자인 키워드 (3개)": "\"저승 꽃",
      "비고(용도/특징)": "약수"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_0_variant_0_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_0_variant_1_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_0_variant_2_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_0_variant_3_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_0_variant_4_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_1_variant_0_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_1_variant_1_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_1_variant_2_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_1_variant_3_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_1_variant_4_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_2_variant_0_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_2_variant_1_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_2_variant_2_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_2_variant_3_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_2_variant_4_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_3_variant_0_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_3_variant_1_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_3_variant_2_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_3_variant_3_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_3_variant_4_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_4_variant_0_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_4_variant_1_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_4_variant_2_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_4_variant_3_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_4_variant_4_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_5_variant_0_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_5_variant_1_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_5_variant_2_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_5_variant_3_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_5_variant_4_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_6_variant_0_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_6_variant_1_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_6_variant_2_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_6_variant_3_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_011_style_6_variant_4_박혁거세_(Hyeokgeose)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "011",
      "카테고리": "캐릭터",
      "이름(명칭)": "박혁거세 (Hyeokgeose)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"하얀 알",
      "비고(용도/특징)": "빛"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_0_variant_0_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_0_variant_1_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_0_variant_2_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_0_variant_3_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_0_variant_4_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_1_variant_0_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_1_variant_1_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_1_variant_2_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_1_variant_3_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_1_variant_4_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_2_variant_0_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_2_variant_1_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_2_variant_2_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_2_variant_3_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_2_variant_4_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_3_variant_0_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_3_variant_1_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_3_variant_2_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_3_variant_3_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_3_variant_4_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_4_variant_0_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_4_variant_1_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_4_variant_2_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_4_variant_3_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_4_variant_4_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_5_variant_0_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_5_variant_1_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_5_variant_2_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_5_variant_3_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_5_variant_4_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_6_variant_0_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_6_variant_1_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_6_variant_2_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_6_variant_3_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_012_style_6_variant_4_김유신_(Kim_Yu-sin)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "012",
      "카테고리": "캐릭터",
      "이름(명칭)": "김유신 (Kim Yu-sin)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"화랑",
      "비고(용도/특징)": "보검"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_0_variant_0_선덕여왕_(Seondeok)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_0_variant_1_선덕여왕_(Seondeok)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_0_variant_2_선덕여왕_(Seondeok)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_0_variant_3_선덕여왕_(Seondeok)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_0_variant_4_선덕여왕_(Seondeok)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_1_variant_0_선덕여왕_(Seondeok)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_1_variant_1_선덕여왕_(Seondeok)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_1_variant_2_선덕여왕_(Seondeok)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_1_variant_3_선덕여왕_(Seondeok)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_1_variant_4_선덕여왕_(Seondeok)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_2_variant_0_선덕여왕_(Seondeok)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_2_variant_1_선덕여왕_(Seondeok)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_2_variant_2_선덕여왕_(Seondeok)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_2_variant_3_선덕여왕_(Seondeok)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_2_variant_4_선덕여왕_(Seondeok)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_3_variant_0_선덕여왕_(Seondeok)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_3_variant_1_선덕여왕_(Seondeok)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_3_variant_2_선덕여왕_(Seondeok)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_3_variant_3_선덕여왕_(Seondeok)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_3_variant_4_선덕여왕_(Seondeok)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_4_variant_0_선덕여왕_(Seondeok)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_4_variant_1_선덕여왕_(Seondeok)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_4_variant_2_선덕여왕_(Seondeok)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_4_variant_3_선덕여왕_(Seondeok)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_4_variant_4_선덕여왕_(Seondeok)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_5_variant_0_선덕여왕_(Seondeok)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_5_variant_1_선덕여왕_(Seondeok)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_5_variant_2_선덕여왕_(Seondeok)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_5_variant_3_선덕여왕_(Seondeok)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_5_variant_4_선덕여왕_(Seondeok)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_6_variant_0_선덕여왕_(Seondeok)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_6_variant_1_선덕여왕_(Seondeok)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_6_variant_2_선덕여왕_(Seondeok)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_6_variant_3_선덕여왕_(Seondeok)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_013_style_6_variant_4_선덕여왕_(Seondeok)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "013",
      "카테고리": "캐릭터",
      "이름(명칭)": "선덕여왕 (Seondeok)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향기 없는 모란",
      "비고(용도/특징)": "첨성대"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_0_variant_0_원효대사_(Wonhyo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_0_variant_1_원효대사_(Wonhyo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_0_variant_2_원효대사_(Wonhyo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_0_variant_3_원효대사_(Wonhyo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_0_variant_4_원효대사_(Wonhyo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_1_variant_0_원효대사_(Wonhyo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_1_variant_1_원효대사_(Wonhyo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_1_variant_2_원효대사_(Wonhyo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_1_variant_3_원효대사_(Wonhyo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_1_variant_4_원효대사_(Wonhyo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_2_variant_0_원효대사_(Wonhyo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_2_variant_1_원효대사_(Wonhyo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_2_variant_2_원효대사_(Wonhyo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_2_variant_3_원효대사_(Wonhyo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_2_variant_4_원효대사_(Wonhyo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_3_variant_0_원효대사_(Wonhyo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_3_variant_1_원효대사_(Wonhyo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_3_variant_2_원효대사_(Wonhyo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_3_variant_3_원효대사_(Wonhyo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_3_variant_4_원효대사_(Wonhyo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_4_variant_0_원효대사_(Wonhyo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_4_variant_1_원효대사_(Wonhyo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_4_variant_2_원효대사_(Wonhyo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_4_variant_3_원효대사_(Wonhyo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_4_variant_4_원효대사_(Wonhyo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_5_variant_0_원효대사_(Wonhyo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_5_variant_1_원효대사_(Wonhyo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_5_variant_2_원효대사_(Wonhyo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_5_variant_3_원효대사_(Wonhyo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_5_variant_4_원효대사_(Wonhyo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_6_variant_0_원효대사_(Wonhyo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_6_variant_1_원효대사_(Wonhyo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_6_variant_2_원효대사_(Wonhyo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_6_variant_3_원효대사_(Wonhyo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_014_style_6_variant_4_원효대사_(Wonhyo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "014",
      "카테고리": "캐릭터",
      "이름(명칭)": "원효대사 (Wonhyo)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"해골물",
      "비고(용도/특징)": "무애무(춤)"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_0_variant_0_문무왕_(Munmu)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_0_variant_1_문무왕_(Munmu)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_0_variant_2_문무왕_(Munmu)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_0_variant_3_문무왕_(Munmu)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_0_variant_4_문무왕_(Munmu)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_1_variant_0_문무왕_(Munmu)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_1_variant_1_문무왕_(Munmu)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_1_variant_2_문무왕_(Munmu)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_1_variant_3_문무왕_(Munmu)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_1_variant_4_문무왕_(Munmu)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_2_variant_0_문무왕_(Munmu)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_2_variant_1_문무왕_(Munmu)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_2_variant_2_문무왕_(Munmu)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_2_variant_3_문무왕_(Munmu)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_2_variant_4_문무왕_(Munmu)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_3_variant_0_문무왕_(Munmu)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_3_variant_1_문무왕_(Munmu)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_3_variant_2_문무왕_(Munmu)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_3_variant_3_문무왕_(Munmu)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_3_variant_4_문무왕_(Munmu)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_4_variant_0_문무왕_(Munmu)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_4_variant_1_문무왕_(Munmu)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_4_variant_2_문무왕_(Munmu)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_4_variant_3_문무왕_(Munmu)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_4_variant_4_문무왕_(Munmu)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_5_variant_0_문무왕_(Munmu)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_5_variant_1_문무왕_(Munmu)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_5_variant_2_문무왕_(Munmu)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_5_variant_3_문무왕_(Munmu)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_5_variant_4_문무왕_(Munmu)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_6_variant_0_문무왕_(Munmu)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_6_variant_1_문무왕_(Munmu)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_6_variant_2_문무왕_(Munmu)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_6_variant_3_문무왕_(Munmu)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_015_style_6_variant_4_문무왕_(Munmu)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "015",
      "카테고리": "캐릭터",
      "이름(명칭)": "문무왕 (Munmu)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"용의 비늘",
      "비고(용도/특징)": "파도"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_0_variant_0_미실_(Misil)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_0_variant_1_미실_(Misil)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_0_variant_2_미실_(Misil)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_0_variant_3_미실_(Misil)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_0_variant_4_미실_(Misil)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_1_variant_0_미실_(Misil)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_1_variant_1_미실_(Misil)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_1_variant_2_미실_(Misil)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_1_variant_3_미실_(Misil)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_1_variant_4_미실_(Misil)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_2_variant_0_미실_(Misil)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_2_variant_1_미실_(Misil)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_2_variant_2_미실_(Misil)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_2_variant_3_미실_(Misil)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_2_variant_4_미실_(Misil)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_3_variant_0_미실_(Misil)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_3_variant_1_미실_(Misil)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_3_variant_2_미실_(Misil)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_3_variant_3_미실_(Misil)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_3_variant_4_미실_(Misil)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_4_variant_0_미실_(Misil)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_4_variant_1_미실_(Misil)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_4_variant_2_미실_(Misil)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_4_variant_3_미실_(Misil)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_4_variant_4_미실_(Misil)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_5_variant_0_미실_(Misil)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_5_variant_1_미실_(Misil)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_5_variant_2_미실_(Misil)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_5_variant_3_미실_(Misil)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_5_variant_4_미실_(Misil)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_6_variant_0_미실_(Misil)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_6_variant_1_미실_(Misil)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_6_variant_2_미실_(Misil)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_6_variant_3_미실_(Misil)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_016_style_6_variant_4_미실_(Misil)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "016",
      "카테고리": "캐릭터",
      "이름(명칭)": "미실 (Misil)",
      "시대/배경": "신라",
      "핵심 디자인 키워드 (3개)": "\"향료",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_0_variant_0_온조왕_(Onjo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_0_variant_1_온조왕_(Onjo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_0_variant_2_온조왕_(Onjo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_0_variant_3_온조왕_(Onjo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_0_variant_4_온조왕_(Onjo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_1_variant_0_온조왕_(Onjo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_1_variant_1_온조왕_(Onjo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_1_variant_2_온조왕_(Onjo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_1_variant_3_온조왕_(Onjo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_1_variant_4_온조왕_(Onjo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_2_variant_0_온조왕_(Onjo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_2_variant_1_온조왕_(Onjo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_2_variant_2_온조왕_(Onjo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_2_variant_3_온조왕_(Onjo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_2_variant_4_온조왕_(Onjo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_3_variant_0_온조왕_(Onjo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_3_variant_1_온조왕_(Onjo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_3_variant_2_온조왕_(Onjo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_3_variant_3_온조왕_(Onjo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_3_variant_4_온조왕_(Onjo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_4_variant_0_온조왕_(Onjo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_4_variant_1_온조왕_(Onjo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_4_variant_2_온조왕_(Onjo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_4_variant_3_온조왕_(Onjo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_4_variant_4_온조왕_(Onjo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_5_variant_0_온조왕_(Onjo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_5_variant_1_온조왕_(Onjo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_5_variant_2_온조왕_(Onjo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_5_variant_3_온조왕_(Onjo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_5_variant_4_온조왕_(Onjo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_6_variant_0_온조왕_(Onjo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_6_variant_1_온조왕_(Onjo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_6_variant_2_온조왕_(Onjo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_6_variant_3_온조왕_(Onjo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_017_style_6_variant_4_온조왕_(Onjo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "017",
      "카테고리": "캐릭터",
      "이름(명칭)": "온조왕 (Onjo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"십제 깃발",
      "비고(용도/특징)": "가죽 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_0_variant_0_근초고왕_(Geunchogo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_0_variant_1_근초고왕_(Geunchogo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_0_variant_2_근초고왕_(Geunchogo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_0_variant_3_근초고왕_(Geunchogo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_0_variant_4_근초고왕_(Geunchogo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_1_variant_0_근초고왕_(Geunchogo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_1_variant_1_근초고왕_(Geunchogo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_1_variant_2_근초고왕_(Geunchogo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_1_variant_3_근초고왕_(Geunchogo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_1_variant_4_근초고왕_(Geunchogo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_2_variant_0_근초고왕_(Geunchogo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_2_variant_1_근초고왕_(Geunchogo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_2_variant_2_근초고왕_(Geunchogo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_2_variant_3_근초고왕_(Geunchogo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_2_variant_4_근초고왕_(Geunchogo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_3_variant_0_근초고왕_(Geunchogo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_3_variant_1_근초고왕_(Geunchogo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_3_variant_2_근초고왕_(Geunchogo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_3_variant_3_근초고왕_(Geunchogo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_3_variant_4_근초고왕_(Geunchogo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_4_variant_0_근초고왕_(Geunchogo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_4_variant_1_근초고왕_(Geunchogo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_4_variant_2_근초고왕_(Geunchogo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_4_variant_3_근초고왕_(Geunchogo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_4_variant_4_근초고왕_(Geunchogo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_5_variant_0_근초고왕_(Geunchogo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_5_variant_1_근초고왕_(Geunchogo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_5_variant_2_근초고왕_(Geunchogo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_5_variant_3_근초고왕_(Geunchogo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_5_variant_4_근초고왕_(Geunchogo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_6_variant_0_근초고왕_(Geunchogo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_6_variant_1_근초고왕_(Geunchogo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_6_variant_2_근초고왕_(Geunchogo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_6_variant_3_근초고왕_(Geunchogo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_018_style_6_variant_4_근초고왕_(Geunchogo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "018",
      "카테고리": "캐릭터",
      "이름(명칭)": "근초고왕 (Geunchogo)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"칠지도",
      "비고(용도/특징)": "황금 투구"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_0_variant_0_계백_(Gyebaek)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_0_variant_1_계백_(Gyebaek)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_0_variant_2_계백_(Gyebaek)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_0_variant_3_계백_(Gyebaek)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_0_variant_4_계백_(Gyebaek)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_1_variant_0_계백_(Gyebaek)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_1_variant_1_계백_(Gyebaek)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_1_variant_2_계백_(Gyebaek)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_1_variant_3_계백_(Gyebaek)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_1_variant_4_계백_(Gyebaek)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_2_variant_0_계백_(Gyebaek)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_2_variant_1_계백_(Gyebaek)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_2_variant_2_계백_(Gyebaek)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_2_variant_3_계백_(Gyebaek)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_2_variant_4_계백_(Gyebaek)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_3_variant_0_계백_(Gyebaek)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_3_variant_1_계백_(Gyebaek)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_3_variant_2_계백_(Gyebaek)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_3_variant_3_계백_(Gyebaek)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_3_variant_4_계백_(Gyebaek)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_4_variant_0_계백_(Gyebaek)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_4_variant_1_계백_(Gyebaek)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_4_variant_2_계백_(Gyebaek)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_4_variant_3_계백_(Gyebaek)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_4_variant_4_계백_(Gyebaek)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_5_variant_0_계백_(Gyebaek)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_5_variant_1_계백_(Gyebaek)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_5_variant_2_계백_(Gyebaek)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_5_variant_3_계백_(Gyebaek)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_5_variant_4_계백_(Gyebaek)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_6_variant_0_계백_(Gyebaek)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_6_variant_1_계백_(Gyebaek)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_6_variant_2_계백_(Gyebaek)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_6_variant_3_계백_(Gyebaek)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_019_style_6_variant_4_계백_(Gyebaek)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "019",
      "카테고리": "캐릭터",
      "이름(명칭)": "계백 (Gyebaek)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"황산벌",
      "비고(용도/특징)": "가족의 결의"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_0_variant_0_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_0_variant_1_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_0_variant_2_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_0_variant_3_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_0_variant_4_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_1_variant_0_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_1_variant_1_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_1_variant_2_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_1_variant_3_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_1_variant_4_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_2_variant_0_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_2_variant_1_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_2_variant_2_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_2_variant_3_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_2_variant_4_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_3_variant_0_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_3_variant_1_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_3_variant_2_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_3_variant_3_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_3_variant_4_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_4_variant_0_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_4_variant_1_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_4_variant_2_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_4_variant_3_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_4_variant_4_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_5_variant_0_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_5_variant_1_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_5_variant_2_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_5_variant_3_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_5_variant_4_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_6_variant_0_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_6_variant_1_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_6_variant_2_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_6_variant_3_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_020_style_6_variant_4_도미의_처_(Domi's_Wife)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "020",
      "카테고리": "캐릭터",
      "이름(명칭)": "도미의 처 (Domi's Wife)",
      "시대/배경": "백제",
      "핵심 디자인 키워드 (3개)": "\"배",
      "비고(용도/특징)": "정절"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_0_variant_0_수로왕_(Suro)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_0_variant_1_수로왕_(Suro)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_0_variant_2_수로왕_(Suro)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_0_variant_3_수로왕_(Suro)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_0_variant_4_수로왕_(Suro)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_1_variant_0_수로왕_(Suro)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_1_variant_1_수로왕_(Suro)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_1_variant_2_수로왕_(Suro)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_1_variant_3_수로왕_(Suro)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_1_variant_4_수로왕_(Suro)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_2_variant_0_수로왕_(Suro)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_2_variant_1_수로왕_(Suro)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_2_variant_2_수로왕_(Suro)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_2_variant_3_수로왕_(Suro)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_2_variant_4_수로왕_(Suro)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_3_variant_0_수로왕_(Suro)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_3_variant_1_수로왕_(Suro)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_3_variant_2_수로왕_(Suro)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_3_variant_3_수로왕_(Suro)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_3_variant_4_수로왕_(Suro)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_4_variant_0_수로왕_(Suro)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_4_variant_1_수로왕_(Suro)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_4_variant_2_수로왕_(Suro)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_4_variant_3_수로왕_(Suro)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_4_variant_4_수로왕_(Suro)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_5_variant_0_수로왕_(Suro)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_5_variant_1_수로왕_(Suro)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_5_variant_2_수로왕_(Suro)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_5_variant_3_수로왕_(Suro)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_5_variant_4_수로왕_(Suro)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_6_variant_0_수로왕_(Suro)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_6_variant_1_수로왕_(Suro)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_6_variant_2_수로왕_(Suro)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_6_variant_3_수로왕_(Suro)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_021_style_6_variant_4_수로왕_(Suro)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "021",
      "카테고리": "캐릭터",
      "이름(명칭)": "수로왕 (Suro)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"황금 알",
      "비고(용도/특징)": "거북이"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_0_variant_0_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_0_variant_1_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_0_variant_2_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_0_variant_3_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_0_variant_4_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_1_variant_0_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_1_variant_1_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_1_variant_2_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_1_variant_3_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_1_variant_4_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_2_variant_0_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_2_variant_1_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_2_variant_2_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_2_variant_3_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_2_variant_4_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_3_variant_0_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_3_variant_1_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_3_variant_2_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_3_variant_3_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_3_variant_4_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_4_variant_0_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_4_variant_1_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_4_variant_2_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_4_variant_3_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_4_variant_4_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_5_variant_0_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_5_variant_1_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_5_variant_2_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_5_variant_3_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_5_variant_4_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_6_variant_0_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_6_variant_1_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_6_variant_2_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_6_variant_3_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_022_style_6_variant_4_허황옥_(Heo_Hwang-ok)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "022",
      "카테고리": "캐릭터",
      "이름(명칭)": "허황옥 (Heo Hwang-ok)",
      "시대/배경": "가야",
      "핵심 디자인 키워드 (3개)": "\"파사석탑",
      "비고(용도/특징)": "비단길"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_0_variant_0_궁예_(Gung_Ye)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_0_variant_1_궁예_(Gung_Ye)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_0_variant_2_궁예_(Gung_Ye)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_0_variant_3_궁예_(Gung_Ye)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_0_variant_4_궁예_(Gung_Ye)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_1_variant_0_궁예_(Gung_Ye)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_1_variant_1_궁예_(Gung_Ye)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_1_variant_2_궁예_(Gung_Ye)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_1_variant_3_궁예_(Gung_Ye)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_1_variant_4_궁예_(Gung_Ye)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_2_variant_0_궁예_(Gung_Ye)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_2_variant_1_궁예_(Gung_Ye)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_2_variant_2_궁예_(Gung_Ye)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_2_variant_3_궁예_(Gung_Ye)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_2_variant_4_궁예_(Gung_Ye)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_3_variant_0_궁예_(Gung_Ye)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_3_variant_1_궁예_(Gung_Ye)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_3_variant_2_궁예_(Gung_Ye)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_3_variant_3_궁예_(Gung_Ye)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_3_variant_4_궁예_(Gung_Ye)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_4_variant_0_궁예_(Gung_Ye)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_4_variant_1_궁예_(Gung_Ye)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_4_variant_2_궁예_(Gung_Ye)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_4_variant_3_궁예_(Gung_Ye)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_4_variant_4_궁예_(Gung_Ye)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_5_variant_0_궁예_(Gung_Ye)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_5_variant_1_궁예_(Gung_Ye)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_5_variant_2_궁예_(Gung_Ye)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_5_variant_3_궁예_(Gung_Ye)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_5_variant_4_궁예_(Gung_Ye)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_6_variant_0_궁예_(Gung_Ye)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_6_variant_1_궁예_(Gung_Ye)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_6_variant_2_궁예_(Gung_Ye)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_6_variant_3_궁예_(Gung_Ye)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_023_style_6_variant_4_궁예_(Gung_Ye)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "023",
      "카테고리": "캐릭터",
      "이름(명칭)": "궁예 (Gung Ye)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"안대",
      "비고(용도/특징)": "금색 승복"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_0_variant_0_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_0_variant_1_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_0_variant_2_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_0_variant_3_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_0_variant_4_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_1_variant_0_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_1_variant_1_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_1_variant_2_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_1_variant_3_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_1_variant_4_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_2_variant_0_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_2_variant_1_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_2_variant_2_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_2_variant_3_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_2_variant_4_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_3_variant_0_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_3_variant_1_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_3_variant_2_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_3_variant_3_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_3_variant_4_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_4_variant_0_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_4_variant_1_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_4_variant_2_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_4_variant_3_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_4_variant_4_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_5_variant_0_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_5_variant_1_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_5_variant_2_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_5_variant_3_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_5_variant_4_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_6_variant_0_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_6_variant_1_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_6_variant_2_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_6_variant_3_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_024_style_6_variant_4_견훤_(Gyeon_Hwon)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "024",
      "카테고리": "캐릭터",
      "이름(명칭)": "견훤 (Gyeon Hwon)",
      "시대/배경": "후삼국",
      "핵심 디자인 키워드 (3개)": "\"지렁이 설화",
      "비고(용도/특징)": "붉은 갑옷"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_0_variant_0_왕건_(Wang_Geon)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_0_variant_1_왕건_(Wang_Geon)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_0_variant_2_왕건_(Wang_Geon)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_0_variant_3_왕건_(Wang_Geon)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_0_variant_4_왕건_(Wang_Geon)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_1_variant_0_왕건_(Wang_Geon)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_1_variant_1_왕건_(Wang_Geon)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_1_variant_2_왕건_(Wang_Geon)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_1_variant_3_왕건_(Wang_Geon)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_1_variant_4_왕건_(Wang_Geon)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_2_variant_0_왕건_(Wang_Geon)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_2_variant_1_왕건_(Wang_Geon)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_2_variant_2_왕건_(Wang_Geon)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_2_variant_3_왕건_(Wang_Geon)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_2_variant_4_왕건_(Wang_Geon)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_3_variant_0_왕건_(Wang_Geon)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_3_variant_1_왕건_(Wang_Geon)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_3_variant_2_왕건_(Wang_Geon)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_3_variant_3_왕건_(Wang_Geon)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_3_variant_4_왕건_(Wang_Geon)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_4_variant_0_왕건_(Wang_Geon)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_4_variant_1_왕건_(Wang_Geon)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_4_variant_2_왕건_(Wang_Geon)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_4_variant_3_왕건_(Wang_Geon)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_4_variant_4_왕건_(Wang_Geon)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_5_variant_0_왕건_(Wang_Geon)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_5_variant_1_왕건_(Wang_Geon)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_5_variant_2_왕건_(Wang_Geon)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_5_variant_3_왕건_(Wang_Geon)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_5_variant_4_왕건_(Wang_Geon)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_6_variant_0_왕건_(Wang_Geon)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_6_variant_1_왕건_(Wang_Geon)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_6_variant_2_왕건_(Wang_Geon)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_6_variant_3_왕건_(Wang_Geon)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_025_style_6_variant_4_왕건_(Wang_Geon)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "025",
      "카테고리": "캐릭터",
      "이름(명칭)": "왕건 (Wang Geon)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"포용",
      "비고(용도/특징)": "해상 무역"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_0_variant_0_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_0_variant_1_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_0_variant_2_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_0_variant_3_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_0_variant_4_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_1_variant_0_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_1_variant_1_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_1_variant_2_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_1_variant_3_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_1_variant_4_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_2_variant_0_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_2_variant_1_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_2_variant_2_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_2_variant_3_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_2_variant_4_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_3_variant_0_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_3_variant_1_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_3_variant_2_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_3_variant_3_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_3_variant_4_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_4_variant_0_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_4_variant_1_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_4_variant_2_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_4_variant_3_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_4_variant_4_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_5_variant_0_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_5_variant_1_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_5_variant_2_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_5_variant_3_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_5_variant_4_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_6_variant_0_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_6_variant_1_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_6_variant_2_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_6_variant_3_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_026_style_6_variant_4_강감찬_(Gang_Gam-chan)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "026",
      "카테고리": "캐릭터",
      "이름(명칭)": "강감찬 (Gang Gam-chan)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"귀주대첩",
      "비고(용도/특징)": "벼락"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_0_variant_0_최영_(Choi_Yeong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_0_variant_1_최영_(Choi_Yeong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_0_variant_2_최영_(Choi_Yeong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_0_variant_3_최영_(Choi_Yeong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_0_variant_4_최영_(Choi_Yeong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_1_variant_0_최영_(Choi_Yeong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_1_variant_1_최영_(Choi_Yeong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_1_variant_2_최영_(Choi_Yeong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_1_variant_3_최영_(Choi_Yeong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_1_variant_4_최영_(Choi_Yeong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_2_variant_0_최영_(Choi_Yeong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_2_variant_1_최영_(Choi_Yeong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_2_variant_2_최영_(Choi_Yeong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_2_variant_3_최영_(Choi_Yeong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_2_variant_4_최영_(Choi_Yeong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_3_variant_0_최영_(Choi_Yeong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_3_variant_1_최영_(Choi_Yeong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_3_variant_2_최영_(Choi_Yeong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_3_variant_3_최영_(Choi_Yeong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_3_variant_4_최영_(Choi_Yeong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_4_variant_0_최영_(Choi_Yeong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_4_variant_1_최영_(Choi_Yeong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_4_variant_2_최영_(Choi_Yeong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_4_variant_3_최영_(Choi_Yeong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_4_variant_4_최영_(Choi_Yeong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_5_variant_0_최영_(Choi_Yeong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_5_variant_1_최영_(Choi_Yeong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_5_variant_2_최영_(Choi_Yeong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_5_variant_3_최영_(Choi_Yeong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_5_variant_4_최영_(Choi_Yeong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_6_variant_0_최영_(Choi_Yeong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_6_variant_1_최영_(Choi_Yeong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_6_variant_2_최영_(Choi_Yeong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_6_variant_3_최영_(Choi_Yeong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_027_style_6_variant_4_최영_(Choi_Yeong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "027",
      "카테고리": "캐릭터",
      "이름(명칭)": "최영 (Choi Yeong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"황금 보기를 돌같이",
      "비고(용도/특징)": "대도"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_0_variant_0_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_0_variant_1_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_0_variant_2_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_0_variant_3_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_0_variant_4_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_1_variant_0_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_1_variant_1_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_1_variant_2_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_1_variant_3_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_1_variant_4_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_2_variant_0_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_2_variant_1_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_2_variant_2_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_2_variant_3_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_2_variant_4_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_3_variant_0_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_3_variant_1_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_3_variant_2_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_3_variant_3_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_3_variant_4_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_4_variant_0_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_4_variant_1_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_4_variant_2_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_4_variant_3_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_4_variant_4_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_5_variant_0_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_5_variant_1_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_5_variant_2_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_5_variant_3_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_5_variant_4_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_6_variant_0_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_6_variant_1_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_6_variant_2_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_6_variant_3_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_028_style_6_variant_4_정몽주_(Jeong_Mong-ju)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "028",
      "카테고리": "캐릭터",
      "이름(명칭)": "정몽주 (Jeong Mong-ju)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"단심가",
      "비고(용도/특징)": "대나무"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_0_variant_0_기황후_(Empress_Gi)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_0_variant_1_기황후_(Empress_Gi)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_0_variant_2_기황후_(Empress_Gi)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_0_variant_3_기황후_(Empress_Gi)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_0_variant_4_기황후_(Empress_Gi)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_1_variant_0_기황후_(Empress_Gi)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_1_variant_1_기황후_(Empress_Gi)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_1_variant_2_기황후_(Empress_Gi)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_1_variant_3_기황후_(Empress_Gi)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_1_variant_4_기황후_(Empress_Gi)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_2_variant_0_기황후_(Empress_Gi)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_2_variant_1_기황후_(Empress_Gi)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_2_variant_2_기황후_(Empress_Gi)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_2_variant_3_기황후_(Empress_Gi)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_2_variant_4_기황후_(Empress_Gi)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_3_variant_0_기황후_(Empress_Gi)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_3_variant_1_기황후_(Empress_Gi)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_3_variant_2_기황후_(Empress_Gi)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_3_variant_3_기황후_(Empress_Gi)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_3_variant_4_기황후_(Empress_Gi)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_4_variant_0_기황후_(Empress_Gi)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_4_variant_1_기황후_(Empress_Gi)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_4_variant_2_기황후_(Empress_Gi)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_4_variant_3_기황후_(Empress_Gi)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_4_variant_4_기황후_(Empress_Gi)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_5_variant_0_기황후_(Empress_Gi)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_5_variant_1_기황후_(Empress_Gi)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_5_variant_2_기황후_(Empress_Gi)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_5_variant_3_기황후_(Empress_Gi)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_5_variant_4_기황후_(Empress_Gi)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_6_variant_0_기황후_(Empress_Gi)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_6_variant_1_기황후_(Empress_Gi)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_6_variant_2_기황후_(Empress_Gi)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_6_variant_3_기황후_(Empress_Gi)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_029_style_6_variant_4_기황후_(Empress_Gi)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "029",
      "카테고리": "캐릭터",
      "이름(명칭)": "기황후 (Empress Gi)",
      "시대/배경": "고려/원",
      "핵심 디자인 키워드 (3개)": "\"원나라 복식",
      "비고(용도/특징)": "권력"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_0_variant_0_묘청_(Myocheong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_0_variant_1_묘청_(Myocheong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_0_variant_2_묘청_(Myocheong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_0_variant_3_묘청_(Myocheong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_0_variant_4_묘청_(Myocheong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_1_variant_0_묘청_(Myocheong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_1_variant_1_묘청_(Myocheong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_1_variant_2_묘청_(Myocheong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_1_variant_3_묘청_(Myocheong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_1_variant_4_묘청_(Myocheong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_2_variant_0_묘청_(Myocheong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_2_variant_1_묘청_(Myocheong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_2_variant_2_묘청_(Myocheong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_2_variant_3_묘청_(Myocheong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_2_variant_4_묘청_(Myocheong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_3_variant_0_묘청_(Myocheong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_3_variant_1_묘청_(Myocheong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_3_variant_2_묘청_(Myocheong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_3_variant_3_묘청_(Myocheong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_3_variant_4_묘청_(Myocheong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_4_variant_0_묘청_(Myocheong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_4_variant_1_묘청_(Myocheong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_4_variant_2_묘청_(Myocheong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_4_variant_3_묘청_(Myocheong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_4_variant_4_묘청_(Myocheong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_5_variant_0_묘청_(Myocheong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_5_variant_1_묘청_(Myocheong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_5_variant_2_묘청_(Myocheong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_5_variant_3_묘청_(Myocheong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_5_variant_4_묘청_(Myocheong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_6_variant_0_묘청_(Myocheong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_6_variant_1_묘청_(Myocheong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_6_variant_2_묘청_(Myocheong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_6_variant_3_묘청_(Myocheong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_030_style_6_variant_4_묘청_(Myocheong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "030",
      "카테고리": "캐릭터",
      "이름(명칭)": "묘청 (Myocheong)",
      "시대/배경": "고려",
      "핵심 디자인 키워드 (3개)": "\"팔천당",
      "비고(용도/특징)": "서경 이동"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_0_variant_0_세종대왕_(Sejong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_0_variant_1_세종대왕_(Sejong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_0_variant_2_세종대왕_(Sejong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_0_variant_3_세종대왕_(Sejong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_0_variant_4_세종대왕_(Sejong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_1_variant_0_세종대왕_(Sejong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_1_variant_1_세종대왕_(Sejong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_1_variant_2_세종대왕_(Sejong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_1_variant_3_세종대왕_(Sejong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_1_variant_4_세종대왕_(Sejong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_2_variant_0_세종대왕_(Sejong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_2_variant_1_세종대왕_(Sejong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_2_variant_2_세종대왕_(Sejong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_2_variant_3_세종대왕_(Sejong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_2_variant_4_세종대왕_(Sejong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_3_variant_0_세종대왕_(Sejong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_3_variant_1_세종대왕_(Sejong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_3_variant_2_세종대왕_(Sejong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_3_variant_3_세종대왕_(Sejong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_3_variant_4_세종대왕_(Sejong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_4_variant_0_세종대왕_(Sejong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_4_variant_1_세종대왕_(Sejong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_4_variant_2_세종대왕_(Sejong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_4_variant_3_세종대왕_(Sejong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_4_variant_4_세종대왕_(Sejong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_5_variant_0_세종대왕_(Sejong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_5_variant_1_세종대왕_(Sejong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_5_variant_2_세종대왕_(Sejong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_5_variant_3_세종대왕_(Sejong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_5_variant_4_세종대왕_(Sejong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_6_variant_0_세종대왕_(Sejong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_6_variant_1_세종대왕_(Sejong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_6_variant_2_세종대왕_(Sejong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_6_variant_3_세종대왕_(Sejong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_031_style_6_variant_4_세종대왕_(Sejong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "031",
      "카테고리": "캐릭터",
      "이름(명칭)": "세종대왕 (Sejong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"한글",
      "비고(용도/특징)": "일월오봉도"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_0_variant_0_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_0_variant_1_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_0_variant_2_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_0_variant_3_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_0_variant_4_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_1_variant_0_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_1_variant_1_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_1_variant_2_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_1_variant_3_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_1_variant_4_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_2_variant_0_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_2_variant_1_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_2_variant_2_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_2_variant_3_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_2_variant_4_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_3_variant_0_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_3_variant_1_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_3_variant_2_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_3_variant_3_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_3_variant_4_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_4_variant_0_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_4_variant_1_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_4_variant_2_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_4_variant_3_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_4_variant_4_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_5_variant_0_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_5_variant_1_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_5_variant_2_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_5_variant_3_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_5_variant_4_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_6_variant_0_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_6_variant_1_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_6_variant_2_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_6_variant_3_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_032_style_6_variant_4_이순신_(Yi_Sun-sin)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "032",
      "카테고리": "캐릭터",
      "이름(명칭)": "이순신 (Yi Sun-sin)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거북선",
      "비고(용도/특징)": "장검"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_0_variant_0_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_0_variant_1_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_0_variant_2_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_0_variant_3_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_0_variant_4_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_1_variant_0_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_1_variant_1_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_1_variant_2_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_1_variant_3_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_1_variant_4_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_2_variant_0_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_2_variant_1_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_2_variant_2_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_2_variant_3_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_2_variant_4_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_3_variant_0_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_3_variant_1_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_3_variant_2_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_3_variant_3_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_3_variant_4_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_4_variant_0_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_4_variant_1_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_4_variant_2_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_4_variant_3_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_4_variant_4_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_5_variant_0_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_5_variant_1_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_5_variant_2_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_5_variant_3_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_5_variant_4_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_6_variant_0_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_6_variant_1_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_6_variant_2_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_6_variant_3_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_033_style_6_variant_4_장영실_(Jang_Yeong-sil)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "033",
      "카테고리": "캐릭터",
      "이름(명칭)": "장영실 (Jang Yeong-sil)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"물시계",
      "비고(용도/특징)": "태엽"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_0_variant_0_황진이_(Hwang_Jini)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_0_variant_1_황진이_(Hwang_Jini)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_0_variant_2_황진이_(Hwang_Jini)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_0_variant_3_황진이_(Hwang_Jini)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_0_variant_4_황진이_(Hwang_Jini)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_1_variant_0_황진이_(Hwang_Jini)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_1_variant_1_황진이_(Hwang_Jini)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_1_variant_2_황진이_(Hwang_Jini)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_1_variant_3_황진이_(Hwang_Jini)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_1_variant_4_황진이_(Hwang_Jini)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_2_variant_0_황진이_(Hwang_Jini)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_2_variant_1_황진이_(Hwang_Jini)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_2_variant_2_황진이_(Hwang_Jini)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_2_variant_3_황진이_(Hwang_Jini)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_2_variant_4_황진이_(Hwang_Jini)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_3_variant_0_황진이_(Hwang_Jini)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_3_variant_1_황진이_(Hwang_Jini)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_3_variant_2_황진이_(Hwang_Jini)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_3_variant_3_황진이_(Hwang_Jini)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_3_variant_4_황진이_(Hwang_Jini)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_4_variant_0_황진이_(Hwang_Jini)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_4_variant_1_황진이_(Hwang_Jini)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_4_variant_2_황진이_(Hwang_Jini)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_4_variant_3_황진이_(Hwang_Jini)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_4_variant_4_황진이_(Hwang_Jini)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_5_variant_0_황진이_(Hwang_Jini)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_5_variant_1_황진이_(Hwang_Jini)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_5_variant_2_황진이_(Hwang_Jini)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_5_variant_3_황진이_(Hwang_Jini)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_5_variant_4_황진이_(Hwang_Jini)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_6_variant_0_황진이_(Hwang_Jini)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_6_variant_1_황진이_(Hwang_Jini)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_6_variant_2_황진이_(Hwang_Jini)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_6_variant_3_황진이_(Hwang_Jini)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_034_style_6_variant_4_황진이_(Hwang_Jini)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "034",
      "카테고리": "캐릭터",
      "이름(명칭)": "황진이 (Hwang Jini)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거문고",
      "비고(용도/특징)": "가체"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_0_variant_0_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_0_variant_1_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_0_variant_2_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_0_variant_3_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_0_variant_4_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_1_variant_0_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_1_variant_1_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_1_variant_2_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_1_variant_3_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_1_variant_4_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_2_variant_0_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_2_variant_1_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_2_variant_2_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_2_variant_3_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_2_variant_4_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_3_variant_0_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_3_variant_1_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_3_variant_2_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_3_variant_3_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_3_variant_4_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_4_variant_0_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_4_variant_1_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_4_variant_2_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_4_variant_3_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_4_variant_4_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_5_variant_0_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_5_variant_1_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_5_variant_2_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_5_variant_3_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_5_variant_4_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_6_variant_0_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_6_variant_1_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_6_variant_2_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_6_variant_3_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_035_style_6_variant_4_임꺽정_(Im_Kkeokjeong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "035",
      "카테고리": "캐릭터",
      "이름(명칭)": "임꺽정 (Im Kkeokjeong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"푸줏칼",
      "비고(용도/특징)": "산적"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_0_variant_0_홍길동_(Hong_Gildong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_0_variant_1_홍길동_(Hong_Gildong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_0_variant_2_홍길동_(Hong_Gildong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_0_variant_3_홍길동_(Hong_Gildong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_0_variant_4_홍길동_(Hong_Gildong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_1_variant_0_홍길동_(Hong_Gildong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_1_variant_1_홍길동_(Hong_Gildong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_1_variant_2_홍길동_(Hong_Gildong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_1_variant_3_홍길동_(Hong_Gildong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_1_variant_4_홍길동_(Hong_Gildong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_2_variant_0_홍길동_(Hong_Gildong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_2_variant_1_홍길동_(Hong_Gildong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_2_variant_2_홍길동_(Hong_Gildong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_2_variant_3_홍길동_(Hong_Gildong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_2_variant_4_홍길동_(Hong_Gildong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_3_variant_0_홍길동_(Hong_Gildong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_3_variant_1_홍길동_(Hong_Gildong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_3_variant_2_홍길동_(Hong_Gildong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_3_variant_3_홍길동_(Hong_Gildong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_3_variant_4_홍길동_(Hong_Gildong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_4_variant_0_홍길동_(Hong_Gildong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_4_variant_1_홍길동_(Hong_Gildong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_4_variant_2_홍길동_(Hong_Gildong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_4_variant_3_홍길동_(Hong_Gildong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_4_variant_4_홍길동_(Hong_Gildong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_5_variant_0_홍길동_(Hong_Gildong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_5_variant_1_홍길동_(Hong_Gildong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_5_variant_2_홍길동_(Hong_Gildong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_5_variant_3_홍길동_(Hong_Gildong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_5_variant_4_홍길동_(Hong_Gildong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_6_variant_0_홍길동_(Hong_Gildong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_6_variant_1_홍길동_(Hong_Gildong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_6_variant_2_홍길동_(Hong_Gildong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_6_variant_3_홍길동_(Hong_Gildong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_036_style_6_variant_4_홍길동_(Hong_Gildong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "036",
      "카테고리": "캐릭터",
      "이름(명칭)": "홍길동 (Hong Gildong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"도술",
      "비고(용도/특징)": "분신"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_0_variant_0_허준_(Heo_Jun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_0_variant_1_허준_(Heo_Jun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_0_variant_2_허준_(Heo_Jun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_0_variant_3_허준_(Heo_Jun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_0_variant_4_허준_(Heo_Jun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_1_variant_0_허준_(Heo_Jun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_1_variant_1_허준_(Heo_Jun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_1_variant_2_허준_(Heo_Jun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_1_variant_3_허준_(Heo_Jun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_1_variant_4_허준_(Heo_Jun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_2_variant_0_허준_(Heo_Jun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_2_variant_1_허준_(Heo_Jun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_2_variant_2_허준_(Heo_Jun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_2_variant_3_허준_(Heo_Jun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_2_variant_4_허준_(Heo_Jun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_3_variant_0_허준_(Heo_Jun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_3_variant_1_허준_(Heo_Jun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_3_variant_2_허준_(Heo_Jun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_3_variant_3_허준_(Heo_Jun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_3_variant_4_허준_(Heo_Jun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_4_variant_0_허준_(Heo_Jun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_4_variant_1_허준_(Heo_Jun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_4_variant_2_허준_(Heo_Jun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_4_variant_3_허준_(Heo_Jun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_4_variant_4_허준_(Heo_Jun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_5_variant_0_허준_(Heo_Jun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_5_variant_1_허준_(Heo_Jun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_5_variant_2_허준_(Heo_Jun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_5_variant_3_허준_(Heo_Jun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_5_variant_4_허준_(Heo_Jun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_6_variant_0_허준_(Heo_Jun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_6_variant_1_허준_(Heo_Jun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_6_variant_2_허준_(Heo_Jun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_6_variant_3_허준_(Heo_Jun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_037_style_6_variant_4_허준_(Heo_Jun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "037",
      "카테고리": "캐릭터",
      "이름(명칭)": "허준 (Heo Jun)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"동의보감",
      "비고(용도/특징)": "약탕기"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_0_variant_0_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_0_variant_1_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_0_variant_2_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_0_variant_3_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_0_variant_4_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_1_variant_0_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_1_variant_1_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_1_variant_2_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_1_variant_3_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_1_variant_4_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_2_variant_0_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_2_variant_1_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_2_variant_2_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_2_variant_3_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_2_variant_4_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_3_variant_0_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_3_variant_1_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_3_variant_2_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_3_variant_3_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_3_variant_4_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_4_variant_0_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_4_variant_1_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_4_variant_2_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_4_variant_3_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_4_variant_4_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_5_variant_0_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_5_variant_1_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_5_variant_2_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_5_variant_3_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_5_variant_4_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_6_variant_0_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_6_variant_1_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_6_variant_2_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_6_variant_3_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_038_style_6_variant_4_정약용_(Jeong_Yak-yong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "038",
      "카테고리": "캐릭터",
      "이름(명칭)": "정약용 (Jeong Yak-yong)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거중기",
      "비고(용도/특징)": "책 더미"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_0_variant_0_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_0_variant_1_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_0_variant_2_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_0_variant_3_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_0_variant_4_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_1_variant_0_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_1_variant_1_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_1_variant_2_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_1_variant_3_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_1_variant_4_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_2_variant_0_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_2_variant_1_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_2_variant_2_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_2_variant_3_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_2_variant_4_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_3_variant_0_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_3_variant_1_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_3_variant_2_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_3_variant_3_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_3_variant_4_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_4_variant_0_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_4_variant_1_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_4_variant_2_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_4_variant_3_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_4_variant_4_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_5_variant_0_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_5_variant_1_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_5_variant_2_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_5_variant_3_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_5_variant_4_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_6_variant_0_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_6_variant_1_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_6_variant_2_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_6_variant_3_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_039_style_6_variant_4_전우치_(Jeon_Woo-chi)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "039",
      "카테고리": "캐릭터",
      "이름(명칭)": "전우치 (Jeon Woo-chi)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"그림 속 여우",
      "비고(용도/특징)": "족자"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_0_variant_0_논개_(Nongae)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_0_variant_1_논개_(Nongae)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_0_variant_2_논개_(Nongae)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_0_variant_3_논개_(Nongae)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_0_variant_4_논개_(Nongae)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_1_variant_0_논개_(Nongae)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_1_variant_1_논개_(Nongae)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_1_variant_2_논개_(Nongae)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_1_variant_3_논개_(Nongae)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_1_variant_4_논개_(Nongae)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_2_variant_0_논개_(Nongae)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_2_variant_1_논개_(Nongae)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_2_variant_2_논개_(Nongae)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_2_variant_3_논개_(Nongae)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_2_variant_4_논개_(Nongae)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_3_variant_0_논개_(Nongae)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_3_variant_1_논개_(Nongae)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_3_variant_2_논개_(Nongae)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_3_variant_3_논개_(Nongae)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_3_variant_4_논개_(Nongae)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_4_variant_0_논개_(Nongae)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_4_variant_1_논개_(Nongae)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_4_variant_2_논개_(Nongae)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_4_variant_3_논개_(Nongae)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_4_variant_4_논개_(Nongae)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_5_variant_0_논개_(Nongae)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_5_variant_1_논개_(Nongae)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_5_variant_2_논개_(Nongae)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_5_variant_3_논개_(Nongae)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_5_variant_4_논개_(Nongae)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_6_variant_0_논개_(Nongae)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_6_variant_1_논개_(Nongae)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_6_variant_2_논개_(Nongae)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_6_variant_3_논개_(Nongae)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_040_style_6_variant_4_논개_(Nongae)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "440",
      "카테고리": "캐릭터",
      "이름(명칭)": "논개 (Nongae)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"가락지",
      "비고(용도/특징)": "푸른 치마"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_0_variant_0_심청_(Sim_Cheong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_0_variant_1_심청_(Sim_Cheong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_0_variant_2_심청_(Sim_Cheong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_0_variant_3_심청_(Sim_Cheong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_0_variant_4_심청_(Sim_Cheong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_1_variant_0_심청_(Sim_Cheong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_1_variant_1_심청_(Sim_Cheong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_1_variant_2_심청_(Sim_Cheong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_1_variant_3_심청_(Sim_Cheong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_1_variant_4_심청_(Sim_Cheong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_2_variant_0_심청_(Sim_Cheong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_2_variant_1_심청_(Sim_Cheong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_2_variant_2_심청_(Sim_Cheong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_2_variant_3_심청_(Sim_Cheong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_2_variant_4_심청_(Sim_Cheong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_3_variant_0_심청_(Sim_Cheong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_3_variant_1_심청_(Sim_Cheong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_3_variant_2_심청_(Sim_Cheong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_3_variant_3_심청_(Sim_Cheong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_3_variant_4_심청_(Sim_Cheong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_4_variant_0_심청_(Sim_Cheong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_4_variant_1_심청_(Sim_Cheong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_4_variant_2_심청_(Sim_Cheong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_4_variant_3_심청_(Sim_Cheong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_4_variant_4_심청_(Sim_Cheong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_5_variant_0_심청_(Sim_Cheong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_5_variant_1_심청_(Sim_Cheong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_5_variant_2_심청_(Sim_Cheong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_5_variant_3_심청_(Sim_Cheong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_5_variant_4_심청_(Sim_Cheong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_6_variant_0_심청_(Sim_Cheong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_6_variant_1_심청_(Sim_Cheong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_6_variant_2_심청_(Sim_Cheong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_6_variant_3_심청_(Sim_Cheong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_041_style_6_variant_4_심청_(Sim_Cheong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "041",
      "카테고리": "캐릭터",
      "이름(명칭)": "심청 (Sim Cheong)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"연꽃",
      "비고(용도/특징)": "인당수"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_0_variant_0_흥부_(Heungbu)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_0_variant_1_흥부_(Heungbu)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_0_variant_2_흥부_(Heungbu)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_0_variant_3_흥부_(Heungbu)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_0_variant_4_흥부_(Heungbu)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_1_variant_0_흥부_(Heungbu)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_1_variant_1_흥부_(Heungbu)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_1_variant_2_흥부_(Heungbu)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_1_variant_3_흥부_(Heungbu)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_1_variant_4_흥부_(Heungbu)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_2_variant_0_흥부_(Heungbu)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_2_variant_1_흥부_(Heungbu)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_2_variant_2_흥부_(Heungbu)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_2_variant_3_흥부_(Heungbu)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_2_variant_4_흥부_(Heungbu)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_3_variant_0_흥부_(Heungbu)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_3_variant_1_흥부_(Heungbu)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_3_variant_2_흥부_(Heungbu)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_3_variant_3_흥부_(Heungbu)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_3_variant_4_흥부_(Heungbu)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_4_variant_0_흥부_(Heungbu)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_4_variant_1_흥부_(Heungbu)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_4_variant_2_흥부_(Heungbu)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_4_variant_3_흥부_(Heungbu)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_4_variant_4_흥부_(Heungbu)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_5_variant_0_흥부_(Heungbu)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_5_variant_1_흥부_(Heungbu)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_5_variant_2_흥부_(Heungbu)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_5_variant_3_흥부_(Heungbu)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_5_variant_4_흥부_(Heungbu)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_6_variant_0_흥부_(Heungbu)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_6_variant_1_흥부_(Heungbu)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_6_variant_2_흥부_(Heungbu)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_6_variant_3_흥부_(Heungbu)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_042_style_6_variant_4_흥부_(Heungbu)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "042",
      "카테고리": "캐릭터",
      "이름(명칭)": "흥부 (Heungbu)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"제비 다리",
      "비고(용도/특징)": "박씨"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_0_variant_0_춘향_(Chunhyang)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_0_variant_1_춘향_(Chunhyang)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_0_variant_2_춘향_(Chunhyang)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_0_variant_3_춘향_(Chunhyang)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_0_variant_4_춘향_(Chunhyang)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_1_variant_0_춘향_(Chunhyang)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_1_variant_1_춘향_(Chunhyang)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_1_variant_2_춘향_(Chunhyang)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_1_variant_3_춘향_(Chunhyang)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_1_variant_4_춘향_(Chunhyang)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_2_variant_0_춘향_(Chunhyang)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_2_variant_1_춘향_(Chunhyang)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_2_variant_2_춘향_(Chunhyang)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_2_variant_3_춘향_(Chunhyang)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_2_variant_4_춘향_(Chunhyang)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_3_variant_0_춘향_(Chunhyang)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_3_variant_1_춘향_(Chunhyang)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_3_variant_2_춘향_(Chunhyang)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_3_variant_3_춘향_(Chunhyang)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_3_variant_4_춘향_(Chunhyang)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_4_variant_0_춘향_(Chunhyang)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_4_variant_1_춘향_(Chunhyang)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_4_variant_2_춘향_(Chunhyang)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_4_variant_3_춘향_(Chunhyang)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_4_variant_4_춘향_(Chunhyang)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_5_variant_0_춘향_(Chunhyang)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_5_variant_1_춘향_(Chunhyang)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_5_variant_2_춘향_(Chunhyang)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_5_variant_3_춘향_(Chunhyang)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_5_variant_4_춘향_(Chunhyang)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_6_variant_0_춘향_(Chunhyang)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_6_variant_1_춘향_(Chunhyang)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_6_variant_2_춘향_(Chunhyang)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_6_variant_3_춘향_(Chunhyang)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_043_style_6_variant_4_춘향_(Chunhyang)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "043",
      "카테고리": "캐릭터",
      "이름(명칭)": "춘향 (Chunhyang)",
      "시대/배경": "설화",
      "핵심 디자인 키워드 (3개)": "\"칼(목 형구)",
      "비고(용도/특징)": "편지"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_0_variant_0_박문수_(Bak_Mun-su)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_0_variant_1_박문수_(Bak_Mun-su)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_0_variant_2_박문수_(Bak_Mun-su)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_0_variant_3_박문수_(Bak_Mun-su)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_0_variant_4_박문수_(Bak_Mun-su)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_1_variant_0_박문수_(Bak_Mun-su)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_1_variant_1_박문수_(Bak_Mun-su)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_1_variant_2_박문수_(Bak_Mun-su)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_1_variant_3_박문수_(Bak_Mun-su)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_1_variant_4_박문수_(Bak_Mun-su)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_2_variant_0_박문수_(Bak_Mun-su)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_2_variant_1_박문수_(Bak_Mun-su)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_2_variant_2_박문수_(Bak_Mun-su)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_2_variant_3_박문수_(Bak_Mun-su)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_2_variant_4_박문수_(Bak_Mun-su)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_3_variant_0_박문수_(Bak_Mun-su)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_3_variant_1_박문수_(Bak_Mun-su)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_3_variant_2_박문수_(Bak_Mun-su)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_3_variant_3_박문수_(Bak_Mun-su)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_3_variant_4_박문수_(Bak_Mun-su)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_4_variant_0_박문수_(Bak_Mun-su)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_4_variant_1_박문수_(Bak_Mun-su)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_4_variant_2_박문수_(Bak_Mun-su)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_4_variant_3_박문수_(Bak_Mun-su)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_4_variant_4_박문수_(Bak_Mun-su)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_5_variant_0_박문수_(Bak_Mun-su)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_5_variant_1_박문수_(Bak_Mun-su)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_5_variant_2_박문수_(Bak_Mun-su)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_5_variant_3_박문수_(Bak_Mun-su)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_5_variant_4_박문수_(Bak_Mun-su)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_6_variant_0_박문수_(Bak_Mun-su)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_6_variant_1_박문수_(Bak_Mun-su)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_6_variant_2_박문수_(Bak_Mun-su)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_6_variant_3_박문수_(Bak_Mun-su)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_044_style_6_variant_4_박문수_(Bak_Mun-su)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "044",
      "카테고리": "캐릭터",
      "이름(명칭)": "박문수 (Bak Mun-su)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"암행어사 마패",
      "비고(용도/특징)": "갓"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_0_variant_0_처용_(Cheoyong)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_0_variant_1_처용_(Cheoyong)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_0_variant_2_처용_(Cheoyong)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_0_variant_3_처용_(Cheoyong)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_0_variant_4_처용_(Cheoyong)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_1_variant_0_처용_(Cheoyong)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_1_variant_1_처용_(Cheoyong)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_1_variant_2_처용_(Cheoyong)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_1_variant_3_처용_(Cheoyong)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_1_variant_4_처용_(Cheoyong)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_2_variant_0_처용_(Cheoyong)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_2_variant_1_처용_(Cheoyong)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_2_variant_2_처용_(Cheoyong)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_2_variant_3_처용_(Cheoyong)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_2_variant_4_처용_(Cheoyong)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_3_variant_0_처용_(Cheoyong)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_3_variant_1_처용_(Cheoyong)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_3_variant_2_처용_(Cheoyong)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_3_variant_3_처용_(Cheoyong)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_3_variant_4_처용_(Cheoyong)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_4_variant_0_처용_(Cheoyong)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_4_variant_1_처용_(Cheoyong)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_4_variant_2_처용_(Cheoyong)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_4_variant_3_처용_(Cheoyong)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_4_variant_4_처용_(Cheoyong)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_5_variant_0_처용_(Cheoyong)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_5_variant_1_처용_(Cheoyong)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_5_variant_2_처용_(Cheoyong)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_5_variant_3_처용_(Cheoyong)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_5_variant_4_처용_(Cheoyong)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_6_variant_0_처용_(Cheoyong)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_6_variant_1_처용_(Cheoyong)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_6_variant_2_처용_(Cheoyong)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_6_variant_3_처용_(Cheoyong)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_045_style_6_variant_4_처용_(Cheoyong)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "045",
      "카테고리": "캐릭터",
      "이름(명칭)": "처용 (Cheoyong)",
      "시대/배경": "신라/설화",
      "핵심 디자인 키워드 (3개)": "\"처용탈",
      "비고(용도/특징)": "춤"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_0_variant_0_설문대할망_(Grandmother)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_0_variant_1_설문대할망_(Grandmother)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_0_variant_2_설문대할망_(Grandmother)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_0_variant_3_설문대할망_(Grandmother)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_0_variant_4_설문대할망_(Grandmother)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_1_variant_0_설문대할망_(Grandmother)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_1_variant_1_설문대할망_(Grandmother)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_1_variant_2_설문대할망_(Grandmother)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_1_variant_3_설문대할망_(Grandmother)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_1_variant_4_설문대할망_(Grandmother)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_2_variant_0_설문대할망_(Grandmother)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_2_variant_1_설문대할망_(Grandmother)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_2_variant_2_설문대할망_(Grandmother)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_2_variant_3_설문대할망_(Grandmother)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_2_variant_4_설문대할망_(Grandmother)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_3_variant_0_설문대할망_(Grandmother)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_3_variant_1_설문대할망_(Grandmother)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_3_variant_2_설문대할망_(Grandmother)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_3_variant_3_설문대할망_(Grandmother)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_3_variant_4_설문대할망_(Grandmother)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_4_variant_0_설문대할망_(Grandmother)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_4_variant_1_설문대할망_(Grandmother)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_4_variant_2_설문대할망_(Grandmother)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_4_variant_3_설문대할망_(Grandmother)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_4_variant_4_설문대할망_(Grandmother)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_5_variant_0_설문대할망_(Grandmother)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_5_variant_1_설문대할망_(Grandmother)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_5_variant_2_설문대할망_(Grandmother)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_5_variant_3_설문대할망_(Grandmother)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_5_variant_4_설문대할망_(Grandmother)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_6_variant_0_설문대할망_(Grandmother)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_6_variant_1_설문대할망_(Grandmother)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_6_variant_2_설문대할망_(Grandmother)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_6_variant_3_설문대할망_(Grandmother)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_046_style_6_variant_4_설문대할망_(Grandmother)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "046",
      "카테고리": "캐릭터",
      "이름(명칭)": "설문대할망 (Grandmother)",
      "시대/배경": "설화/제주",
      "핵심 디자인 키워드 (3개)": "\"한라산",
      "비고(용도/특징)": "거인"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_0_variant_0_김선달_(Seondal)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_0_variant_1_김선달_(Seondal)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_0_variant_2_김선달_(Seondal)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_0_variant_3_김선달_(Seondal)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_0_variant_4_김선달_(Seondal)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_1_variant_0_김선달_(Seondal)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_1_variant_1_김선달_(Seondal)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_1_variant_2_김선달_(Seondal)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_1_variant_3_김선달_(Seondal)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_1_variant_4_김선달_(Seondal)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_2_variant_0_김선달_(Seondal)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_2_variant_1_김선달_(Seondal)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_2_variant_2_김선달_(Seondal)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_2_variant_3_김선달_(Seondal)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_2_variant_4_김선달_(Seondal)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_3_variant_0_김선달_(Seondal)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_3_variant_1_김선달_(Seondal)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_3_variant_2_김선달_(Seondal)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_3_variant_3_김선달_(Seondal)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_3_variant_4_김선달_(Seondal)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_4_variant_0_김선달_(Seondal)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_4_variant_1_김선달_(Seondal)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_4_variant_2_김선달_(Seondal)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_4_variant_3_김선달_(Seondal)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_4_variant_4_김선달_(Seondal)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_5_variant_0_김선달_(Seondal)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_5_variant_1_김선달_(Seondal)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_5_variant_2_김선달_(Seondal)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_5_variant_3_김선달_(Seondal)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_5_variant_4_김선달_(Seondal)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_6_variant_0_김선달_(Seondal)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_6_variant_1_김선달_(Seondal)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_6_variant_2_김선달_(Seondal)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_6_variant_3_김선달_(Seondal)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_047_style_6_variant_4_김선달_(Seondal)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "047",
      "카테고리": "캐릭터",
      "이름(명칭)": "김선달 (Seondal)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동강 물",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_0_variant_0_신사임당_(Saimdang)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_0_variant_1_신사임당_(Saimdang)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_0_variant_2_신사임당_(Saimdang)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_0_variant_3_신사임당_(Saimdang)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_0_variant_4_신사임당_(Saimdang)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_1_variant_0_신사임당_(Saimdang)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_1_variant_1_신사임당_(Saimdang)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_1_variant_2_신사임당_(Saimdang)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_1_variant_3_신사임당_(Saimdang)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_1_variant_4_신사임당_(Saimdang)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_2_variant_0_신사임당_(Saimdang)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_2_variant_1_신사임당_(Saimdang)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_2_variant_2_신사임당_(Saimdang)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_2_variant_3_신사임당_(Saimdang)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_2_variant_4_신사임당_(Saimdang)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_3_variant_0_신사임당_(Saimdang)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_3_variant_1_신사임당_(Saimdang)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_3_variant_2_신사임당_(Saimdang)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_3_variant_3_신사임당_(Saimdang)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_3_variant_4_신사임당_(Saimdang)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_4_variant_0_신사임당_(Saimdang)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_4_variant_1_신사임당_(Saimdang)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_4_variant_2_신사임당_(Saimdang)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_4_variant_3_신사임당_(Saimdang)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_4_variant_4_신사임당_(Saimdang)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_5_variant_0_신사임당_(Saimdang)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_5_variant_1_신사임당_(Saimdang)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_5_variant_2_신사임당_(Saimdang)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_5_variant_3_신사임당_(Saimdang)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_5_variant_4_신사임당_(Saimdang)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_6_variant_0_신사임당_(Saimdang)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_6_variant_1_신사임당_(Saimdang)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_6_variant_2_신사임당_(Saimdang)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_6_variant_3_신사임당_(Saimdang)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_048_style_6_variant_4_신사임당_(Saimdang)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "048",
      "카테고리": "캐릭터",
      "이름(명칭)": "신사임당 (Saimdang)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"초충도",
      "비고(용도/특징)": "화선지"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_0_variant_0_안중근_(An_Jung-geun)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_0_variant_1_안중근_(An_Jung-geun)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_0_variant_2_안중근_(An_Jung-geun)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_0_variant_3_안중근_(An_Jung-geun)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_0_variant_4_안중근_(An_Jung-geun)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_1_variant_0_안중근_(An_Jung-geun)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_1_variant_1_안중근_(An_Jung-geun)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_1_variant_2_안중근_(An_Jung-geun)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_1_variant_3_안중근_(An_Jung-geun)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_1_variant_4_안중근_(An_Jung-geun)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_2_variant_0_안중근_(An_Jung-geun)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_2_variant_1_안중근_(An_Jung-geun)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_2_variant_2_안중근_(An_Jung-geun)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_2_variant_3_안중근_(An_Jung-geun)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_2_variant_4_안중근_(An_Jung-geun)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_3_variant_0_안중근_(An_Jung-geun)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_3_variant_1_안중근_(An_Jung-geun)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_3_variant_2_안중근_(An_Jung-geun)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_3_variant_3_안중근_(An_Jung-geun)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_3_variant_4_안중근_(An_Jung-geun)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_4_variant_0_안중근_(An_Jung-geun)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_4_variant_1_안중근_(An_Jung-geun)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_4_variant_2_안중근_(An_Jung-geun)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_4_variant_3_안중근_(An_Jung-geun)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_4_variant_4_안중근_(An_Jung-geun)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_5_variant_0_안중근_(An_Jung-geun)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_5_variant_1_안중근_(An_Jung-geun)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_5_variant_2_안중근_(An_Jung-geun)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_5_variant_3_안중근_(An_Jung-geun)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_5_variant_4_안중근_(An_Jung-geun)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_6_variant_0_안중근_(An_Jung-geun)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_6_variant_1_안중근_(An_Jung-geun)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_6_variant_2_안중근_(An_Jung-geun)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_6_variant_3_안중근_(An_Jung-geun)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_049_style_6_variant_4_안중근_(An_Jung-geun)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "049",
      "카테고리": "캐릭터",
      "이름(명칭)": "안중근 (An Jung-geun)",
      "시대/배경": "근대/가상",
      "핵심 디자인 키워드 (3개)": "\"단지(손가락)",
      "비고(용도/특징)": "권총"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_0_variant_0_아카이비스트_(The_Archivist)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_0_variant_1_아카이비스트_(The_Archivist)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_0_variant_2_아카이비스트_(The_Archivist)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_0_variant_3_아카이비스트_(The_Archivist)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_0_variant_4_아카이비스트_(The_Archivist)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_1_variant_0_아카이비스트_(The_Archivist)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_1_variant_1_아카이비스트_(The_Archivist)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_1_variant_2_아카이비스트_(The_Archivist)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_1_variant_3_아카이비스트_(The_Archivist)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_1_variant_4_아카이비스트_(The_Archivist)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_2_variant_0_아카이비스트_(The_Archivist)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_2_variant_1_아카이비스트_(The_Archivist)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_2_variant_2_아카이비스트_(The_Archivist)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_2_variant_3_아카이비스트_(The_Archivist)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_2_variant_4_아카이비스트_(The_Archivist)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_3_variant_0_아카이비스트_(The_Archivist)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_3_variant_1_아카이비스트_(The_Archivist)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_3_variant_2_아카이비스트_(The_Archivist)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_3_variant_3_아카이비스트_(The_Archivist)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_3_variant_4_아카이비스트_(The_Archivist)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_4_variant_0_아카이비스트_(The_Archivist)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_4_variant_1_아카이비스트_(The_Archivist)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_4_variant_2_아카이비스트_(The_Archivist)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_4_variant_3_아카이비스트_(The_Archivist)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_4_variant_4_아카이비스트_(The_Archivist)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_5_variant_0_아카이비스트_(The_Archivist)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_5_variant_1_아카이비스트_(The_Archivist)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_5_variant_2_아카이비스트_(The_Archivist)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_5_variant_3_아카이비스트_(The_Archivist)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_5_variant_4_아카이비스트_(The_Archivist)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_6_variant_0_아카이비스트_(The_Archivist)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_6_variant_1_아카이비스트_(The_Archivist)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_6_variant_2_아카이비스트_(The_Archivist)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_6_variant_3_아카이비스트_(The_Archivist)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_050_style_6_variant_4_아카이비스트_(The_Archivist)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "050",
      "카테고리": "캐릭터",
      "이름(명칭)": "아카이비스트 (The Archivist)",
      "시대/배경": "공통",
      "핵심 디자인 키워드 (3개)": "\"무한의 기록부",
      "비고(용도/특징)": "잉크"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_0_variant_0_장보고_(Jang_Bogo)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_0_variant_1_장보고_(Jang_Bogo)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_0_variant_2_장보고_(Jang_Bogo)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_0_variant_3_장보고_(Jang_Bogo)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_0_variant_4_장보고_(Jang_Bogo)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_1_variant_0_장보고_(Jang_Bogo)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_1_variant_1_장보고_(Jang_Bogo)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_1_variant_2_장보고_(Jang_Bogo)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_1_variant_3_장보고_(Jang_Bogo)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_1_variant_4_장보고_(Jang_Bogo)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_2_variant_0_장보고_(Jang_Bogo)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_2_variant_1_장보고_(Jang_Bogo)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_2_variant_2_장보고_(Jang_Bogo)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_2_variant_3_장보고_(Jang_Bogo)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_2_variant_4_장보고_(Jang_Bogo)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_3_variant_0_장보고_(Jang_Bogo)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_3_variant_1_장보고_(Jang_Bogo)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_3_variant_2_장보고_(Jang_Bogo)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_3_variant_3_장보고_(Jang_Bogo)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_3_variant_4_장보고_(Jang_Bogo)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_4_variant_0_장보고_(Jang_Bogo)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_4_variant_1_장보고_(Jang_Bogo)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_4_variant_2_장보고_(Jang_Bogo)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_4_variant_3_장보고_(Jang_Bogo)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_4_variant_4_장보고_(Jang_Bogo)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_5_variant_0_장보고_(Jang_Bogo)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_5_variant_1_장보고_(Jang_Bogo)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_5_variant_2_장보고_(Jang_Bogo)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_5_variant_3_장보고_(Jang_Bogo)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_5_variant_4_장보고_(Jang_Bogo)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_6_variant_0_장보고_(Jang_Bogo)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_6_variant_1_장보고_(Jang_Bogo)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_6_variant_2_장보고_(Jang_Bogo)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_6_variant_3_장보고_(Jang_Bogo)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_051_style_6_variant_4_장보고_(Jang_Bogo)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "051",
      "카테고리": "캐릭터",
      "이름(명칭)": "장보고 (Jang Bogo)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"청해진",
      "비고(용도/특징)": "곡도(Scimitar)"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_0_variant_0_최치원_(Choe_Chi-won)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_0_variant_1_최치원_(Choe_Chi-won)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_0_variant_2_최치원_(Choe_Chi-won)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_0_variant_3_최치원_(Choe_Chi-won)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_0_variant_4_최치원_(Choe_Chi-won)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_1_variant_0_최치원_(Choe_Chi-won)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_1_variant_1_최치원_(Choe_Chi-won)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_1_variant_2_최치원_(Choe_Chi-won)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_1_variant_3_최치원_(Choe_Chi-won)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_1_variant_4_최치원_(Choe_Chi-won)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_2_variant_0_최치원_(Choe_Chi-won)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_2_variant_1_최치원_(Choe_Chi-won)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_2_variant_2_최치원_(Choe_Chi-won)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_2_variant_3_최치원_(Choe_Chi-won)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_2_variant_4_최치원_(Choe_Chi-won)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_3_variant_0_최치원_(Choe_Chi-won)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_3_variant_1_최치원_(Choe_Chi-won)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_3_variant_2_최치원_(Choe_Chi-won)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_3_variant_3_최치원_(Choe_Chi-won)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_3_variant_4_최치원_(Choe_Chi-won)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_4_variant_0_최치원_(Choe_Chi-won)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_4_variant_1_최치원_(Choe_Chi-won)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_4_variant_2_최치원_(Choe_Chi-won)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_4_variant_3_최치원_(Choe_Chi-won)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_4_variant_4_최치원_(Choe_Chi-won)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_5_variant_0_최치원_(Choe_Chi-won)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_5_variant_1_최치원_(Choe_Chi-won)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_5_variant_2_최치원_(Choe_Chi-won)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_5_variant_3_최치원_(Choe_Chi-won)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_5_variant_4_최치원_(Choe_Chi-won)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_6_variant_0_최치원_(Choe_Chi-won)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_6_variant_1_최치원_(Choe_Chi-won)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_6_variant_2_최치원_(Choe_Chi-won)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_6_variant_3_최치원_(Choe_Chi-won)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_052_style_6_variant_4_최치원_(Choe_Chi-won)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "052",
      "카테고리": "캐릭터",
      "이름(명칭)": "최치원 (Choe Chi-won)",
      "시대/배경": "통일신라",
      "핵심 디자인 키워드 (3개)": "\"황금 깃펜",
      "비고(용도/특징)": "도사 지팡이"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_0_variant_0_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_0_variant_1_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_0_variant_2_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_0_variant_3_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_0_variant_4_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_1_variant_0_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_1_variant_1_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_1_variant_2_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_1_variant_3_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_1_variant_4_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_2_variant_0_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_2_variant_1_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_2_variant_2_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_2_variant_3_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_2_variant_4_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_3_variant_0_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_3_variant_1_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_3_variant_2_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_3_variant_3_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_3_variant_4_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_4_variant_0_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_4_variant_1_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_4_variant_2_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_4_variant_3_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_4_variant_4_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_5_variant_0_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_5_variant_1_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_5_variant_2_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_5_variant_3_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_5_variant_4_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_6_variant_0_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_6_variant_1_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_6_variant_2_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_6_variant_3_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_053_style_6_variant_4_이성계_(Yi_Seong-gye)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "053",
      "카테고리": "캐릭터",
      "이름(명칭)": "이성계 (Yi Seong-gye)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"거대 활(태조궁)",
      "비고(용도/특징)": "매"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_0_variant_0_이방원_(Yi_Bang-won)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_0_variant_1_이방원_(Yi_Bang-won)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_0_variant_2_이방원_(Yi_Bang-won)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_0_variant_3_이방원_(Yi_Bang-won)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_0_variant_4_이방원_(Yi_Bang-won)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_1_variant_0_이방원_(Yi_Bang-won)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_1_variant_1_이방원_(Yi_Bang-won)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_1_variant_2_이방원_(Yi_Bang-won)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_1_variant_3_이방원_(Yi_Bang-won)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_1_variant_4_이방원_(Yi_Bang-won)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_2_variant_0_이방원_(Yi_Bang-won)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_2_variant_1_이방원_(Yi_Bang-won)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_2_variant_2_이방원_(Yi_Bang-won)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_2_variant_3_이방원_(Yi_Bang-won)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_2_variant_4_이방원_(Yi_Bang-won)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_3_variant_0_이방원_(Yi_Bang-won)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_3_variant_1_이방원_(Yi_Bang-won)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_3_variant_2_이방원_(Yi_Bang-won)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_3_variant_3_이방원_(Yi_Bang-won)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_3_variant_4_이방원_(Yi_Bang-won)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_4_variant_0_이방원_(Yi_Bang-won)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_4_variant_1_이방원_(Yi_Bang-won)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_4_variant_2_이방원_(Yi_Bang-won)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_4_variant_3_이방원_(Yi_Bang-won)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_4_variant_4_이방원_(Yi_Bang-won)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_5_variant_0_이방원_(Yi_Bang-won)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_5_variant_1_이방원_(Yi_Bang-won)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_5_variant_2_이방원_(Yi_Bang-won)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_5_variant_3_이방원_(Yi_Bang-won)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_5_variant_4_이방원_(Yi_Bang-won)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_6_variant_0_이방원_(Yi_Bang-won)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_6_variant_1_이방원_(Yi_Bang-won)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_6_variant_2_이방원_(Yi_Bang-won)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_6_variant_3_이방원_(Yi_Bang-won)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_054_style_6_variant_4_이방원_(Yi_Bang-won)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "054",
      "카테고리": "캐릭터",
      "이름(명칭)": "이방원 (Yi Bang-won)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"철퇴",
      "비고(용도/특징)": "왕좌"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_0_variant_0_황희_(Hwang_Hui)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_0_variant_1_황희_(Hwang_Hui)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_0_variant_2_황희_(Hwang_Hui)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_0_variant_3_황희_(Hwang_Hui)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_0_variant_4_황희_(Hwang_Hui)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_1_variant_0_황희_(Hwang_Hui)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_1_variant_1_황희_(Hwang_Hui)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_1_variant_2_황희_(Hwang_Hui)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_1_variant_3_황희_(Hwang_Hui)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_1_variant_4_황희_(Hwang_Hui)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_2_variant_0_황희_(Hwang_Hui)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_2_variant_1_황희_(Hwang_Hui)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_2_variant_2_황희_(Hwang_Hui)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_2_variant_3_황희_(Hwang_Hui)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_2_variant_4_황희_(Hwang_Hui)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_3_variant_0_황희_(Hwang_Hui)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_3_variant_1_황희_(Hwang_Hui)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_3_variant_2_황희_(Hwang_Hui)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_3_variant_3_황희_(Hwang_Hui)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_3_variant_4_황희_(Hwang_Hui)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_4_variant_0_황희_(Hwang_Hui)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_4_variant_1_황희_(Hwang_Hui)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_4_variant_2_황희_(Hwang_Hui)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_4_variant_3_황희_(Hwang_Hui)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_4_variant_4_황희_(Hwang_Hui)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_5_variant_0_황희_(Hwang_Hui)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_5_variant_1_황희_(Hwang_Hui)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_5_variant_2_황희_(Hwang_Hui)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_5_variant_3_황희_(Hwang_Hui)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_5_variant_4_황희_(Hwang_Hui)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_6_variant_0_황희_(Hwang_Hui)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_6_variant_1_황희_(Hwang_Hui)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_6_variant_2_황희_(Hwang_Hui)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_6_variant_3_황희_(Hwang_Hui)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_055_style_6_variant_4_황희_(Hwang_Hui)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "055",
      "카테고리": "캐릭터",
      "이름(명칭)": "황희 (Hwang Hui)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"검은 소",
      "비고(용도/특징)": "부채"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_0_variant_0_김_Satgat_(김병연)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_0_variant_1_김_Satgat_(김병연)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_0_variant_2_김_Satgat_(김병연)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_0_variant_3_김_Satgat_(김병연)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_0_variant_4_김_Satgat_(김병연)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_1_variant_0_김_Satgat_(김병연)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_1_variant_1_김_Satgat_(김병연)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_1_variant_2_김_Satgat_(김병연)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_1_variant_3_김_Satgat_(김병연)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_1_variant_4_김_Satgat_(김병연)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_2_variant_0_김_Satgat_(김병연)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_2_variant_1_김_Satgat_(김병연)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_2_variant_2_김_Satgat_(김병연)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_2_variant_3_김_Satgat_(김병연)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_2_variant_4_김_Satgat_(김병연)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_3_variant_0_김_Satgat_(김병연)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_3_variant_1_김_Satgat_(김병연)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_3_variant_2_김_Satgat_(김병연)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_3_variant_3_김_Satgat_(김병연)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_3_variant_4_김_Satgat_(김병연)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_4_variant_0_김_Satgat_(김병연)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_4_variant_1_김_Satgat_(김병연)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_4_variant_2_김_Satgat_(김병연)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_4_variant_3_김_Satgat_(김병연)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_4_variant_4_김_Satgat_(김병연)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_5_variant_0_김_Satgat_(김병연)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_5_variant_1_김_Satgat_(김병연)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_5_variant_2_김_Satgat_(김병연)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_5_variant_3_김_Satgat_(김병연)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_5_variant_4_김_Satgat_(김병연)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_6_variant_0_김_Satgat_(김병연)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_6_variant_1_김_Satgat_(김병연)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_6_variant_2_김_Satgat_(김병연)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_6_variant_3_김_Satgat_(김병연)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_056_style_6_variant_4_김_Satgat_(김병연)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "056",
      "카테고리": "캐릭터",
      "이름(명칭)": "김 Satgat (김병연)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"삿갓",
      "비고(용도/특징)": "죽장(대나무 지팡이)"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_0_variant_0_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 0,
      "variant": 0
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_0_variant_1_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 0,
      "variant": 1
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_0_variant_2_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 0,
      "variant": 2
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_0_variant_3_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 0,
      "variant": 3
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_0_variant_4_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 0,
      "variant": 4
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_1_variant_0_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 1,
      "variant": 0
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_1_variant_1_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 1,
      "variant": 1
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_1_variant_2_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 1,
      "variant": 2
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_1_variant_3_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 1,
      "variant": 3
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_1_variant_4_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 1,
      "variant": 4
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_2_variant_0_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 2,
      "variant": 0
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_2_variant_1_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 2,
      "variant": 1
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_2_variant_2_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 2,
      "variant": 2
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_2_variant_3_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 2,
      "variant": 3
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_2_variant_4_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 2,
      "variant": 4
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_3_variant_0_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 3,
      "variant": 0
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_3_variant_1_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 3,
      "variant": 1
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_3_variant_2_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 3,
      "variant": 2
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_3_variant_3_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 3,
      "variant": 3
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_3_variant_4_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 3,
      "variant": 4
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_4_variant_0_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 4,
      "variant": 0
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_4_variant_1_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 4,
      "variant": 1
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_4_variant_2_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 4,
      "variant": 2
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_4_variant_3_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 4,
      "variant": 3
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_4_variant_4_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 4,
      "variant": 4
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_5_variant_0_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 5,
      "variant": 0
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_5_variant_1_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 5,
      "variant": 1
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_5_variant_2_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 5,
      "variant": 2
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_5_variant_3_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 5,
      "variant": 3
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_5_variant_4_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 5,
      "variant": 4
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_6_variant_0_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 6,
      "variant": 0
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_6_variant_1_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 6,
      "variant": 1
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_6_variant_2_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 6,
      "variant": 2
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_6_variant_3_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 6,
      "variant": 3
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_057_style_6_variant_4_김정호_(Kim_Jeong-ho)",
    "params": {
      "style": 6,
      "variant": 4
    },
    "dbEntry": {
      "번호": "057",
      "카테고리": "캐릭터",
      "이름(명칭)": "김정호 (Kim Jeong-ho)",
      "시대/배경": "조선",
      "핵심 디자인 키워드 (3개)": "\"대동여지도",
      "비고(용도/특징)": "나침반"
    },
    "keywords": []
  },
  {
    "name": "character_058_style_0_variant_0_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 0,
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
    "name": "character_058_style_0_variant_1_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 0,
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
    "name": "character_058_style_0_variant_2_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 0,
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
    "name": "character_058_style_0_variant_3_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 0,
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
    "name": "character_058_style_0_variant_4_전봉준_(Jeon_Bong-jun)",
    "params": {
      "style": 0,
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
