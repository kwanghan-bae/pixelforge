#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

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
 * 입력 CSV 파일들이 위치한 디렉토리 경로입니다.
 * @type {string}
 */
const CSV_DIR = path.join(__dirname, '../suggest_csv');

/** 
 * 생성된 마스크 큐가 저장될 출력 파일 경로입니다.
 * @type {string}
 */
const OUTPUT_FILE = path.join(__dirname, 'mask_generation_queue.csv');

/**
 * 주어진 경로의 CSV 파일을 읽어 객체 배열로 파싱합니다.
 * @param {string} filePath - 파싱할 CSV 파일의 절대 경로입니다.
 * @returns {Object[]} 파싱된 데이터 행들을 담은 객체 배열입니다.
 */
function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());

  if (lines.length === 0) return [];

  const headers = parseCSVLine(lines[0]);

  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length === headers.length) {
      const row = {};
      headers.forEach((header, index) => {
        row[header.trim()] = values[index].trim();
      });
      data.push(row);
    }
  }

  return data;
}

/**
 * CSV 파일의 한 줄을 파싱하여 배열로 반환합니다. 따옴표로 둘러싸인 값 내의 쉼표를 처리합니다.
 * @param {string} line - 파싱할 CSV 문자열 라인입니다.
 * @returns {string[]} 파싱된 값들의 배열입니다.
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
 * 원본 카테고리명을 시스템 내부에서 사용하는 마스크 카테고리명으로 매핑합니다.
 * @param {string} category - 원본 카테고리명 (예: '아이템', '캐릭터')입니다.
 * @returns {string} 매핑된 마스크 카테고리명 (예: 'props', 'character')입니다.
 */
function mapCategoryToMaskCategory(category) {
  const mapping = {
    '아이템': 'props',
    '캐릭터': 'character',
    '몬스터': 'creature',
    '맵/지형': 'terrain',
    '스킬': 'vfx',
    '직업': 'character',
    '퀘스트': 'props',
    '업적도감': 'props'
  };
  return mapping[category] || 'common';
}

/**
 * 아이템 이름과 타입을 기반으로 고유한 마스크 파일명을 생성합니다.
 * 타임스탬프와 짧은 UUID를 포함하여 중복을 방지합니다.
 * @param {string} name - 아이템 이름입니다.
 * @param {string} type - 아이템 타입입니다.
 * @returns {string} 생성된 JSON 파일명입니다.
 */
function generateMaskFileName(name, type) {
  const timestamp = Date.now();
  const uuid = crypto.randomUUID().substring(0, 8);
  
  let fileName = name
    .replace(/\(.*?\)/g, '')
    .replace(/\s+/g, '_')
    .replace(/[^a-zA-Z0-9가-힣_-]/g, '')
    .toLowerCase();

  return `${type}_${timestamp}_${uuid}_${fileName}.json`;
}

/**
 * 문자열 형태의 키워드 목록에서 유효한 키워드들을 추출합니다.
 * @param {string} keywordsStr - 쉼표로 구분된 키워드 문자열입니다.
 * @param {string} description - 참고할 설명 문구입니다. (현재 사용 안 함)
 * @returns {string[]} 추출된 키워드 배열 (최대 3개)입니다.
 */
function extractKeywords(keywordsStr, description) {
  const keywords = [];
  if (keywordsStr) {
    const parsed = keywordsStr.split(',').map(k => k.trim());
    keywords.push(...parsed.slice(0, 3));
  }
  return keywords;
}

/**
 * 시대/배경 문자열이 없을 경우 기본값을 반환합니다.
 * @param {string} periodStr - 원본 시대/배경 문자열입니다.
 * @returns {string} 처리된 시대/배경 문자열입니다.
 */
function extractPeriod(periodStr) {
  return periodStr || 'common';
}

/**
 * CSV의 한 행(row) 데이터를 시스템 큐 아이템 형식으로 변환합니다.
 * 카테고리별 세부 타입(weapon, armor 등)을 결정하고 파일명을 생성합니다.
 * @param {Object} row - CSV에서 파싱된 한 행 데이터입니다.
 * @returns {Object} 변환된 큐 아이템 객체입니다.
 */
function transformToQueueItem(row) {
  const category = row['카테고리'] || '';
  const name = row['이름(명칭)'] || row['이름'] || '';
  const period = row['시대/배경'] || '';
  const keywords = extractKeywords(row['핵심 디자인 키워드 (3개)'], row['비고(용도/특징)']);
  const description = row['비고(용도/특징)'] || '';

  let maskCategory = mapCategoryToMaskCategory(category);
  let type = maskCategory;

  if (category === '아이템') {
    const keywordsLower = keywords.join(' ').toLowerCase();
    if (keywordsLower.includes('검') || keywordsLower.includes('도') || keywordsLower.includes('창')) {
      type = 'weapon';
    } else if (keywordsLower.includes('갑') || keywordsLower.includes('투구') || keywordsLower.includes('방패')) {
      type = 'armor';
    } else if (keywordsLower.includes('활') || keywordsLower.includes('총') || keywordsLower.includes('화살')) {
      type = 'weapon';
    } else {
      type = 'props';
    }
  }

  const maskFileName = generateMaskFileName(name, type);

  return {
    category,
    maskCategory,
    type,
    name,
    maskFileName,
    period: extractPeriod(period),
    keywords,
    description,
    priority: determinePriority(category, keywords),
    sourceFile: ''
  };
}

