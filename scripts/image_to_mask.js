import fs from 'fs';
import path from 'path';
import { PNG } from 'pngjs';
import { PaletteManager } from '../src/core/PaletteManager.js';
import { EasternPalette } from '../src/core/EasternPalette.js';

// Setup PaletteManager for Node environment
const pm = new PaletteManager();
pm.registerPreset('EASTERN_PREMIUM', EasternPalette);
pm.setPalette('EASTERN_PREMIUM');

/**
 * PNG 이미지 파일을 마스크 JSON 파일로 변환합니다. (동기 방식)
 * @param {string} inputPath - 입력 PNG 파일 경로
 * @param {string} outputPath - 출력 JSON 파일 경로
 * @param {Object} [meta={}] - 추가 메타데이터
 * @returns {Object} 변환된 마스크 객체
 */
export function convertImageToMask(inputPath, outputPath, meta = {}) {
    const data = fs.readFileSync(inputPath);
    const png = PNG.sync.read(data);
    
    const width = png.width;
    const height = png.height;
    const layers = {};

    // 1. 픽셀 스캔 및 양자화
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = png.data[idx];
            const g = png.data[idx + 1];
            const b = png.data[idx + 2];
            const a = png.data[idx + 3];

            if (a < 128) continue;

            const colorIndex = pm.findNearestIndex(r, g, b);

            if (!layers[colorIndex]) {
                layers[colorIndex] = [];
            }
            layers[colorIndex].push([x, y]);
        }
    }

    // 2. 마스크 JSON 구조로 변환
    const maskLayers = Object.keys(layers).map(colorIdx => {
        return {
            name: `layer_${colorIdx}`,
            colorIndex: Number.parseInt(colorIdx, 10),
            pixels: layers[colorIdx]
        };
    });

    maskLayers.sort((a, b) => a.colorIndex - b.colorIndex);

    const result = {
        meta: {
            ...meta,
            generated: true,
            date: new Date().toISOString(),
            resolution: `${width}x${height}`
        },
        layers: maskLayers
    };

    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));
    console.log(`✅ 변환 완료: ${path.basename(inputPath)} -> ${outputPath}`);
    
    return result;
}

// CLI Entry point support
if (import.meta.url.endsWith(process.argv[1])) {
    const [, , input, output, category, type, name] = process.argv;
    if (!input || !output) {
        process.exit(1);
    }
    try {
        convertImageToMask(input, output, { category, type, name });
    } catch (err) {
        console.error(err);
    }
}
