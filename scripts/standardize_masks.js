import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/** 
 * 현재 실행 중인 파일의 절대 경로입니다.
 * @type {string}
 */
const __filename = fileURLToPath(import.meta.url);

/** 
 * 현재 실행 중인 파일이 위치한 디렉토리 경로입니다.
 * @type {string}
 */
const __dirname = path.dirname(__filename);

/** 
 * 마스크 데이터가 저장된 디렉토리 경로입니다.
 * @type {string}
 */
const MASKS_DIR = path.join(process.cwd(), 'src', 'data', 'masks');

/** 
 * 마스크 데이터 백업 디렉토리 경로입니다.
 * @type {string}
 */
const BACKUP_DIR = path.join(process.cwd(), 'src', 'data', 'masks.backup');

/** 
 * 로그 파일이 저장될 디렉토리 경로입니다.
 * @type {string}
 */
const LOG_DIR = path.join(process.cwd(), 'logs');

/** 
 * 표준화 작업 결과 리포트 파일 경로입니다.
 * @type {string}
 */
const REPORT_FILE = path.join(process.cwd(), 'reports', 'standardization_report.json');

/** 
 * 표준화 작업 중 발생한 에러 로그 파일 경로입니다.
 * @type {string}
 */
const ERROR_LOG_FILE = path.join(LOG_DIR, 'standardization_errors.json');

/**
 * 마스크 데이터의 백업을 생성합니다.
 * @returns {boolean} 백업 성공 여부입니다. 이미 백업 디렉토리가 존재하면 false를 반환합니다.
 */
function createBackup() {
  console.log('Creating backup...');
  if (fs.existsSync(BACKUP_DIR)) {
    console.warn(`Backup directory already exists: ${BACKUP_DIR}`);
    return false;
  }

  fs.cpSync(MASKS_DIR, BACKUP_DIR, { recursive: true });
  console.log(`Backup created: ${BACKUP_DIR}`);
  return true;
}

/**
 * 16진수 문자열 또는 배열 형태의 그리드 데이터를 숫자 배열로 파싱합니다.
 * @param {string|string[]|number[][]} hexData - 파싱할 그리드 데이터입니다.
 * @returns {number[]|number[][]} 파싱된 숫자 그리드 데이터입니다.
 */
function parseHexGrid(hexData) {
  if (typeof hexData === 'string') {
    return hexData.split('').map(c => parseInt(c, 16));
  } else if (Array.isArray(hexData)) {
    return hexData.map(row => {
      if (typeof row === 'string') {
        return row.split('').map(c => parseInt(c, 16));
      }
      return row;
    });
  }
  return [];
}

/**
 * 16진수 그리드 데이터를 픽셀 좌표 배열로 변환합니다.
 * @param {number[]|number[][]} hexGrid - 16진수 그리드 데이터입니다.
 * @param {number} [width=32] - 이미지 너비입니다.
 * @param {number} [height=32] - 이미지 높이입니다.
 * @returns {number[][]} 픽셀 좌표([x, y]) 배열입니다.
 */
function hexGridToPixels(hexGrid, width = 32, height = 32) {
  const pixels = [];
  const flatGrid = Array.isArray(hexGrid[0]) ? hexGrid : [hexGrid];

  for (let y = 0; y < height && y < flatGrid.length; y++) {
    const row = flatGrid[y];
    for (let x = 0; x < width && x < row.length; x++) {
      const val = row[x];
      if (val !== 0) {
        pixels.push([x, y]);
      }
    }
  }
  return pixels;
}

/**
 * 다양한 형식의 마스크 데이터를 표준 레이어 형식으로 변환합니다.
 * @param {Object} maskData - 변환할 원본 마스크 데이터입니다.
 * @param {string} filePath - 현재 처리 중인 파일 경로입니다 (에러 보고용).
 * @returns {Object} 표준화된 마스크 데이터 객체입니다.
 * @throws {Error} 인식할 수 없는 형식일 경우 에러를 발생시킵니다.
 */
