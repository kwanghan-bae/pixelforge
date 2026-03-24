import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/** 현재 실행 중인 파일의 절대 경로 */
const __filename = fileURLToPath(import.meta.url);
/** 현재 실행 중인 파일이 위치한 디렉토리 경로 */
const __dirname = path.dirname(__filename);

/** 소스 마스크 파일들이 저장된 디렉토리 경로 */
const SRC_MASKS_DIR = path.join(__dirname, '../src/data/masks');
/** 웹 서버를 통해 접근 가능한 공용(Public) 디렉토리 경로 */
const PUBLIC_DIR = path.join(__dirname, '../public');
/** 공용 디렉토리 내 마스크 파일들이 복사될 디렉토리 경로 */
const PUBLIC_MASKS_DIR = path.join(PUBLIC_DIR, 'masks');
/** 생성된 마스크 매니페스트 JSON 파일이 저장될 경로 */
const MANIFEST_PATH = path.join(PUBLIC_DIR, 'mask_manifest.json');

// 공용 디렉토리가 존재하지 않으면 생성합니다.
if (!fs.existsSync(PUBLIC_DIR)) fs.mkdirSync(PUBLIC_DIR);
if (!fs.existsSync(PUBLIC_MASKS_DIR)) fs.mkdirSync(PUBLIC_MASKS_DIR, { recursive: true });

/** 전체 마스크 정보를 담을 매니페스트 배열 */
const manifest = [];

/**
 * 지정된 디렉토리를 재귀적으로 탐색하여 마스크 파일을 찾고, 매니페스트에 추가 및 공용 디렉토리로 복사합니다.
 * @param {string} dir - 현재 탐색 중인 디렉토리 경로
 * @param {string} baseDir - 기준이 되는 루트 마스크 디렉토리 경로 (상대 경로 계산용)
 */
function scanDirectory(dir, baseDir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            scanDirectory(fullPath, baseDir);
        } else if (file.endsWith('.json')) {
            const relativePath = path.relative(baseDir, fullPath);
            const id = relativePath.replace(/\\/g, '/').replace('.json', '').replace(/\//g, '.');
            
            // 메타데이터 추출을 위해 파일 내용 읽기
            const content = fs.readFileSync(fullPath, 'utf-8');
            try {
                const data = JSON.parse(content);
                const tags = {
                    category: id.split('.')[0],
                    type: id.split('.')[1],
                    name: id.split('.').slice(2).join('.'),
                    region: data.meta?.region || 'common',
                    style: data.meta?.style || 'standard'
                };

                // 매니페스트에 추가
                manifest.push({
                    id,
                    path: relativePath.replace(/\\/g, '/'),
                    tags
                });

                // public/masks 디렉토리로 복사
                const destPath = path.join(PUBLIC_MASKS_DIR, relativePath);
                const destDir = path.dirname(destPath);
                if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
                fs.copyFileSync(fullPath, destPath);

            } catch (e) {
                console.error(`Error parsing ${fullPath}:`, e);
            }
        }
    }
}

console.log('Scanning masks and generating manifest...');
scanDirectory(SRC_MASKS_DIR, SRC_MASKS_DIR);

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
console.log(`Manifest generated with ${manifest.length} masks.`);
console.log(`Assets copied to ${PUBLIC_MASKS_DIR}`);
