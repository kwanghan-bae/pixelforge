/**
 * PineStrategy: 소나무(또는 침엽수) 에셋 생성을 위한 전략 클래스입니다.
 * 재귀적 가지치기 알고리즘을 사용합니다.
 */
export class PineStrategy {
    /**
     * PineStrategy 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        /** @type {PaletteManager} 팔레트 관리자 인스턴스 */
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (깊이, 길이, 퍼짐 정도, 감소율, 잎 크기 등) */
        this.params = {
            depth: { label: "params.depth", value: 5, min: 3, max: 7 },
            len: { label: "params.len", value: 12, min: 8, max: 20 },
            spread: { label: "params.spread", value: 25, min: 10, max: 60 },
            decay: { label: "params.decay", value: 75, min: 50, max: 90 },
            foliage: { label: "params.foliage", value: 4, min: 2, max: 8 }
        };
    }

    /**
     * 소나무 에셋을 생성합니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    generate(renderer, width, height, rng, p) {
        const palette = this.paletteManager ? this.paletteManager.getPalette() : null;
        this.growBranch(renderer, width / 2, height, -90, p.depth, p.len, rng, p, palette);
    }

    /**
     * 재귀적으로 나무 가지를 성장시킵니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} x - 현재 x 위치
     * @param {number} y - 현재 y 위치
     * @param {number} angle - 각도 (도 단위)
     * @param {number} depth - 현재 재귀 깊이
     * @param {number} length - 현재 가지 길이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     * @param {Array<string>} palette - 색상 팔레트
     */
    growBranch(renderer, x, y, angle, depth, length, rng, p, palette) {
        if (depth === 0) {
            this.drawLeafCluster(renderer, x, y, p.foliage, rng, palette);
            return;
        }

        const rad = angle * (Math.PI / 180);
        const x2 = x + Math.cos(rad) * length;
        const y2 = y + Math.sin(rad) * length;

        // xterm-256 인덱스 사용: 94 (갈색), 130 (진한 갈색)
        const colorIdx = (depth > 2) ? 94 : 130;
        const color = (palette && palette[colorIdx]) ? palette[colorIdx] : "#3b2e2a";

        this.drawLine(renderer, x, y, x2, y2, color);

        const count = rng.range(2, 3);
        for (let i = 0; i < count; i++) {
            const spread = p.spread + rng.range(-10, 10);
            const newAngle = angle + (i === 0 ? -spread : spread);
            const sag = (depth < p.depth - 1) ? rng.range(5, 15) : 0;
            this.growBranch(renderer, x2, y2, newAngle + sag, depth - 1, length * (p.decay / 100), rng, p, palette);
        }
    }

    /**
     * 나뭇잎 클러스터를 그립니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} x - x 위치
     * @param {number} y - y 위치
     * @param {number} size - 크기
     * @param {RNG} rng - 난수 생성기
     * @param {Array<string>} palette - 색상 팔레트
     */
    drawLeafCluster(renderer, x, y, size, rng, palette) {
        const cx = Math.floor(x);
        const cy = Math.floor(y);
        const r = size;

        for (let dy = -r; dy <= r; dy++) {
            for (let dx = -r; dx <= r; dx++) {
                if (dx * dx + dy * dy <= r * r) {
                    if (rng.random() > 0.3) {
                        // Green (34), Dark Green (22)
                        const colorIdx = (dx < 0 && dy < 0) ? 34 : 22;
                        const color = (palette && palette[colorIdx]) ? palette[colorIdx] : "#2c4f2f";
                        renderer.drawPixel(cx + dx, cy + dy, color);
                    }
                }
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
