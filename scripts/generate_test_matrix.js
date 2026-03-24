import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/** 현재 실행 중인 파일의 절대 경로입니다. */
const __filename = fileURLToPath(import.meta.url);
/** 현재 실행 중인 파일이 위치한 디렉토리 경로입니다. */
const __dirname = path.dirname(__filename);

/** 
 * 데이터베이스 파일 경로 정의 객체입니다. 
 * @type {Object<string, string>}
 */
const DB_FILES = {
  items: 'src/data/db/items.json',
  characters: 'src/data/db/characters.json',
  skills: 'src/data/db/skills.json',
  maps: 'src/data/db/maps.json',
};

/** 
 * 마스크 카테고리별 데이터 경로 정의 객체입니다. 
 * @type {Object<string, string>}
 */
const MASK_CATEGORIES = {
  weapon: 'src/data/masks/weapon',
  item: 'src/data/masks/item',
  armor: 'src/data/masks/armor',
  building: 'src/data/masks/building',
  nature: 'src/data/masks/nature',
  creature: 'src/data/masks/creature',
  vfx: 'src/data/masks/vfx',
  ui: 'src/data/masks/ui',
  terrain: 'src/data/masks/terrain',
  props: 'src/data/masks/props',
};

/**
 * 지정된 경로의 JSON 파일을 로드합니다.
 * @param {string} filePath - 로드할 JSON 파일의 상대 경로
 * @returns {any[]} 파싱된 데이터 배열 (파일이 없으면 빈 배열)
 */
function loadJSON(filePath) {
  const fullPath = path.join(process.cwd(), filePath);
  if (!fs.existsSync(fullPath)) {
    console.warn(`File not found: ${filePath}`);
    return [];
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
}

/**
 * 특정 카테고리 경로 내의 모든 마스크 JSON 파일 목록을 재귀적으로 스캔합니다.
 * @param {string} categoryPath - 스캔할 카테고리 상대 경로
 * @returns {string[]} 발견된 마스크 파일들의 상대 경로 목록
 */
function scanMasks(categoryPath) {
  const fullPath = path.join(process.cwd(), categoryPath);
  if (!fs.existsSync(fullPath)) {
    return [];
  }

  const masks = [];
  /**
   * 디렉토리를 재귀적으로 순회하며 JSON 파일을 찾습니다.
   * @param {string} dir - 현재 스캔 중인 디렉토리
   */
  function scanDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        scanDir(filePath);
      } else if (file.endsWith('.json')) {
        const relativePath = path.relative(fullPath, filePath);
        masks.push(relativePath);
      }
    }
  }
  scanDir(fullPath);
  return masks;
}

/**
 * DB 엔트리에서 디자인 및 이펙트 핵심 키워드를 추출합니다.
 * @param {Object} entry - DB 데이터 객체
 * @returns {string[]} 추출된 키워드 배열
 */
function extractKeywords(entry) {
  const keywords = [];

  if (entry['핵심 디자인 키워드 (3개)']) {
    const kwStr = entry['핵심 디자인 키워드 (3개)'];
    const matches = kwStr.match(/"([^"]+)"/g);
    if (matches) {
      keywords.push(...matches.map(m => m.slice(1, -1)));
    }
  }

  if (entry['핵심 이펙트 키워드 (3개)']) {
    const kwStr = entry['핵심 이펙트 키워드 (3개)'];
    const matches = kwStr.match(/"([^"]+)"/g);
    if (matches) {
      keywords.push(...matches.map(m => m.slice(1, -1)));
    }
  }

  return keywords;
}

/**
 * 무기(Weapon) 생성기를 위한 테스트 케이스 목록을 생성합니다.
 * @returns {Object[]} 무기 테스트 케이스 배열
 */
function generateWeaponTestCases() {
  const types = ['sword', 'spear', 'bow'];
  const styles = ['kr', 'cn', 'jp'];
  const testCases = [];

  for (const type of types) {
    for (const style of styles) {
      const masks = scanMasks(`src/data/masks/weapon/${type}/${style}`);
      if (masks.length === 0) continue;

      const sampleMask = masks[Math.floor(Math.random() * masks.length)];
      testCases.push({
        name: `weapon_${type}_${style}`,
        params: { type: types.indexOf(type), style: styles.indexOf(style) },
        mask: sampleMask,
        keywords: [type, style],
      });
    }
  }

  return testCases;
}

/**
 * 아이템(Item) 생성기를 위한 테스트 케이스 목록을 DB 기반으로 생성합니다.
 * @returns {Object[]} 아이템 테스트 케이스 배열
 */
function generateItemTestCases() {
  const items = loadJSON(DB_FILES.items);
  const testCases = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const keywords = extractKeywords(item);

    testCases.push({
      name: `item_${String(i + 1).padStart(3, '0')}_${item['이름(명칭)'].replace(/\s+/g, '_')}`,
      params: { itemIdx: i },
      dbEntry: item,
      keywords,
    });
  }

  return testCases;
}

/**
 * 방어구(Armor) 생성기를 위한 테스트 케이스 목록을 생성합니다.
 * @returns {Object[]} 방어구 테스트 케이스 배열
 */
