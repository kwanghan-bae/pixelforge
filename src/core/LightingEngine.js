/**
 * 조명 효과를 계산하고 적용하는 엔진 클래스
 * 비네팅(Vignette)과 노이즈를 통해 색상에 깊이감을 더합니다.
 */
export class LightingEngine {
    /**
     * 특정 좌표의 색상에 조명 효과를 적용합니다.
     * @param {string} hexColor - 원본 16진수 색상 코드
     * @param {number} x - 현재 픽셀의 X 좌표
     * @param {number} y - 현재 픽셀의 Y 좌표
     * @param {number} width - 전체 캔버스 너비
     * @param {number} height - 전체 캔버스 높이
     * @param {Object} [rng=null] - 난수 생성기 인스턴스
     * @returns {string} 조명이 적용된 6자리 16진수 색상 코드
     */
    static apply(hexColor, x, y, width, height, rng = null) {
        const cleaned = String(hexColor || '').replace('#', '').padStart(6, '0').slice(0, 6);
        const r = parseInt(cleaned.substring(0, 2), 16);
        const g = parseInt(cleaned.substring(2, 4), 16);
        const b = parseInt(cleaned.substring(4, 6), 16);

        const cx = width / 2;
        const cy = height / 2;
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = Math.sqrt(cx * cx + cy * cy);
        const vignette = 1 - (dist / maxDist) * 0.4;

        const randVal = rng ? rng.random() : Math.random();
        const noise = (randVal - 0.5) * 18;

        const rr = Math.max(0, Math.min(255, Math.floor(r * vignette + noise)));
        const gg = Math.max(0, Math.min(255, Math.floor(g * vignette + noise)));
        const bb = Math.max(0, Math.min(255, Math.floor(b * vignette + noise)));

        return ((1 << 24) + (rr << 16) + (gg << 8) + bb).toString(16).slice(1);
    }
}
