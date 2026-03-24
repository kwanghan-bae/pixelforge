/**
 * ImageToMask: 이미지를 마스크 JSON 구조로 변환하는 클래스입니다.
 */
export class ImageToMask {
    /**
     * ImageToMask 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        /** @type {PaletteManager} 팔레트 관리자 인스턴스 */
        this.paletteManager = paletteManager;
    }

    /**
     * 이미지 객체나 캔버스를 마스크 JSON 구조로 변환합니다.
     * @param {HTMLImageElement|HTMLCanvasElement} imageSource - 원본 이미지 소스
     * @param {Object} options - 옵션 (tolerance: 오차 범위, resizing: 크기 조정 여부 등)
     * @returns {Object} 마스크 JSON 데이터
     */
    convert(imageSource, options = {}) {
        const width = 32;
        const height = 32;

        // 1. 크기 조정 및 픽셀 읽기를 위해 임시 캔버스에 그리기
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        // 픽셀 아트를 위해 부드러운 보간 비활성화
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(imageSource, 0, 0, width, height);

        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const layers = {}; // colorIndex -> [x, y] 좌표 목록

        // 2. 픽셀 스캔 및 색상 양자화
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                const r = data[idx];
                const g = data[idx + 1];
                const b = data[idx + 2];
                const a = data[idx + 3];

                if (a < 128) continue; // 투명 픽셀 제외

                // 가장 가까운 팔레트 색상 찾기
                const colorIndex = this.paletteManager.findNearestIndex(r, g, b);

                if (!layers[colorIndex]) {
                    layers[colorIndex] = [];
                }
                layers[colorIndex].push([x, y]);
            }
        }

        // 3. 마스크 JSON 구조로 포맷팅
        const maskLayers = Object.keys(layers).map(colorIdx => {
            return {
                name: `layer_${colorIdx}`,
                colorIndex: parseInt(colorIdx),
                pixels: layers[colorIdx]
            };
        });

        // 선택적 최적화: 색상 인덱스 순으로 레이어 정렬
        maskLayers.sort((a, b) => a.colorIndex - b.colorIndex);

        return {
            meta: {
                generated: true,
                date: new Date().toISOString()
            },
            layers: maskLayers
        };
    }
}
