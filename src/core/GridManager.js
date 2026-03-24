/**
 * 에디터 내 격자(Grid) 표시를 관리하는 클래스
 * 뷰 모드에 따라 적절한 보조선을 캔버스에 그립니다.
 */
export class GridManager {
    /**
     * 뷰 모드에 맞춰 적절한 격자를 그립니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} width - 캔버스 너비
     * @param {number} height - 캔버스 높이
     * @param {string} viewMode - 뷰 모드 ('ISOMETRIC', 'QUARTER', 'TOP', 'SIDE')
     */
    static drawGrid(ctx, width, height, viewMode) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        // 필요 시 이전 격자 삭제?
        // 보통 clearRect 이후, 에셋 렌더링 전에 호출됨.

        switch (viewMode) {
            case 'ISOMETRIC':
                this.drawIsometricGrid(ctx, width, height);
                break;
            case 'QUARTER':
                this.drawQuarterGrid(ctx, width, height);
                break;
            case 'TOP':
                this.drawTopDownGrid(ctx, width, height);
                break;
            case 'SIDE':
            default:
                this.drawSideGrid(ctx, width, height);
                break;
        }
    }

    /**
     * 아이소메트릭(2:1 다이아몬드) 격자를 그립니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} width - 캔버스 너비
     * @param {number} height - 캔버스 높이
     */
    static drawIsometricGrid(ctx, width, height) {
        // 2:1 다이아몬드
        // 32x32 기준 중심 (16, 16)
        const cx = width / 2;
        const cy = height / 2;
        const tileW = 32; // 전체 너비
        const tileH = 16; // 전체 높이 (2:1 비율)

        // 다이아몬드 그리기
        ctx.beginPath();
        // 상단
        ctx.moveTo(cx, cy - tileH / 2);
        // 우측
        ctx.lineTo(cx + tileW / 2, cy);
        // 하단
        ctx.lineTo(cx, cy + tileH / 2);
        // 좌측
        ctx.lineTo(cx - tileW / 2, cy);
        ctx.closePath();
        ctx.stroke();

        // 중심축 표시를 위한 가이드 라인 (선택 사항)
        ctx.beginPath();
        ctx.moveTo(cx, cy - tileH / 2);
        ctx.lineTo(cx, cy + tileH / 2); // 수직축? 아니요, Iso 축은 대각선입니다.
        // 현재는 타일 테두리만으로 충분합니다.
        ctx.stroke();
    }

    /**
     * 쿼터뷰(발밑 타운형) 격자를 그립니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} width - 캔버스 너비
     * @param {number} height - 캔버스 높이
     */
    static drawQuarterGrid(ctx, width, height) {
        // "서 있는 위치"를 나타내기 위한 하단 타원
        const cx = width / 2;
        const cy = height - 4;
        const rx = 12;
        const ry = 4;

        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
        ctx.stroke();
    }

    /**
     * 탑다운(정사각형) 격자를 그립니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} width - 캔버스 너비
     * @param {number} height - 캔버스 높이
     */
    static drawTopDownGrid(ctx, width, height) {
        // 상단 기준 사각형 격자
        ctx.beginPath();
        ctx.rect(0, 0, width, height);
        ctx.stroke();

        // 십자선
        ctx.beginPath();
        ctx.moveTo(0, height / 2); ctx.lineTo(width, height / 2);
        ctx.moveTo(width / 2, 0); ctx.lineTo(width / 2, height);
        ctx.stroke();
    }

    /**
     * 사이드뷰(지면선) 격자를 그립니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} width - 캔버스 너비
     * @param {number} height - 캔버스 높이
     */
    static drawSideGrid(ctx, width, height) {
        // 지면선 (Ground Line)
        const floorY = height - 2;
        ctx.beginPath();
        ctx.moveTo(0, floorY);
        ctx.lineTo(width, floorY);
        ctx.stroke();
    }
}
