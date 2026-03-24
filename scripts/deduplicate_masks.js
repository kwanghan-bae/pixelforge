#!/usr/bin/env node

import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

/** 현재 실행 중인 파일의 절대 경로 */
const __filename = fileURLToPath(import.meta.url);
/** 현재 실행 중인 파일이 위치한 디렉토리 경로 */
const __dirname = path.dirname(__filename);
/** 마스크 JSON 파일들이 위치한 루트 디렉토리 경로 */
const MASKS_DIR = path.join(__dirname, '../src/data/masks');
/** 중복 검사 결과 보고서가 저장될 파일 경로 */
const REPORT_FILE = path.join(__dirname, 'deduplication_report.json');

/**
 * 지정된 디렉토리와 그 하위 디렉토리를 재귀적으로 탐색하여 모든 .json 파일의 경로를 반환합니다.
 * @param {string} dir - 탐색을 시작할 디렉토리 경로
 * @returns {string[]} 발견된 모든 JSON 파일의 절대 경로 배열
 */
function getAllJsonFiles(dir) {
  const files = [];

  /**
   * 내부 재귀 함수로 디렉토리를 스캔합니다.
   * @param {string} currentDir - 현재 스캔 중인 디렉토리
   */
  function scan(currentDir) {
    const entries = fs.readdirSync(currentDir);

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        scan(fullPath);
      } else if (entry.endsWith('.json')) {
        files.push(fullPath);
      }
    }
  }

  scan(dir);
  return files;
}

/**
 * 문자열 내용에 대해 SHA-256 해시값을 계산합니다.
 * @param {string} content - 해시를 계산할 문자열 내용
 * @returns {string} 계산된 16진수 해시 문자열
 */
function computeHash(content) {
  return crypto.createHash('sha256').update(content).digest('hex');
}

/**
 * 마스크 JSON 객체를 정규화하여 문자열로 변환합니다. 
 * 메타데이터와 레이어 정보를 포함하며, 특히 픽셀 좌표를 정렬하여 내용이 같으면 동일한 해시가 나오도록 합니다.
 * @param {Object} maskJson - 정규화할 마스크 JSON 객체
 * @returns {string} 정규화된 마스크 정보를 담은 JSON 문자열
 */
function normalizeMask(maskJson) {
  if (!maskJson || typeof maskJson !== 'object') {
    return JSON.stringify({ meta: {}, layers: [] });
  }

  const meta = maskJson.meta || {};
  const layers = Array.isArray(maskJson.layers) ? maskJson.layers : [];

  const normalized = {
    meta: { ...meta },
    layers: layers.map(layer => {
      const layerName = layer.name || 'unknown';
      const colorIndex = layer.colorIndex || 0;
      const pixels = Array.isArray(layer.pixels) ? layer.pixels : [];
      
      const sortedPixels = pixels
        .map(p => Array.isArray(p) ? p : [p[0] || 0, p[1] || 0])
        .sort((a, b) => {
          if (a[0] !== b[0]) return a[0] - b[0];
          return a[1] - b[1];
        });

      return {
        name: layerName,
        colorIndex: colorIndex,
        pixels: sortedPixels
      };
    })
  };

  return JSON.stringify(normalized);
}

/**
 * 마스크 파일 목록을 분석하여 중복된 마스크와 유효하지 않은 파일을 찾아냅니다.
 * @param {string[]} maskFiles - 분석할 마스크 파일 경로 배열
 * @returns {Object} 중복 목록(duplicates)과 유효하지 않은 파일 목록(invalidFiles)을 포함한 객체
 */