/**
 * 카테고리와 키워드를 기반으로 해당 아이템의 생성 우선순위를 결정합니다.
 * @param {string} category - 아이템 카테고리입니다.
 * @param {string[]} keywords - 아이템 키워드 목록입니다.
 * @returns {string} '1' (높음) 또는 '2' (보통) 중 하나입니다.
 */
function determinePriority(category, keywords) {
  const highPriorityCats = ['아이템', '캐릭터', '몬스터'];
  const highPriorityKws = ['검', '갑', '무기', '보스', '왕'];

  if (highPriorityCats.includes(category)) return '1';
  if (keywords.some(kw => highPriorityKws.some(hp => kw.includes(hp)))) return '1';

  return '2';
}

/**
 * 지정된 여러 CSV 파일들을 순회하며 데이터를 읽고 변환합니다.
 * @returns {Object[]} 모든 파일에서 추출되어 변환된 큐 아이템 배열입니다.
 */
function processCSVFiles() {
  const csvFiles = [
    '아이템.csv',
    '캐릭터.csv',
    '몬스터.csv',
    '맵.csv',
    '스킬.csv',
    '직업.csv'
  ];

  const allItems = [];

  for (const csvFile of csvFiles) {
    const filePath = path.join(CSV_DIR, csvFile);
    if (!fs.existsSync(filePath)) {
      console.warn(`CSV 파일을 찾을 수 없습니다: ${csvFile}`);
      continue;
    }

    console.log(`파싱 중: ${csvFile}`);
    const data = parseCSV(filePath);
    console.log(`  - ${data.length} 항목 발견`);

    for (const row of data) {
      const queueItem = transformToQueueItem(row);
      queueItem.sourceFile = csvFile;
      allItems.push(queueItem);
    }
  }

  return allItems;
}

/**
 * 큐 아이템 리스트를 CSV 형식으로 파일에 저장합니다.
 * 각 필드를 쉼표로 구분하며, 텍스트 데이터는 따옴표로 감싸서 저장합니다.
 * @param {Object[]} queueItems - 저장할 큐 아이템 배열입니다.
 */
function saveQueue(queueItems) {
  const headers = [
    'priority',
    'category',
    'maskCategory',
    'type',
    'name',
    'maskFileName',
    'period',
    'keywords',
    'description',
    'sourceFile'
  ];

  const lines = [headers.join(',')];

  for (const item of queueItems) {
    // CSV 행 생성 (데이터 정제 포함)
    const row = [
      item.priority,
      item.category,
      item.maskCategory,
      item.type,
      `"${item.name}"`,
      item.maskFileName,
      item.period,
      `"${item.keywords.join(', ')}"`,
      `"${item.description}"`,
      item.sourceFile
    ];
    lines.push(row.join(','));
  }

  const content = lines.join('\n');
  fs.writeFileSync(OUTPUT_FILE, content, 'utf-8');
}

/**
 * 처리된 큐 아이템들의 통계 정보를 콘솔에 출력합니다.
 * @param {Object[]} queueItems - 통계를 낼 큐 아이템 배열입니다.
 */
function printStatistics(queueItems) {
  console.log('\n=== 통계 ===');

  const byCategory = {};
  const byType = {};
  const byPriority = {};

  for (const item of queueItems) {
    byCategory[item.category] = (byCategory[item.category] || 0) + 1;
    byType[item.type] = (byType[item.type] || 0) + 1;
    byPriority[item.priority] = (byPriority[item.priority] || 0) + 1;
  }

  console.log('\n카테고리별:');
  Object.entries(byCategory).sort((a, b) => b[1] - a[1]).forEach(([cat, count]) => {
    console.log(`  ${cat}: ${count}`);
  });

  console.log('\n마스크 타입별:');
  Object.entries(byType).sort((a, b) => b[1] - a[1]).forEach(([type, count]) => {
    console.log(`  ${type}: ${count}`);
  });

  console.log('\n우선순위별:');
  const prioLabels = { '1': '높음', '2': '중간' };
  Object.entries(byPriority).sort((a, b) => a[0] - b[0]).forEach(([prio, count]) => {
    console.log(`  ${prioLabels[prio] || prio}: ${count}`);
  });

  console.log(`\n총 항목 수: ${queueItems.length}`);
}

/**
 * 메인 실행 함수입니다. CSV 파싱부터 저장, 통계 출력까지의 과정을 조율합니다.
 * @async
 */
async function main() {
  console.log('CSV 마스크 생성 목록 파서 시작 (고유 파일명 버전)...\n');

  if (!fs.existsSync(CSV_DIR)) {
    console.error(`CSV 디렉토리를 찾을 수 없습니다: ${CSV_DIR}`);
    process.exit(1);
  }

  const queueItems = processCSVFiles();
  saveQueue(queueItems);
  printStatistics(queueItems);

  console.log(`\n✅ 마스크 생성 목록이 저장되었습니다 (고유 파일명 적용): ${OUTPUT_FILE}`);
}

main().catch(console.error);
