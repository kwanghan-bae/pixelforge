const fs = require('fs');
const path = require('path');
const { extractPixels } = require('./index.js');

async function loadEasternPalette() {
    // Dynamic import to load the ES module
    const modulePath = path.resolve(__dirname, '../../src/core/EasternPalette.js');
    console.log(`Loading palette from ${modulePath}`);
    const { EasternPalette } = await import(`file://${modulePath}`);
    return EasternPalette;
}

function processImage(imagePath, palette) {
    console.log(`Processing image: ${imagePath}`);
    const buffer = fs.readFileSync(imagePath);
    
    // Process via Rust module
    console.time("  Napi-rs processing time");
    const layers = extractPixels(buffer, palette);
    console.timeEnd("  Napi-rs processing time");
    
    console.log(`  Extracted ${layers.length} color layers.`);

    const basename = path.basename(imagePath, path.extname(imagePath));
    const outputFilename = `terrain_user_import_${basename}.json`;
    const outputPath = path.resolve(__dirname, '../../src/data/masks/terrain', outputFilename);

    const maskData = {
        meta: {
            region: "유저 업로드",
            style: "standard",
            name: `Imported: ${basename}`,
            nameEng: basename,
            keywords: ["유저 타일셋", "자동 변환"],
            period: "현대",
            description: "Napi-rs를 통해 이미지 픽셀에서 자동 추출된 사용자 에셋 프리셋입니다."
        },
        layers: layers.map(layer => ({
            name: layer.name,
            colorIndex: layer.colorIndex,
            pixels: layer.pixels
        }))
    };

    fs.writeFileSync(outputPath, JSON.stringify(maskData, null, 2));
    console.log(`Saved JSON mask to ${outputPath}`);
}

async function main() {
    try {
        const palette = await loadEasternPalette();
        
        // Let's test with the provided user media files in the brain folder
        const inputDir = '/Users/joel/.gemini/antigravity/brain/397c964e-f85d-4521-9db8-1fa380655ad6';
        const files = fs.readdirSync(inputDir)
            .filter(f => f.startsWith('media__') && (f.endsWith('.png') || f.endsWith('.jpg')));

        if (files.length === 0) {
            console.log("No media files found.");
            return;
        }

        for (const file of files) {
            processImage(path.join(inputDir, file), palette);
        }
        
    } catch (e) {
        console.error("Failed to generate masks:", e);
    }
}

main();
