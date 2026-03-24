const fs = require('fs');
const path = require('path');

let maskProcessor = null;
try {
    maskProcessor = require('../../../tools/mask-processor/index.js');
} catch(e) {
    console.warn("Failed to load native module:", e);
}

describe('Rust Native Drawing Engine', () => {
    it('should draw a filled polygon successfully', () => {
        if (!maskProcessor) {
            console.warn("Skipping Native UI Drawing Test; native module not available.");
            return;
        }
        
        const width = 32;
        const height = 32;
        let buf = Buffer.alloc(width * height, 0);

        // draw a simple triangle: (10, 10), (20, 10), (15, 20)
        const points = [
            [10, 10],
            [20, 10],
            [15, 20]
        ];

        buf = maskProcessor.drawPolygon(buf, width, height, points, 255);

        // Verify bounding box and interior
        // Tip: (15, 15) should be filled
        expect(buf[15 * width + 15]).toBe(255);
        // (0, 0) should be empty
        expect(buf[0 * width + 0]).toBe(0);

        let paintedCount = 0;
        for (let i = 0; i < buf.length; i++) {
            if (buf[i] === 255) {
                paintedCount++;
            }
        }
        
        console.log(`Polygon drawn: ${paintedCount} pixels filled.`);
        expect(paintedCount).toBeGreaterThan(30); // Rough estimate for a 10x10 triangle
    });
});
