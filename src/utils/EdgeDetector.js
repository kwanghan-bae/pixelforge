/**
 * EdgeDetector: Sobel 필터 기반 엣지 검출
 */
export class EdgeDetector {
    /**
     * Sobel 필터로 엣지 검출
     */
    static detectEdges(layer) {
        if (typeof window === 'undefined') {
            try {
                const nativeCore = require('../../tools/mask-processor/index.js');
                if (nativeCore && nativeCore.detectEdgesNative) {
                    const buffer = layer.buffer instanceof Uint8Array ? layer.buffer : Buffer.from(layer.buffer);
                    return nativeCore.detectEdgesNative(buffer, layer.width, layer.height);
                }
            } catch (e) {}
        }

        const edges = [];
        const sobelX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]];
        const sobelY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]];

        for (let y = 1; y < layer.height - 1; y++) {
            for (let x = 1; x < layer.width - 1; x++) {
                let gx = 0, gy = 0;
                for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                        const hex = layer.getPixel(x + kx, y + ky);
                        const intensity = this.getIntensity(hex);
                        gx += intensity * sobelX[ky + 1][kx + 1];
                        gy += intensity * sobelY[ky + 1][kx + 1];
                    }
                }
                const strength = Math.sqrt(gx * gx + gy * gy);
                if (strength > 10) {
                    edges.push({ x, y, strength, angle: Math.atan2(gy, gx) });
                }
            }
        }
        return edges;
    }

    static getIntensity(hexColor) {
        return parseInt(hexColor, 16);
    }
}
