/**
 * BambooStrategy: 대나무 에셋 생성을 위한 전략 클래스입니다.
 */
export class BambooStrategy {
    /**
     * BambooStrategy 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        /** @type {PaletteManager} 팔레트 관리자 인스턴스 */
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (개수, 마디 수, 두께 등) */
        this.params = {
            count: { label: "params.count", value: 3, min: 1, max: 5 },
            segments: { label: "params.segments", value: 6, min: 3, max: 8 },
            thickness: { label: "params.thickness", value: 2, min: 1, max: 4 }
        };
    }

    /**
     * 대나무 에셋을 생성합니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    generate(renderer, width, height, rng, p) {
        const palette = this.paletteManager ? this.paletteManager.getPalette() : null;
        for (let i = 0; i < p.count; i++) {
            const startX = (width / (p.count + 1)) * (i + 1) + rng.range(-5, 5);
            this.drawStalk(renderer, startX, height, p.segments, p.thickness, rng, palette);
        }
    }

    /**
     * 대나무 줄기를 그립니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} x - 시작 x 위치
     * @param {number} startY - 시작 y 위치
     * @param {number} segments - 마디 개수
     * @param {number} thickness - 두께
     * @param {RNG} rng - 난수 생성기
     * @param {Array<string>} palette - 색상 팔레트
     */
    drawStalk(renderer, x, startY, segments, thickness, rng, palette) {
        let currentY = startY;
        const segmentH = (startY - 10) / segments;
        // Green (34), Dark Green (22)
        const color = palette ? palette[34] : "#567d46";
        const shadow = palette ? palette[22] : "#2c4f2f";

        for (let s = 0; s < segments; s++) {
            const nextY = currentY - segmentH + rng.range(-2, 2);
            for (let t = 0; t < thickness; t++) {
                this.drawLine(renderer, x + t, currentY, x + t, nextY, color);
            }
            this.drawLine(renderer, x + thickness, currentY, x + thickness, nextY, shadow);
            this.drawNode(renderer, x, currentY, thickness, shadow);
            if (s > 0) this.drawLeaves(renderer, x, currentY, rng, shadow);
            currentY = nextY;
        }
    }

    /**
     * 대나무 마디를 그립니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} x - x 위치
     * @param {number} y - y 위치
     * @param {number} thickness - 두께
     * @param {string} color - 색상 코드
     */
    drawNode(renderer, x, y, thickness, color) {
        for (let i = -1; i <= thickness + 1; i++) {
            renderer.drawPixel(x + i, y, color);
        }
    }

    /**
     * 대나무 잎을 그립니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} x - x 위치
     * @param {number} y - y 위치
     * @param {RNG} rng - 난수 생성기
     * @param {string} color - 색상 코드
     */
    drawLeaves(renderer, x, y, rng, color) {
        const count = rng.range(2, 4);
        for (let k = 0; k < count; k++) {
            const dir = rng.random() > 0.5 ? 1 : -1;
            const len = rng.range(4, 8);
            let lx = x;
            let ly = y;
            for (let l = 0; l < len; l++) {
                renderer.drawPixel(Math.round(lx), Math.round(ly), color);
                lx += dir * 1.5;
                ly -= 1;
            }
        }
    }

    /**
     * 선을 그립니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} x0 - 시작 x
     * @param {number} y0 - 시작 y
     * @param {number} x1 - 끝 x
     * @param {number} y1 - 끝 y
     * @param {string} color - 색상 코드
     */
    drawLine(renderer, x0, y0, x1, y1, color) {
        let x = x0;
        let y = y0;
        const dx = x1 - x0;
        const dy = y1 - y0;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const steps = Math.ceil(dist);
        const xInc = dx / steps;
        const yInc = dy / steps;
        for (let i = 0; i <= steps; i++) {
            renderer.drawPixel(Math.round(x), Math.round(y), color);
            x += xInc;
            y += yInc;
        }
    }
}
