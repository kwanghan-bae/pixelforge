#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/** 현재 실행 중인 파일의 절대 경로입니다. */
const __filename = fileURLToPath(import.meta.url);
/** 현재 실행 중인 파일이 위치한 디렉토리 경로입니다. */
const __dirname = path.dirname(__filename);
/** 마스크 생성 큐 CSV 파일 경로입니다. */
const QUEUE_FILE = path.join(__dirname, 'mask_generation_queue.csv');
/** 생성된 마스크 JSON 파일들이 저장될 루트 디렉토리 경로입니다. */
const MASKS_DIR = path.join(__dirname, '../src/data/masks');

/** 아이템 타입별 기본 마스크 템플릿 정의입니다. */
const BASE_TEMPLATES = {
  weapon: { width: 32, height: 64, layers: { blade: { colorIndex: 23, pattern: 'vertical_line' }, hilt: { colorIndex: 15, pattern: 'horizontal_line' }, guard: { colorIndex: 18, pattern: 'diamond' } } },
  armor: { width: 32, height: 64, layers: { body: { colorIndex: 20, pattern: 'rect_with_hole' }, chest: { colorIndex: 22, pattern: 'center_rect' }, shoulders: { colorIndex: 21, pattern: 'side_circles' } } },
  props: { width: 32, height: 32, layers: { base: { colorIndex: 16, pattern: 'rect' }, detail: { colorIndex: 17, pattern: 'dots' } } },
  character: { width: 32, height: 64, layers: { head: { colorIndex: 9, pattern: 'circle' }, body: { colorIndex: 10, pattern: 'rect' }, legs: { colorIndex: 10, pattern: 'bottom_rects' } } },
  creature: { width: 32, height: 64, layers: { body: { colorIndex: 18, pattern: 'organic_shape' }, eyes: { colorIndex: 9, pattern: 'small_dots' }, detail: { colorIndex: 17, pattern: 'decorative' } } },
  vfx: { width: 32, height: 32, layers: { core: { colorIndex: 25, pattern: 'center_circle' }, particles: { colorIndex: 24, pattern: 'scattered_dots' } } },
  terrain: { width: 32, height: 32, layers: { base: { colorIndex: 13, pattern: 'rect' }, texture: { colorIndex: 14, pattern: 'noise' } } }
};

/**
 * CSV 라인을 파싱합니다.
 * @param {string} line - CSV 행
 * @returns {string[]} 파싱된 값 배열
 */
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') inQuotes = !inQuotes;
    else if (char === ',' && !inQuotes) { result.push(current); current = ''; }
    else current += char;
  }
  result.push(current);
  return result.map(v => v.trim());
}

/**
 * 생성 큐 파일을 로드합니다.
 * @returns {Object[]} 큐 아이템 배열
 */
function loadQueue() {
  if (!fs.existsSync(QUEUE_FILE)) return [];
  const content = fs.readFileSync(QUEUE_FILE, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());
  if (lines.length === 0) return [];
  const headers = parseCSVLine(lines[0]);
  const items = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length === headers.length) {
      const item = {};
      headers.forEach((header, index) => { item[header] = values[index]; });
      items.push(item);
    }
  }
  return items;
}

/** 패턴 생성용 헬퍼 함수: 선형(가로/세로) */
function drawLinePattern(pixels, pattern, width, height, rng) {
  if (pattern === 'vertical_line') {
    const cx = Math.floor(width / 2);
    for (let y = 0; y < height; y++) for (let x = cx - 1; x <= cx + 1; x++) if (rng() > 0.2) pixels.push([x, y]);
  } else {
    const cy = Math.floor(height / 2);
    for (let x = 0; x < width; x++) for (let y = cy - 1; y <= cy + 1; y++) if (rng() > 0.2) pixels.push([x, y]);
  }
}

/** 패턴 생성용 헬퍼 함수: 도형(사각형/원/다이아몬드) */
function drawShapePattern(pixels, pattern, width, height, rng) {
  if (pattern === 'rect' || pattern === 'rect_with_hole') {
    for (let x = 4; x < width - 4; x++) {
      for (let y = 4; y < height - 4; y++) {
        if (pattern === 'rect_with_hole' && x > 10 && x < 22 && y > 20 && y < 35) continue;
        if (rng() > 0.15) pixels.push([x, y]);
      }
    }
  } else if (pattern === 'circle' || pattern === 'center_circle') {
    const cx = Math.floor(width / 2);
    const cy = pattern === 'circle' ? Math.floor(height / 4) : Math.floor(height / 2);
    const radius = pattern === 'circle' ? Math.min(width, height) / 4 : 5;
    for (let x = 0; x < width; x++) for (let y = 0; y < height; y++) {
      if (Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) < radius && rng() > 0.2) pixels.push([x, y]);
    }
  } else if (pattern === 'diamond') {
    const mx = Math.floor(width / 2), my = Math.floor(height / 4), sz = 4;
    for (let i = 0; i < sz; i++) for (let j = 0; j < sz - i; j++) { pixels.push([mx + j, my + i]); pixels.push([mx - j, my + i]); }
  }
}

