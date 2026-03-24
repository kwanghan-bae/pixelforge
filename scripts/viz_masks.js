import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/**
 * 시각적 감사를 수행할 마스크 카테고리 목록입니다.
 * @type {string[]}
 */
const categories = [
    'weapons/polearm_guandao',
    'weapons/sword_katana',
    'weapons/sword_jian',
    'armor/kabuto'
];

/**
 * 마스크 데이터가 저장된 루트 디렉토리 경로입니다.
 * @type {string}
 */
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'masks');

/**
 * 각 카테고리에 대해 마스크 파일을 읽어 콘솔에 시각적으로 출력합니다.
 */
categories.forEach(cat => {
    console.log(`\n=== VISUAL AUDIT: ${cat} (First 5) ===`);
    const dir = path.join(ROOT, cat);
    if (!fs.existsSync(dir)) return;

    const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).slice(0, 5);

    files.forEach(f => {
        console.log(`\n📄 ${f}:`);
        const json = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        const frame = json[0]; // array of strings (rows)

        // Downsample for console: print every 2nd line, every 2nd char
        for (let y = 0; y < 32; y += 2) {
            let line = "";
            if (!frame[y]) { console.log("................................"); continue; }
            for (let x = 0; x < 32; x++) {
                // frame[y] is a hex string "00000102..."
                // Pixel x is at string index x*2, x*2+2
                const val = frame[y].substring(x * 2, x * 2 + 2);

                let char = "..";
                if (val === "01") char = "::"; // Dark
                if (val === "02") char = "##"; // Mid
                if (val === "03") char = "@@"; // Light
                if (val === "04") char = "%%"; // Highlight
                line += char;
            }
            console.log(line);
        }
    });
});
