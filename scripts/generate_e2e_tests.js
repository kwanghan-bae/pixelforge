import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/** 현재 실행 중인 파일의 절대 경로입니다. */
const __filename = fileURLToPath(import.meta.url);
/** 현재 실행 중인 파일이 위치한 디렉토리 경로입니다. */
const __dirname = path.dirname(__filename);

/**
 * 각 생성기별 렌더링 설정(너비, 높이) 및 주요 파라미터 키 정의 객체입니다.
 * @type {Object<string, Object>}
 */
const GENERATOR_CONFIG = {
  Weapon: { width: 32, height: 32, paramKeys: ['type', 'style'] },
  Item: { width: 32, height: 32, paramKeys: ['itemIdx'] },
  Armor: { width: 64, height: 64, paramKeys: ['style', 'showBase'] },
  Building: { width: 64, height: 64, paramKeys: ['style', 'bays'] },
  Nature: { width: 32, height: 32, paramKeys: ['natureIdx', 'season', 'wind'] },
  Terrain: { width: 64, height: 64, paramKeys: ['mapIdx'] },
  VFX: { width: 64, height: 64, paramKeys: ['skillIdx', 'frame', 'intensity'] },
  Creature: { width: 64, height: 64, paramKeys: ['archetype'] },
  Character: { width: 64, height: 64, paramKeys: ['style', 'variant'] },
  UI: { width: 64, height: 64, paramKeys: ['itemIdx', 'style'] },
  Props: { width: 32, height: 32, paramKeys: ['itemIdx'] },
};

/**
 * 특정 생성기에 대한 테스트 매트릭스 JSON 파일을 로드합니다.
 * @param {string} generator - 생성기 이름 (예: 'Weapon', 'Building')
 * @returns {Object[]} 로드된 테스트 케이스 배열
 */
function loadTestMatrix(generator) {
  const filePath = path.join(process.cwd(), 'tests', 'e2e', 'generated', `${generator.toLowerCase()}_test_matrix.json`);
  if (!fs.existsSync(filePath)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

/**
 * 생성기와 테스트 케이스 목록을 바탕으로 Playwright E2E 테스트 코드 문자열을 생성합니다.
 * @param {string} generator - 생성기 이름
 * @param {Object[]} cases - 해당 생성기에 대한 테스트 케이스 배열
 * @returns {string} 생성된 자바스크립트 테스트 코드
 */
function generateTestTemplate(generator, cases) {
  // 생성기 설정을 가져옵니다.
  const config = GENERATOR_CONFIG[generator];
  const { width, height } = config;

  // 생성될 테스트 코드 템플릿입니다.
  const testCode = `const { test, expect } = require('@playwright/test');
const validateAsset = require('../utils/asset-validator.js');
const extractCanvasData = require('../utils/canvas-extractor.js');

const testCases = ${JSON.stringify(cases, null, 2)};

test.describe('${generator}', () => {
  testCases.forEach((tc, index) => {
    test(testCases[index].name, async ({ page }) => {
      // 메인 페이지로 이동합니다.
      await page.goto('/');

      // 브라우저 컨텍스트에서 애플리케이션 상태를 조작합니다.
      await page.evaluate((params, generatorName) => {
        if (!window.app) {
          throw new Error('App not initialized');
        }

        // 생성기 목록에서 대상 생성기의 인덱스를 찾습니다.
        const generatorList = window.app.generators.map(g => g.getName());
        const genIndex = generatorList.indexOf(generatorName);

        if (genIndex === -1) {
          console.error('Generator not found:', generatorName);
          return;
        }

        // 생성기를 선택하고 파라미터를 설정한 뒤 재생성합니다.
        window.app.selectGenerator(genIndex);
        window.app.setParams(params);
        window.app.regenerate();
      }, tc.params, '${generator}');

      // 렌더링이 완료될 때까지 대기합니다.
      await page.waitForTimeout(1000);

      // 캔버스에서 픽셀 데이터를 추출합니다.
      const pixels = await extractCanvasData(page);

      // 자산의 유효성을 검증합니다.
      const result = validateAsset(pixels, {
        minPixels: 10,
        minColors: 1,
        maxColors: 256,
      });

      // 검증 결과가 참인지 확인합니다.
      expect(result.valid).toBe(true);
    });
  });
});
`;

  return testCode;
}

/**
 * 테스트 케이스 배열을 지정된 최대 크기 단위로 나눕니다.
 * @param {Object[]} cases - 나눌 테스트 케이스 배열
 * @param {number} [maxCases=2000] - 한 청크(Chunk)당 최대 케이스 수
 * @returns {Array[]} 나뉘어진 테스트 케이스 청크들의 배열
 */
function splitTestCases(cases, maxCases = 2000) {
  const chunks = [];
  for (let i = 0; i < cases.length; i += maxCases) {
    chunks.push(cases.slice(i, i + maxCases));
  }
  return chunks;
}

/**
 * 특정 생성기와 청크 인덱스에 따른 테스트 파일 저장 경로를 생성합니다.
 * @param {string} generator - 생성기 이름
 * @param {number} chunkIndex - 청크 인덱스
 * @returns {string} 생성된 파일의 절대 경로
 */
function generateTestFilePath(generator, chunkIndex) {
  const dir = path.join(process.cwd(), 'tests', 'e2e', 'generators');
  if (generator.toLowerCase() === 'character' || generator.toLowerCase() === 'vfx' || generator.toLowerCase() === 'nature') {
    return path.join(dir, `${generator.toLowerCase()}.part${chunkIndex + 1}.test.cjs`);
  }
  return path.join(dir, `${generator.toLowerCase()}.test.cjs`);
}

/**
 * 메인 실행 함수입니다. 모든 생성기에 대해 테스트 매트릭스를 읽어와 E2E 테스트 파일들을 생성합니다.
 */
function main() {
  console.log('Generating E2E test files...');

  const generators = Object.keys(GENERATOR_CONFIG);
  const outputDir = path.join(process.cwd(), 'tests', 'e2e', 'generators');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const generator of generators) {
    const cases = loadTestMatrix(generator);
    if (cases.length === 0) {
      console.warn(`No test cases found for ${generator}`);
      continue;
    }

    const chunks = splitTestCases(cases, 2000);

    if (chunks.length > 1) {
      for (let i = 0; i < chunks.length; i++) {
        const testCode = generateTestTemplate(generator, chunks[i]);
        const fileName = `${generator.toLowerCase()}.part${i + 1}.test.cjs`;
        const filePath = path.join(outputDir, fileName);
        fs.writeFileSync(filePath, testCode, 'utf-8');
        console.log(`Generated: ${fileName} (${chunks[i].length} cases)`);
      }
    } else {
      const testCode = generateTestTemplate(generator, cases);
  const fileName = `${generator.toLowerCase()}.test.js`;
  const filePath = path.join(outputDir, fileName);
  fs.writeFileSync(filePath, testCode, 'utf-8');
  console.log(`Generated: ${fileName} (${cases.length} cases)`);
    }
  }

  console.log('\nAll test files generated successfully!');
}

main();
