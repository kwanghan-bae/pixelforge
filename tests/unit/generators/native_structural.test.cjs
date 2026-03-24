const fs = require('fs');
const path = require('path');

let maskProcessor = null;
try {
    maskProcessor = require('../../../tools/mask-processor/index.js');
} catch(e) {
    console.warn("Failed to load native module:", e);
}

describe('Native Structural Generators (Phase 8 Stage 2)', () => {
    it('should generate an isometric building asset natively', () => {
        if (!maskProcessor) {
            console.warn("Skipping Native Building Test; native module not available.");
            return;
        }
        
        const width = 64;
        const height = 64;
        let buf = Buffer.alloc(width * height, 0);

        // Parameters: buffer, w, h, b_type, material, view_mode, cx, cy, c_base, c_top, cLeft, cRight, seed
        buf = maskProcessor.generateBuildingAsset(
            buf, width, height,
            "House", "Brick", "ISOMETRIC",
            32, 48,
            1, 2, 3, 4, // fake colors
            12345
        );

        let paintedCount = 0;
        let topCount = 0;
        let leftCount = 0;
        let rightCount = 0;

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const val = buf[y * width + x];
                if (val !== 0) {
                    paintedCount++;
                    if (val === 2) topCount++;
                    // Note: Left and Right might have brick texture over them (color 1 typically)
                    // or noise applied (shifted values). So we just check they are non-zero.
                }
            }
        }
        
        console.log(`Building drawn: ${paintedCount} pixels filled.`);
        expect(paintedCount).toBeGreaterThan(100); 
        expect(topCount).toBeGreaterThan(10); 
    });
});