function generateArmorTestCases() {
  const subCategories = ['body', 'head', 'chest', 'shield', 'helmet', 'kabuto'];
  const testCases = [];

  for (const subCat of subCategories) {
    const masks = scanMasks(`src/data/masks/armor/${subCat}`);
    if (masks.length === 0) continue;

    const sampleMasks = masks.slice(0, Math.min(10, masks.length));
    for (const mask of sampleMasks) {
      testCases.push({
        name: `armor_${subCat}_${mask.replace('.json', '')}`,
        params: { style: subCat, showBase: true },
        mask,
        keywords: [subCat],
      });

      testCases.push({
        name: `armor_${subCat}_${mask.replace('.json', '')}_no_base`,
        params: { style: subCat, showBase: false },
        mask,
        keywords: [subCat],
      });
    }
  }

  return testCases;
}

/**
 * 건물(Building) 생성기를 위한 테스트 케이스 목록을 생성합니다.
 * @returns {Object[]} 건물 테스트 케이스 배열
 */
function generateBuildingTestCases() {
  const subCategories = ['base', 'pillar', 'wall', 'roof'];
  const baysList = [1, 2, 3, 4, 5, 6, 7];
  const testCases = [];

  for (const subCat of subCategories) {
    const masks = scanMasks(`src/data/masks/building/${subCat}`);
    if (masks.length === 0) continue;

    const sampleMasks = masks.slice(0, Math.min(10, masks.length));
    for (const mask of sampleMasks) {
      for (const bays of baysList.slice(0, 3)) {
        testCases.push({
          name: `building_${subCat}_${mask.replace('.json', '')}_bays_${bays}`,
          params: { style: subCat, bays },
          mask,
          keywords: [subCat, `bays${bays}`],
        });
      }
    }
  }

  return testCases;
}

/**
 * 자연물(Nature) 생성기를 위한 테스트 케이스 목록을 생성합니다.
 * @returns {Object[]} 자연물 테스트 케이스 배열
 */
function generateNatureTestCases() {
  const types = ['PINE', 'BAMBOO', 'ROCK'];
  const seasons = [0, 1, 2, 3];
  const windLevels = [0, 1, 2, 3, 4, 5];
  const testCases = [];

  for (let i = 0; i <= 100; i++) {
    const typeIndex = Math.floor(i / 34);
    const type = types[Math.min(typeIndex, 2)];

    for (const season of seasons) {
      for (const wind of windLevels) {
        testCases.push({
          name: `nature_${type}_season_${season}_wind_${wind}`,
          params: { natureIdx: i, season, wind },
          keywords: [type.toLowerCase(), `season_${season}`],
        });
      }
    }
  }

  return testCases;
}

/**
 * 지형(Terrain) 생성기를 위한 테스트 케이스 목록을 DB 및 계절별로 생성합니다.
 * @returns {Object[]} 지형 테스트 케이스 배열
 */
function generateTerrainTestCases() {
  const maps = loadJSON(DB_FILES.maps);
  const seasons = [0, 1, 2, 3];
  const testCases = [];

  for (let i = 0; i < maps.length; i++) {
    const map = maps[i];
    const keywords = extractKeywords(map);

    for (const season of seasons) {
      testCases.push({
        name: `terrain_map_${String(i + 1).padStart(3, '0')}_season_${season}_${map['이름(명칭)'].replace(/\s+/g, '_')}`,
        params: { mapIdx: i },
        dbEntry: map,
        season,
        keywords,
      });
    }
  }

  return testCases;
}

/**
 * 이펙트(VFX) 생성기를 위한 테스트 케이스 목록을 프레임 및 강도별로 생성합니다.
 * @returns {Object[]} 이펙트 테스트 케이스 배열
 */
function generateVFXTestCases() {
  const skills = loadJSON(DB_FILES.skills);
  const frames = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const intensityLevels = [0, 25, 50, 75, 100];
  const testCases = [];

  for (let i = 0; i < skills.length; i++) {
    const skill = skills[i];
    const keywords = extractKeywords(skill);

    for (const frame of frames) {
      for (const intensity of intensityLevels) {
        testCases.push({
          name: `vfx_skill_${String(i + 1).padStart(3, '0')}_frame_${frame}_intensity_${intensity}_${skill['이름(명칭)'].replace(/\s+/g, '_')}`,
          params: { skillIdx: i, frame, intensity },
          dbEntry: skill,
          keywords,
        });
      }
    }
  }

  return testCases;
}

/**
 * 크리처(Creature) 생성기를 위한 테스트 케이스 목록을 원형(Archetype)별로 생성합니다.
 * @returns {Object[]} 크리처 테스트 케이스 배열
 */
