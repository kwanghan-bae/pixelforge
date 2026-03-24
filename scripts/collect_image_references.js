#!/usr/bin/env node

import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import { buildSearchQuery, sanitizeFilename } from './librarian_helper.js';

/** 현재 실행 중인 파일의 절대 경로 */
const __filename = fileURLToPath(import.meta.url);
/** 현재 실행 중인 파일이 위치한 디렉토리 경로 */
const __dirname = path.dirname(__filename);
/** 마스크 생성 큐가 저장된 CSV 파일 경로 */
const QUEUE_FILE = path.join(__dirname, 'mask_generation_queue.csv');
/** 수집된 이미지 참조 정보가 저장될 출력 디렉토리 경로 */
const OUTPUT_DIR = path.join(__dirname, '../reference_images');

/**
 * 주어진 경로의 디렉토리가 존재하지 않으면 생성합니다.
 * @param {string} dirPath - 생성할 디렉토리 경로
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * CSV 파일의 한 줄을 파싱하여 배열로 반환합니다. 따옴표로 묶인 값 내의 쉼표를 처리합니다.
 * @param {string} line - 파싱할 CSV 문자열 라인
 * @returns {string[]} 파싱된 값들의 배열
 */
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current);
  return result.map(v => v.trim());
}

/**
 * 마스크 생성 큐 CSV 파일을 로드하여 객체 배열로 반환합니다.
 * @returns {Object[]} 큐 아이템 객체 배열
 */
function loadQueue() {
  const content = fs.readFileSync(QUEUE_FILE, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());

  if (lines.length === 0) return [];

  const headers = parseCSVLine(lines[0]);
  const items = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length === headers.length) {
      const item = {};
      headers.forEach((header, index) => {
        item[header] = values[index];
      });
      items.push(item);
    }
  }

  return items;
}

/**
 * 특정 아이템에 대한 이미지 참조를 검색하고 결과를 저장합니다.
 * 우선순위가 높은 항목(priority 1)에 대해서만 검색을 수행합니다.
 * @param {Object} item - 검색할 큐 아이템 객체
 * @param {string} item.type - 아이템 타입
 * @param {string} item.maskFileName - 마스크 파일명
 * @param {string} item.priority - 우선순위 ('1' 또는 '2')
 * @returns {Promise<Object>} 검색 성공 여부와 결과 또는 실패 원인을 포함한 객체
 */
async function searchImageReferences(item) {
  const { type, maskFileName, priority } = item;

  // 우선순위가 1인 항목만 실제 검색 수행
  if (Number.parseInt(priority) > 1) {
    return { success: false, reason: 'low_priority' };
  }

  const searchQuery = buildSearchQuery(item);
  const categoryDir = path.join(OUTPUT_DIR, item.maskCategory);
  ensureDir(categoryDir);

  const imageFileName = sanitizeFilename(maskFileName.replace('.json', '.txt'));
  const imagePath = path.join(categoryDir, imageFileName);

  // 이미 존재하면 건너뜀
  if (fs.existsSync(imagePath)) {
    return { success: false, reason: 'already_exists' };
  }

  try {
    const result = {
      query: searchQuery,
      url: 'TODO_USE_WEBSERVICE',
      title: item.name
    };

    // 검색 결과 파일 저장
    fs.writeFileSync(imagePath, JSON.stringify(result, null, 2), 'utf-8');

    return {
      success: true,
      query: searchQuery,
      result: result
    };
  } catch (error) {
    return { success: false, reason: 'save_error', error: error.message };
  }
}

/**
 * 마스크 생성 큐를 순회하며 우선순위가 높은 항목들에 대해 이미지 참조를 수집합니다.
 * 수집 과정의 통계를 출력하고 결과를 로그 파일에 저장합니다.
 * @returns {Promise<Object>} 수집 결과 통계 객체
 */
async function collectImages() {
  console.log('이미지 참조 수집 시작...\n');

  ensureDir(OUTPUT_DIR);

  const queueItems = loadQueue();
  const highPriorityItems = queueItems.filter(item => Number.parseInt(item.priority) === 1);

  console.log(`총 ${queueItems.length} 항목 중 ${highPriorityItems.length} 개 우선순위 항목 검색\n`);

  const stats = {
    total: highPriorityItems.length,
    searched: 0,
    found: 0,
    skipped: 0,
    failed: 0,
    byType: {}
  };

  const searchResults = [];

  for (let i = 0; i < highPriorityItems.length; i++) {
    const item = highPriorityItems[i];

    stats.byType[item.type] = (stats.byType[item.type] || 0) + 1;

    const result = await searchImageReferences(item);
    searchResults.push({ item, result });

    if (result.success) {
      stats.found++;
      process.stdout.write('+');
    } else if (result.reason === 'already_exists' || result.reason === 'low_priority') {
      stats.skipped++;
      process.stdout.write('S');
    } else {
      stats.failed++;
      process.stdout.write('.');
    }

    stats.searched++;

    if (i > 0 && i % 20 === 0) {
      process.stdout.write(` ${i}/${highPriorityItems.length}\n`);
    }

    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log(`\n\n=== 수집 완료 ===`);
  console.log(`검색: ${stats.searched}`);
  console.log(`발견: ${stats.found}`);
  console.log(`건너뜀: ${stats.skipped}`);
  console.log(`실패: ${stats.failed}`);

  console.log('\n타입별 검색 결과:');
  Object.entries(stats.byType).sort((a, b) => b[1] - a[1]).forEach(([type, count]) => {
    console.log(`  ${type}: ${count}`);
  });

  const searchLogPath = path.join(__dirname, 'image_search_log.json');
  fs.writeFileSync(searchLogPath, JSON.stringify(searchResults, null, 2), 'utf-8');
  console.log(`\n검색 로그가 저장되었습니다: ${searchLogPath}`);

  return stats;
}

/**
 * 메인 실행 함수입니다.
 */
async function main() {
  await collectImages();
}

main().catch(console.error);
