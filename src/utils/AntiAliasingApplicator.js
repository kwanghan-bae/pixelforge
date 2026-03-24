import { AntiAliasing } from './AntiAliasing.js';
import { EdgeDetector } from './EdgeDetector.js';

/**
 * AntiAliasingApplicator: 레이어에 안티앨리어싱을 적용하는 유틸리티 클래스입니다.
 */
export class AntiAliasingApplicator {
    /**
     * 레이어에 안티앨리어싱(AA)을 적용합니다.
     * @param {Layer} layer - 입력 레이어
     * @param {Array<string>} palette - 색상 팔레트
     * @returns {Layer} AA가 적용된 새 레이어
     */
    static apply(layer, palette) {
        if (!palette || palette.length === 0) {
            throw new Error('Palette is required');
        }

        const edges = EdgeDetector.detectEdges(layer);
        const outputLayer = layer.clone ? layer.clone() : this.cloneLayer(layer);

        for (const edge of edges) {
            const { x, y, angle } = edge;

            const neighbors = this.getNeighborsAlongEdge(layer, x, y, angle);

            if (neighbors.fg && neighbors.bg) {
                const fgColor = palette[parseInt(neighbors.fg, 16)] || palette[0];
                const bgColor = palette[parseInt(neighbors.bg, 16)] || palette[0];

                const blendedColor = AntiAliasing.blendColors(fgColor, bgColor, 0.5);

                const closestIdx = this.findClosestColorInPalette(blendedColor, palette);
                const aaPositions = this.calculateAAPositions(x, y, angle);

                aaPositions.forEach(pos => {
                    if (this.isEdgePixel(layer, pos.x, pos.y)) {
                        outputLayer.setPixel(pos.x, pos.y, closestIdx.toString(16).padStart(2, '0'));
                    }
                });
            }

        }

        return outputLayer;
    }

    /**
     * 레이어를 복제합니다.
     * @param {Layer} layer - 복제할 레이어
     * @returns {Layer} 복제된 새 레이어
     */
    static cloneLayer(layer) {
        const newLayer = new layer.constructor(layer.width, layer.height);
        newLayer.buffer = [...layer.buffer];
        return newLayer;
    }

    /**
     * 가장자리를 따라 인접한 픽셀(전경/배경)을 가져옵니다.
     * @param {Layer} layer - 대상 레이어
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {number} angle - 가장자리 각도
     * @returns {Object} { fg, bg } 픽셀 값
     */
    static getNeighborsAlongEdge(layer, x, y, angle) {
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        const fg = layer.getPixel(Math.round(x + dx), Math.round(y + dy));
        const bg = layer.getPixel(Math.round(x - dx), Math.round(y - dy));

        return { fg, bg };
    }

    /**
     * 팔레트에서 대상 색상과 가장 유사한 색상의 인덱스를 찾습니다.
     * @param {string} targetColor - 대상 색상 (Hex)
     * @param {Array<string>} palette - 팔레트 배열
     * @returns {number} 가장 유사한 색상의 인덱스
     */
    static findClosestColorInPalette(targetColor, palette) {
        const target = AntiAliasing.hexToRgb(targetColor);
        let minDistance = Infinity;
        let closestIdx = 0;

        palette.forEach((color, idx) => {
            const c = AntiAliasing.hexToRgb(color);
            const distance = Math.sqrt(
                Math.pow(target.r - c.r, 2) +
                Math.pow(target.g - c.g, 2) +
                Math.pow(target.b - c.b, 2)
            );

            if (distance < minDistance) {
                minDistance = distance;
                closestIdx = idx;
            }
        });

        return closestIdx;
    }

    /**
     * AA를 적용할 픽셀 위치를 계산합니다.
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {number} angle - 각도
     * @returns {Array<Object>} 위치 정보 배열
     */
    static calculateAAPositions(x, y, angle) {
        const perpAngle = angle + Math.PI / 2;
        const offset = 0.5;

        return [
            {
                x: Math.round(x + Math.cos(perpAngle) * offset),
                y: Math.round(y + Math.sin(perpAngle) * offset)
            },
            {
                x: Math.round(x - Math.cos(perpAngle) * offset),
                y: Math.round(y - Math.sin(perpAngle) * offset)
            }
        ];
    }

    /**
     * 해당 픽셀이 가장자리 픽셀인지 확인합니다.
     * @param {Layer} layer - 대상 레이어
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @returns {boolean} 가장자리 여부
     */
    static isEdgePixel(layer, x, y) {
        if (x < 0 || x >= layer.width || y < 0 || y >= layer.height) {
            return false;
        }

        const neighbors = [
            layer.getPixel(x - 1, y),
            layer.getPixel(x + 1, y),
            layer.getPixel(x, y - 1),
            layer.getPixel(x, y + 1)
        ];

        const current = layer.getPixel(x, y);
        return neighbors.some(n => n !== current);
    }
}