function findDuplicates(maskFiles) {
  const hashIndex = new Map();
  const duplicates = [];
  const invalidFiles = [];

  for (const filePath of maskFiles) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const maskJson = JSON.parse(content);

      if (!maskJson || !maskJson.meta) {
        invalidFiles.push({ filePath, reason: 'no_meta' });
        continue;
      }

      const normalized = normalizeMask(maskJson);
      const hash = computeHash(normalized);

      if (hashIndex.has(hash)) {
        const existing = hashIndex.get(hash);
        duplicates.push({
          original: existing.filePath,
          duplicate: filePath,
          hash: hash.substring(0, 16),
          category: maskJson.meta?.name || 'unknown'
        });
      } else {
        hashIndex.set(hash, {
          filePath,
          category: maskJson.meta?.name || 'unknown'
        });
      }
    } catch (error) {
      invalidFiles.push({ filePath, reason: error.message });
    }
  }

  return { duplicates, invalidFiles };
}

/**
 * 중복 및 유효성 검사 결과를 바탕으로 최종 보고서 객체를 생성합니다.
 * @param {Object[]} duplicates - 중복된 파일 정보 배열
 * @param {Object[]} invalidFiles - 유효하지 않은 파일 정보 배열
 * @param {string[]} maskFiles - 전체 마스크 파일 경로 배열
 * @returns {Object} 통계 및 상세 목록을 포함한 보고서 객체
 */
function generateReport(duplicates, invalidFiles, maskFiles) {
  const byCategory = {};

  for (const dup of duplicates) {
    byCategory[dup.category] = (byCategory[dup.category] || 0) + 1;
  }

  return {
    totalFiles: maskFiles.length,
    invalidFiles: invalidFiles.length,
    validFiles: maskFiles.length - invalidFiles.length,
    totalDuplicates: duplicates.length,
    uniqueMasks: maskFiles.length - invalidFiles.length - duplicates.length,
    byCategory,
    duplicateList: duplicates.slice(0, 50),
    invalidList: invalidFiles.slice(0, 20)
  };
}

/**
 * 메인 실행 함수입니다. 마스크 디렉토리를 스캔하고 중복을 찾아 보고서를 저장합니다.
 */
async function main() {
  console.log('마스크 중복 검색 시작...\n');

  if (!fs.existsSync(MASKS_DIR)) {
    console.error(`마스크 디렉토리를 찾을 수 없습니다: ${MASKS_DIR}`);
    process.exit(1);
  }

  const maskFiles = getAllJsonFiles(MASKS_DIR);
  console.log(`총 ${maskFiles.length} 개의 마스크 파일 발견\n`);

  console.log('중복 검색 중...');
  const { duplicates, invalidFiles } = findDuplicates(maskFiles);

  console.log(`\n유효하지 않은 파일: ${invalidFiles.length}`);
  console.log(`발견된 중복: ${duplicates.length}\n`);

  const report = generateReport(duplicates, invalidFiles, maskFiles);

  console.log('=== 중복 검사 보고서 ===');
  console.log(`총 파일: ${report.totalFiles}`);
  console.log(`유효 파일: ${report.validFiles}`);
  console.log(`중복 파일: ${report.totalDuplicates}`);
  console.log(`유니크 마스크: ${report.uniqueMasks}\n`);

  if (report.invalidFiles > 0) {
    console.log(`유효하지 않은 파일 예시 (최대 20개):`);
    report.invalidList.forEach((invalid, i) => {
      console.log(`  ${i + 1}. ${path.basename(invalid.filePath)} - ${invalid.reason}`);
    });
  }

  if (report.totalDuplicates > 0) {
    console.log('\n카테고리별 중복:');
    Object.entries(report.byCategory).sort((a, b) => b[1] - a[1]).forEach(([category, count]) => {
      console.log(`  ${category}: ${count}`);
    });

    console.log('\n중복 파일 예시 (최대 50개):');
    report.duplicateList.forEach((dup, i) => {
      console.log(`  ${i + 1}. ${dup.category}`);
      console.log(`     원본: ${path.basename(dup.original)}`);
      console.log(`     중복: ${path.basename(dup.duplicate)}`);
      console.log(`     해시: ${dup.hash}\n`);
    });
  }

  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2), 'utf-8');
  console.log(`\n보고서가 저장되었습니다: ${REPORT_FILE}`);
}

main().catch(console.error);