function generateCreatureTestCases() {
  const archetypes = ['beast', 'humanoid', 'spirit', 'demon'];
  const specialCases = ['Gumiho', 'Dokkaebi'];
  const testCases = [];

  // 각 원형별로 마스크를 스캔하여 일반 테스트 케이스를 생성합니다.
  for (const archetype of archetypes) {
    const masks = scanMasks(`src/data/masks/creature/${archetype}`);
    if (masks.length === 0) continue;

    // 최대 10개의 샘플 마스크를 선택하여 테스트 케이스에 추가합니다.
    const sampleMasks = masks.slice(0, Math.min(10, masks.length));
    for (const mask of sampleMasks) {
      testCases.push({
        name: `creature_${archetype}_${mask.replace('.json', '')}`,
        params: { archetype },
        mask,
        keywords: [archetype],
      });
    }
  }

  // 특수한 크리처(구미호, 도깨비 등)에 대한 테스트 케이스를 생성합니다.
  for (const special of specialCases) {
    const masks = scanMasks(`src/data/masks/creature/body`);
    const sampleMask = masks[Math.floor(Math.random() * masks.length)];
    testCases.push({
      name: `creature_special_${special.toLowerCase()}`,
      params: { archetype: special === 'Gumiho' ? 'beast' : 'humanoid' },
      mask: sampleMask,
      keywords: [special.toLowerCase()],
      special: true,
    });
  }

  return testCases;
}

/**
 * 캐릭터(Character) 생성기를 위한 테스트 케이스 목록을 스타일 및 변형별로 생성합니다.
 * @returns {Object[]} 캐릭터 테스트 케이스 배열
 */
function generateCharacterTestCases() {
  const characters = loadJSON(DB_FILES.characters);
  const styles = [0, 1, 2, 3, 4, 5, 6];
  const variants = [0, 1, 2, 3, 4];
  const testCases = [];

  for (let i = 0; i < characters.length; i++) {
    const character = characters[i];
    const keywords = extractKeywords(character);

    for (const style of styles) {
      for (const variant of variants) {
        testCases.push({
          name: `character_${String(i + 1).padStart(3, '0')}_style_${style}_variant_${variant}_${character['이름(명칭)'].replace(/\s+/g, '_')}`,
          params: { style, variant },
          dbEntry: character,
          keywords,
        });
      }
    }
  }

  return testCases;
}

/**
 * UI 생성기를 위한 테스트 케이스 목록을 UI 타입별로 생성합니다.
 * @returns {Object[]} UI 테스트 케이스 배열
 */
function generateUITestCases() {
  const uiTypes = ['bar', 'frame', 'seal', 'widget'];
  const testCases = [];

  for (const type of uiTypes) {
    const masks = scanMasks(`src/data/masks/ui/${type}`);
    if (masks.length === 0) continue;

    const sampleMasks = masks.slice(0, Math.min(5, masks.length));
    for (const mask of sampleMasks) {
      testCases.push({
        name: `ui_${type}_${mask.replace('.json', '')}`,
        params: { itemIdx: Math.floor(Math.random() * 100), style: Math.floor(Math.random() * 6) },
        mask,
        keywords: [type],
      });
    }
  }

  return testCases;
}

/**
 * 프랍(Props) 생성기를 위한 테스트 케이스 목록을 마스크 스캔 기반으로 생성합니다.
 * @returns {Object[]} 프랍 테스트 케이스 배열
 */
function generatePropsTestCases() {
  const masks = scanMasks('src/data/masks/props');
  const testCases = [];

  const sampleMasks = masks.slice(0, Math.min(50, masks.length));
  for (const mask of sampleMasks) {
    testCases.push({
      name: `props_${mask.replace('.json', '')}`,
      params: { itemIdx: Math.floor(Math.random() * 500) },
      mask,
      keywords: ['prop'],
    });
  }

  return testCases;
}

/**
 * 메인 실행 함수입니다. 모든 생성기에 대한 테스트 매트릭스를 생성하고 JSON 파일로 저장합니다.
 */
function main() {
  console.log('Generating test matrix...');

  const testMatrix = {
    Weapon: generateWeaponTestCases(),
    Item: generateItemTestCases(),
    Armor: generateArmorTestCases(),
    Building: generateBuildingTestCases(),
    Nature: generateNatureTestCases(),
    Terrain: generateTerrainTestCases(),
    VFX: generateVFXTestCases(),
    Creature: generateCreatureTestCases(),
    Character: generateCharacterTestCases(),
    UI: generateUITestCases(),
    Props: generatePropsTestCases(),
  };

  const outputDir = path.join(process.cwd(), 'tests', 'e2e', 'generated');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const [generator, cases] of Object.entries(testMatrix)) {
    const filePath = path.join(outputDir, `${generator.toLowerCase()}_test_matrix.json`);
    fs.writeFileSync(filePath, JSON.stringify(cases, null, 2), 'utf-8');
    console.log(`Generated ${cases.length} test cases for ${generator}`);
  }

  const summary = Object.entries(testMatrix).map(([gen, cases]) => ({
    generator: gen,
    count: cases.length,
  }));

  const summaryPath = path.join(outputDir, 'test_matrix_summary.json');
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2), 'utf-8');

  const totalCases = Object.values(testMatrix).reduce((sum, cases) => sum + cases.length, 0);
  console.log(`\nTotal test cases: ${totalCases}`);
  console.log(`Summary saved to: ${summaryPath}`);
}

main();
