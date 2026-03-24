/**
 * RockStrategy: 바위 에셋 생성을 위한 전략 클래스입니다.
 * 셀룰러 오토마타를 사용하여 불규칙한 형태의 바위를 생성합니다.
 */
export class RockStrategy {
    /**
     * RockStrategy 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        /** @type {PaletteManager} 팔레트 관리자 인스턴스 */
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (크기, 부드러움 정도) */
        this.params = {
            size: { label: "params.scale", value: 16, min: 10, max: 24 },
            smooth: { label: "params.smooth", value: 4, min: 1, max: 8 }
        };
    }

    /**
     * 바위 에셋을 생성합니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    generate(renderer, width, height, rng, p) {
        const palette = this.paletteManager ? this.paletteManager.getPalette() : null;
        let grid = new Int16Array(32 * 32);
        const cx = 16, cy = 16;

        // Rock Body의 논리적 마커로 인덱스 10(Gray)을 사용
        const ROCK_IDX = 10;

        for (let y = 0; y < 32; y++) {
            for (let x = 0; x < 32; x++) {
                const dist = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy));
                if (dist < p.size / 2) {
                    grid[y * 32 + x] = (rng.random() > 0.40) ? ROCK_IDX : 0;
                }
            }
        }

        for (let i = 0; i < p.smooth; i++) grid = this.runCA(grid, 32, 32, ROCK_IDX);

        const offsetX = (width - 32) / 2;
        const offsetY = (height - 32) / 2;

        // 논리적 ROCK_IDX에서 팔레트 색상으로 시각적 매핑
        const baseColorIdx = 10;    // GraniteGray
        const shadowColorIdx = 9;   // InkBlack
        const highlightColorIdx = 11; // MistyWhite

        for (let y = 0; y < 32; y++) {
            for (let x = 0; x < 32; x++) {
                if (grid[y * 32 + x] === ROCK_IDX) {
                    let colorIdx = baseColorIdx;
                    const lightVal = (x + y) / 64;
                    if (lightVal < 0.35) colorIdx = highlightColorIdx;
                    else if (lightVal > 0.60 && rng.random() < (lightVal - 0.5) * 2) colorIdx = shadowColorIdx;
                    if (this.isEdge(grid, x, y, 32, 32, ROCK_IDX)) colorIdx = shadowColorIdx;

                    const color = (palette && palette[colorIdx]) ? palette[colorIdx] : "#888";
                    renderer.drawPixel(offsetX + x, offsetY + y, color);
                }
            }
        }
    }

    /**
     * 셀룰러 오토마타 알고리즘을 한 번 실행합니다.
     * @param {Int16Array} grid - 현재 그리드 데이터
     * @param {number} w - 그리드 너비
     * @param {number} h - 그리드 높이
     * @param {number} aliveIdx - 살아있는 셀의 인덱스
     * @returns {Int16Array} 업데이트된 그리드 데이터
     */
    runCA(grid, w, h, aliveIdx) {
        const newGrid = new Int16Array(w * h);
        for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
                let neighbors = 0;
                for (let dy = -1; dy <= 1; dy++) {
                    for (let dx = -1; dx <= 1; dx++) {
                        if (dx === 0 && dy === 0) continue;
                        if (grid[(y + dy) * w + (x + dx)] === aliveIdx) neighbors++;
                    }
                }
                newGrid[y * w + x] = (grid[y * w + x] === aliveIdx) ? (neighbors >= 4 ? aliveIdx : 0) : (neighbors >= 5 ? aliveIdx : 0);
            }
        }
        return newGrid;
    }

    /**
     * 해당 좌표가 바위의 가장자리인지 확인합니다.
     * @param {Int16Array} grid - 그리드 데이터
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {number} w - 그리드 너비
     * @param {number} h - 그리드 높이
     * @param {number} aliveIdx - 살아있는 셀의 인덱스
     * @returns {boolean} 가장자리 여부
     */
    isEdge(grid, x, y, w, h, aliveIdx) {
        if (x <= 0 || y <= 0 || x >= w - 1 || y >= h - 1) return true;
        return grid[(y - 1) * w + x] === 0 || grid[(y + 1) * w + x] === 0 || grid[y * w + (x - 1)] === 0 || grid[y * w + (x + 1)] === 0;
    }
}