function convertMaskToStandardFormat(maskData, filePath) {
  const result = {
    meta: maskData.meta || { region: 'common', style: 'standard' },
    layers: []
  };

  if (maskData.layers && Array.isArray(maskData.layers)) {
    result.layers = maskData.layers;
  } else if (maskData.grid !== undefined) {
    const hexGrid = maskData.grid;
    const pixelData = hexGridToPixels(hexGrid, maskData.width || 32, maskData.height || 32);

    result.layers.push({
      name: 'base',
      colorIndex: 46,
      pixels: pixelData
    });
  } else if (Array.isArray(maskData)) {
    const pixelData = hexGridToPixels(maskData);
    result.layers.push({
      name: 'base',
      colorIndex: 46,
      pixels: pixelData
    });
  } else {
    throw new Error(`Unrecognized mask format in: ${filePath}`);
  }

  return result;
}

/**
 * 개별 마스크 파일을 읽어 표준 형식으로 변환하고 저장합니다.
 * @param {string} filePath - 처리할 마스크 파일의 경로입니다.
 * @returns {Object} 처리 결과 (성공 여부, 건너뜀 여부, 에러 메시지 등)입니다.
 */
function processMaskFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const originalData = JSON.parse(content);

    if (originalData.layers && Array.isArray(originalData.layers)) {
      return { success: true, skipped: true };
    }

    const convertedData = convertMaskToStandardFormat(originalData, filePath);

    fs.writeFileSync(filePath, JSON.stringify(convertedData, null, 2), 'utf-8');
    return { success: true, skipped: false };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * 지정된 디렉토리를 재귀적으로 순회하며 모든 마스크 JSON 파일을 표준 형식으로 처리합니다.
 * 디렉토리 구조를 유지하면서 각 파일을 검사하고 변환이 필요한 경우에만 작업을 수행합니다.
 * @param {string} dir - 순회할 디렉토리 경로입니다.
 * @param {Object} report - 처리 결과를 기록할 리포트 객체입니다.
 * @returns {Object} 업데이트된 리포트 객체입니다.
 */
function processDirectory(dir, report) {
  const files = fs.readdirSync(dir);
  let processed = 0;
  let skipped = 0;
  let failed = 0;

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      // 하위 디렉토리 재귀 호출
      const subReport = processDirectory(filePath, {});
      processed += subReport.processed;
      skipped += subReport.skipped;
      failed += subReport.failed;
    } else if (file.endsWith('.json')) {
      // JSON 마스크 파일 처리
      const result = processMaskFile(filePath);

      if (result.success) {
        if (result.skipped) {
          skipped++;
        } else {
          processed++;
        }
      } else {
        failed++;
        report.errors.push({ file: filePath, error: result.error });
      }
    }
  }

  // 집계 결과 저장
  report.processed = (report.processed || 0) + processed;
  report.skipped = (report.skipped || 0) + skipped;
  report.failed = (report.failed || 0) + failed;
  return report;
}

/**
 * 메인 실행 함수입니다. 백업 생성 후 마스크 표준화 작업을 수행합니다.
 */
function main() {
  console.log('Mask Standardization Tool');
  console.log('========================\n');

  const backupCreated = createBackup();
  if (!backupCreated) {
    console.warn('Skipping standardization (backup already exists)');
    console.log('Remove existing backup to continue:');
    console.log(`rm -rf "${BACKUP_DIR}"`);
    return;
  }

  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }

  const report = {
    startTime: new Date().toISOString(),
    endTime: null,
    processed: 0,
    skipped: 0,
    failed: 0,
    errors: []
  };

  console.log(`Processing masks in: ${MASKS_DIR}`);
  console.log();

  processDirectory(MASKS_DIR, report);

  report.endTime = new Date().toISOString();
  const duration = new Date(report.endTime) - new Date(report.startTime);

  const reportDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }

  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2), 'utf-8');
  fs.writeFileSync(ERROR_LOG_FILE, JSON.stringify(report.errors, null, 2), 'utf-8');

  console.log('\n=== Standardization Complete ===');
  console.log(`Processed: ${report.processed}`);
  console.log(`Skipped (already standard): ${report.skipped}`);
  console.log(`Failed: ${report.failed}`);
  console.log(`Duration: ${(duration / 1000).toFixed(2)} seconds`);

  if (report.failed > 0) {
    console.log(`\nErrors logged to: ${ERROR_LOG_FILE}`);
  }
  console.log(`\nReport saved to: ${REPORT_FILE}`);
}

main();
