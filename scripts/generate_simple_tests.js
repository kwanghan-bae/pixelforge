import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/** 현재 실행 중인 파일의 절대 경로입니다. */
const __filename = fileURLToPath(import.meta.url);
/** 현재 실행 중인 파일이 위치한 디렉토리 경로입니다. */
const __dirname = path.dirname(__filename);

/** 
 * 테스트 매트릭스 JSON 파일들이 저장된 디렉토리 경로입니다. 
 * @type {string}
 */
const TEST_MATRIX_DIR = path.join(__dirname, '..', 'tests', 'e2e', 'generated');

/**
 * 특정 생성기에 대한 테스트 매트릭스 데이터를 로드합니다.
 * @param {string} generator - 생성기 이름
 * @returns {Object[]} 테스트 케이스 배열
 */
function loadTestMatrix(generator) {
  const filePath = path.join(TEST_MATRIX_DIR, `${generator.toLowerCase()}_test_matrix.json`);
  if (!fs.existsSync(filePath)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

/**
 * 메인 실행 함수입니다. 주요 생성기들에 대해 상위 50개 테스트 케이스만 포함하는 경량 E2E 테스트 파일을 생성합니다.
 */
function main() {
  console.log('Generating simple E2E test files...');

  const generators = ['Weapon', 'Item', 'Armor', 'Building', 'Nature', 'Terrain', 'UI', 'Props'];
  const outputDir = path.join(__dirname, '..', 'tests', 'e2e', 'generators');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const generator of generators) {
    const cases = loadTestMatrix(generator);
    if (cases.length === 0) {
      console.warn(`No test cases found for ${generator}`);
      continue;
    }

    const template = `import { test, expect } from '@playwright/test';
import { validateAsset } from '../utils/asset-validator.js';
import { extractCanvasData } from '../utils/canvas-extractor.js';

const testCases = ${JSON.stringify(cases.slice(0, 50), null, 2)};

test.describe('${generator} (Sample 50 cases)', () => {
  testCases.forEach((tc, index) => {
    test(testCases[index].name, async ({ page }) => {
      await page.goto('/');

      await page.waitForFunction(() => typeof window.app !== 'undefined', { timeout: 10000 });

      const result = await page.evaluate(async (params, generatorName) => {
        if (!window.app) {
          return { success: false, error: 'App not initialized' };
        }

        return new Promise((resolve) => {
          setTimeout(() => {
            try {
              const generatorList = window.app.generators.map(g => g.getName());
              const genIndex = generatorList.indexOf(generatorName);

              if (genIndex === -1) {
                resolve({ success: false, error: 'Generator not found: ' + generatorName });
                return;
              }

              window.app.selectGenerator(genIndex);
              window.app.setParams(params);
              window.app.regenerate();
              resolve({ success: true });
            } catch (e) {
              resolve({ success: false, error: e.message });
            }
          }, 100);
        });
      }, tc.params, '${generator}');

      if (!result.success) {
        throw new Error(result.error || 'Unknown error');
      }

      await page.waitForTimeout(500);

      const pixels = await extractCanvasData(page);

      const validationResult = validateAsset(pixels, {
        minPixels: 10,
        minColors: 1,
        maxColors: 256,
      });

      if (!validationResult.valid) {
        console.error('Asset validation failed for ' + tc.name + ':', validationResult.errors);
      }

      expect(validationResult.valid).toBe(true);
    });
  });
});
`;

    const fileName = `${generator.toLowerCase()}_simple.test.js`;
    const filePath = path.join(outputDir, fileName);
    fs.writeFileSync(filePath, template, 'utf-8');
    console.log(`Generated: ${fileName} (50 sample cases)`);
  }

  console.log('\nAll simple test files generated successfully!');
}

main();
