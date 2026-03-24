import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { EasternPalette } from '../src/core/EasternPalette.js';
import { writePng } from '../src/utils/PngEncoder.js';

/** 현재 파일의 디렉토리 경로입니다. */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
/** 마스크 파일들이 위치한 디렉토리 경로입니다. */
const MASKS_DIR = path.join(__dirname, '..', 'src', 'data', 'masks');
/** 렌더링 결과가 저장될 디렉토리 경로입니다. */
const OUT_DIR = path.join(__dirname, '..', 'output');

/**
 * [getColorForCategory] 함수는 마스크 파일 경로를 기반으로 해당 카테고리에 적합한 기본 색상 인덱스를 반환합니다.
 */
function getColorForCategory(filepath) {
    if (filepath.includes('gold') || filepath.includes('brass')) return 21; // Gold
    if (filepath.includes('jade') || filepath.includes('potion')) return 26; // Jade
    if (filepath.includes('fire')) return 31; // Red
    if (filepath.includes('water') || filepath.includes('ice')) return 36; // Blue
    if (filepath.includes('pine') || filepath.includes('bamboo')) return 41; // Green
    if (filepath.includes('wood') || filepath.includes('lattice') || filepath.includes('pole')) return 61; // Wood
    if (filepath.includes('scroll') || filepath.includes('paper')) return 56; // Paper
    if (filepath.includes('rock') || filepath.includes('stone')) return 51; // Ink/Stone
    return 16; // Iron default
}

/**
 * [render] 함수는 모든 마스크 파일을 순회하며 PNG 이미지로 렌더링하여 저장합니다.
 */
async function render() {
    console.log(`🧹 Cleaning output: ${OUT_DIR}`);
    if (fs.existsSync(OUT_DIR)) fs.rmSync(OUT_DIR, { recursive: true });
    fs.mkdirSync(OUT_DIR, { recursive: true });

    /**
     * [walkSync] 함수는 디렉토리를 재귀적으로 순회하며 파일 목록을 반환합니다.
     * (환각 방지를 위해 render 함수 내부에 정의)
     */
    const walkSync = (dir) => {
        let results = [];
        const list = fs.readdirSync(dir);
        list.forEach((file) => {
            file = path.join(dir, file);
            const stat = fs.statSync(file);
            if (stat && stat.isDirectory()) {
                results = results.concat(walkSync(file));
            } else {
                results.push(file);
            }
        });
        return results;
    };

    console.log(`🎨 Rendering all masks from ${MASKS_DIR}...`);

    let count = 0;
    const files = walkSync(MASKS_DIR);
    
    for (const filePath of files) {
        if (!filePath.endsWith('.json')) continue;

        try {
            const relPath = path.relative(MASKS_DIR, filePath);
            const content = fs.readFileSync(filePath, 'utf-8');
            const json = JSON.parse(content);
            const rawData = Array.isArray(json[0]) ? json[0].join('') : json[0];

            if (!rawData) continue;

            const width = 32;
            const height = 32;
            const buffer = Buffer.alloc(width * height * 4);
            const baseColorIdx = getColorForCategory(filePath);

            for (let i = 0; i < rawData.length / 2; i++) {
                const hexPair = rawData.substring(i * 2, i * 2 + 2);
                if (hexPair === '00') continue;

                const val = Number.parseInt(hexPair, 16);
                const x = i % width;
                const y = Math.floor(i / width);

                let colorIdx = baseColorIdx;
                if (val === 2) colorIdx = baseColorIdx; 
                else if (val === 4) colorIdx = baseColorIdx + 4; 
                else colorIdx = baseColorIdx + 2; 

                const hexColor = EasternPalette[colorIdx] || '#ff00ff';

                const r = Number.parseInt(hexColor.slice(1, 3), 16);
                const g = Number.parseInt(hexColor.slice(3, 5), 16);
                const b = Number.parseInt(hexColor.slice(5, 7), 16);

                const idx = (y * width + x) * 4;
                buffer[idx] = r;
                buffer[idx + 1] = g;
                buffer[idx + 2] = b;
                buffer[idx + 3] = 255;
            }

            const outPath = path.join(OUT_DIR, relPath.replace('.json', '.png'));
            const outFolder = path.dirname(outPath);
            if (!fs.existsSync(outFolder)) fs.mkdirSync(outFolder, { recursive: true });

            writePng(width, height, buffer, outPath);
            count++;
            if (count % 100 === 0) process.stdout.write('.');
        } catch (e) {
            console.error(`Error rendering ${filePath}:`, e);
        }
    }
    console.log(`\n✅ Rendered ${count} assets to ${OUT_DIR}`);
}

render();
