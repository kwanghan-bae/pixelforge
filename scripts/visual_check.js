import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { PaletteManager } from '../src/core/PaletteManager.js';
import { EasternPalette as EasternPremiumPalette } from '../src/core/EasternPalette.js';
import { BuildingGenerator } from '../src/generators/BuildingGenerator.js';
import { maskManager } from '../src/core/MaskManager.js';
import { writePng } from '../src/utils/PngEncoder.js';

/**
 * 현재 모듈의 디렉토리 경로입니다.
 * @type {string}
 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Node.js 환경에서 이미지를 렌더링하기 위한 클래스입니다.
 */
class NodeRenderer {
    /**
     * NodeRenderer 인스턴스를 생성합니다.
     * @param {number} width - 렌더러의 너비입니다.
     * @param {number} height - 렌더러의 높이입니다.
     */
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.buffer = Buffer.alloc(width * height * 4);
    }

    /**
     * 렌더러 버퍼를 초기화합니다.
     */
    clear() {
        this.buffer.fill(0);
    }

    /**
     * 지정된 좌표에 픽셀을 그립니다.
     * @param {number} x - x 좌표입니다.
     * @param {number} y - y 좌표입니다.
     * @param {string} hexColor - 픽셀의 16진수 색상 코드입니다.
     */
    drawPixel(x, y, hexColor) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;

        let hex = hexColor.startsWith('#') ? hexColor.slice(1) : hexColor;
        if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];

        const r = Number.parseInt(hex.substring(0, 2), 16);
        const g = Number.parseInt(hex.substring(2, 4), 16);
        const b = Number.parseInt(hex.substring(4, 6), 16);
        const a = 255;

        const idx = (y * this.width + x) * 4;
        this.buffer[idx] = r;
        this.buffer[idx + 1] = g;
        this.buffer[idx + 2] = b;
        this.buffer[idx + 3] = a;
    }

    /**
     * 현재 버퍼의 내용을 PNG 파일로 저장합니다.
     * @param {string} filepath - 저장할 파일 경로입니다.
     */
    save(filepath) {
        writePng(this.width, this.height, this.buffer, filepath);
    }
}

/**
 * 디렉토리가 존재하지 않으면 생성합니다.
 * @param {string} dirPath - 확인할 디렉토리 경로입니다.
 */
function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
}

/**
 * 버퍼에서 지정된 좌표의 RGBA 값을 가져옵니다.
 * @param {Buffer} buffer - 이미지 데이터 버퍼입니다.
 * @param {number} width - 이미지의 너비입니다.
 * @param {number} x - x 좌표입니다.
 * @param {number} y - y 좌표입니다.
 * @returns {number[]} RGBA 값의 배열입니다.
 */
function rgbaAt(buffer, width, x, y) {
    const idx = (y * width + x) * 4;
    return [buffer[idx], buffer[idx + 1], buffer[idx + 2], buffer[idx + 3]];
}

/**
 * 두 색상이 동일한지 비교합니다.
 * @param {number[]} a - 첫 번째 색상의 RGBA 배열입니다.
 * @param {number[]} b - 두 번째 색상의 RGBA 배열입니다.
 * @returns {boolean} 동일 여부입니다.
 */
function colorsEqual(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
}

/**
 * 이미지 내에서 지정된 크기의 단색 블록 개수를 셉니다.
 * @param {Buffer} buffer - 이미지 데이터 버퍼입니다.
 * @param {number} width - 이미지의 너비입니다.
 * @param {number} height - 이미지의 높이입니다.
 * @param {number} blockSize - 확인할 블록의 크기입니다.
 * @returns {number} 발견된 단색 블록의 개수입니다.
 */
function countSolidBlocks(buffer, width, height, blockSize) {
    let blocks = 0;
    for (let y = 0; y <= height - blockSize; y++) {
        for (let x = 0; x <= width - blockSize; x++) {
            const first = rgbaAt(buffer, width, x, y);
            if (first[3] === 0) continue;

            let allSame = true;
            for (let by = 0; by < blockSize && allSame; by++) {
                for (let bx = 0; bx < blockSize; bx++) {
                    const cur = rgbaAt(buffer, width, x + bx, y + by);
                    if (!colorsEqual(first, cur)) {
                        allSame = false;
                        break;
                    }
                }
            }

            if (allSame) blocks++;
        }
    }
    return blocks;
}

/**
 * 메인 실행 함수입니다. 건물을 생성하고 시각적 품질 검사를 수행합니다.
 * @async
 */
async function main() {
    const outDir = path.join(__dirname, '..', 'output', 'debug');
    ensureDir(outDir);

    const beforePath = path.join(outDir, 'before.png');
    const afterPath = path.join(outDir, 'after.png');

    const pm = new PaletteManager();
    pm.registerPreset('EASTERN', EasternPremiumPalette);
    pm.setPalette('EASTERN');

    await maskManager.loadAll();

    const gen = new BuildingGenerator(pm);
    const renderer = new NodeRenderer(64, 64);

    const params = { seed: 0, style: 'palace', bays: 5 };
    const rng = { random: () => Math.random() };

    await gen.generate(renderer, 64, 64, rng, params, null);
    renderer.save(beforePath);
    fs.copyFileSync(beforePath, afterPath);

    const solid4x4 = countSolidBlocks(renderer.buffer, renderer.width, renderer.height, 4);

    console.log(`[visual_check] saved: ${beforePath}`);
    console.log(`[visual_check] saved: ${afterPath}`);
    console.log(`[visual_check] solid 4x4 blocks: ${solid4x4}`);

    if (solid4x4 > 0) {
        console.error('[visual_check] FAIL: found 4x4+ solid color blocks');
        process.exit(1);
    }

    console.log('[visual_check] PASS');
}

main().catch((e) => {
    console.error('[visual_check] ERROR', e);
    process.exit(2);
});