/** 패턴 생성용 헬퍼 함수: 유기적/특수 형태 */
function drawSpecialPattern(pixels, pattern, width, height, rng) {
  if (pattern === 'organic_shape') {
    for (let x = 8; x < 24; x++) for (let y = 10; y < 50; y++) if (Math.sin(x * 0.3) * Math.cos(y * 0.3) > -0.3 && rng() > 0.15) pixels.push([x, y]);
  } else if (pattern === 'small_dots') {
    [[12, 18], [20, 18]].forEach(([x, y]) => { for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (rng() > 0.3) pixels.push([x + dx, y + dy]); });
  } else if (pattern === 'bottom_rects') {
    for (let x = 12; x < 20; x++) for (let y = 10; y < height; y++) if (rng() > 0.15) pixels.push([x, y]);
    [[6, 10, 35], [22, 26, 35]].forEach(([sx, ex, sy]) => { for (let x = sx; x < ex; x++) for (let y = sy; y < height; y++) if (rng() > 0.15) pixels.push([x, y]); });
  } else if (pattern === 'scattered_dots' || pattern === 'noise' || pattern === 'dots' || pattern === 'decorative') {
    const count = pattern === 'scattered_dots' ? 30 : (pattern === 'dots' ? 15 : 10);
    if (pattern === 'noise') { for (let x = 0; x < width; x++) for (let y = 0; y < height; y++) if (rng() > 0.7) pixels.push([x, y]); }
    else { for (let i = 0; i < count; i++) pixels.push([Math.floor(rng() * width), Math.floor(rng() * height)]); }
  }
}

/**
 * 주어진 패턴과 크기에 따라 픽셀 좌표 배열을 생성합니다.
 * @param {string} pattern - 패턴 이름
 * @param {number} width - 너비
 * @param {number} height - 높이
 * @param {number} seed - 시드
 * @returns {number[][]} 픽셀 좌표 배열
 */
function generatePixels(pattern, width, height, seed) {
  const pixels = [];
  const rng = seededRandom(seed);
  if (pattern.includes('line')) drawLinePattern(pixels, pattern, width, height, rng);
  else if (['rect', 'circle', 'diamond', 'center_rect', 'center_circle', 'rect_with_hole'].includes(pattern)) drawShapePattern(pixels, pattern, width, height, rng);
  else drawSpecialPattern(pixels, pattern, width, height, rng);
  if (pixels.length === 0) { // Default fallback
    for (let x = 4; x < width - 4; x++) for (let y = 4; y < height - 4; y++) if (rng() > 0.2) pixels.push([x, y]);
  }
  return pixels;
}

/** 시드 기반 난수 생성기 */
function seededRandom(seed) {
  let state = (seed * 9999999) % 2147483647;
  return () => { state = (state * 16807) % 2147483647; return (state - 1) / 2147483646; };
}

/** 마스크 JSON 생성 */
function generateMaskJSON(item) {
  const { type, name, period, keywords, description } = item;
  const template = BASE_TEMPLATES[type] || BASE_TEMPLATES.props;
  const mask = { meta: { region: period || 'common', style: 'standard', name, nameEng: '', keywords: keywords ? keywords.split(',').map(k => k.trim()) : [], period: period || 'common', description: description || '' }, layers: [] };
  const seed = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  Object.entries(template.layers).forEach(([layerName, config]) => {
    mask.layers.push({ name: layerName, colorIndex: config.colorIndex, pixels: generatePixels(config.pattern, template.width, template.height, seed + layerName.length) });
  });
  return mask;
}

/** 마스크 저장 */
function saveMask(mask, category, fileName) {
  const dir = path.join(MASKS_DIR, category);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, fileName), JSON.stringify(mask, null, 2));
}

/** 메인 함수 */
async function main() {
  console.log('🚀 마스크 JSON 생성 시작...');
  const queueItems = loadQueue();
  if (queueItems.length === 0) { console.log('생성할 항목이 없습니다.'); return; }
  console.log(`${queueItems.length} 개의 마스크 생성 중...`);
  let created = 0, skipped = 0;
  queueItems.forEach((item, i) => {
    const filePath = path.join(MASKS_DIR, item.maskCategory, item.maskFileName);
    if (fs.existsSync(filePath)) { skipped++; return; }
    try {
      const mask = generateMaskJSON(item);
      saveMask(mask, item.maskCategory, item.maskFileName);
      created++;
      if (i % 100 === 0) process.stdout.write('.');
    } catch (e) { console.error(`\n❌ Error: ${item.name}`, e.message); }
  });
  console.log(`\n✅ 완료! (생성: ${created}, 건너뜀: ${skipped})`);
}

main().catch(console.error);
