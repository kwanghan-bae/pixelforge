/**
 * 에셋을 화면에 렌더링하고 관리하는 핵심 클래스입니다.
 * 32x32 해상도의 버퍼 캔버스를 사용하여 픽셀 퍼펙트한 결과물을 생성합니다.
 */
export class AssetRenderer {
    /**
     * AssetRenderer 생성자
     * @param {string|HTMLCanvasElement} canvasIdOrElement - 캔버스 ID 또는 엘리먼트
     */
    constructor(canvasIdOrElement) {
        // [Singleton Pattern] ID-Based Enforcement
        // Target the existing canvas in index.html to ensure correct layout/centering
        const CAN_ID = (typeof canvasIdOrElement === 'string') ? canvasIdOrElement : 'unipixel-canvas';
        this.canvas = document.getElementById(CAN_ID);

        if (!this.canvas) {
            this.canvas = document.createElement('canvas');
            this.canvas.id = CAN_ID;
            const container = document.getElementById('grid-container') || document.body;
            container.appendChild(this.canvas);
        }

        this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });

        // [Action 1] Setup Buffer (Fixed 32x32)
        this.bufferCanvas = document.createElement('canvas');
        this.bufferCtx = this.bufferCanvas.getContext('2d', { willReadFrequently: true });

        this.width = 32;
        this.height = 32;

        this.enforceAttributes();
    }

    /**
     * 캔버스의 속성과 스타일을 강제로 설정합니다.
     * 레이아웃 배치와 픽셀 렌더링 방식을 최적화합니다.
     */
    enforceAttributes() {
        // [Fix] DOM Surgery: Re-Home to Wrapper
        let container = document.getElementById('canvas-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'canvas-container';
            document.body.appendChild(container);
        }

        // Ensure Container is in Body
        if (container.parentElement !== document.body) document.body.appendChild(container);

        // Ensure Canvas is in Container
        if (this.canvas.parentElement !== container) container.appendChild(this.canvas);

        // Style 1: Container (The Sandbox)
        container.style.cssText = `
            position: fixed !important;
            top: 0 !important;
            bottom: 0 !important;
            left: 260px !important;
            right: 320px !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            z-index: 5 !important;
            pointer-events: none !important;
        `;

        // Style 2: Canvas (The Square Content)
        this.canvas.style.cssText = `
            display: block !important;
            width: 100% !important;
            height: auto !important;
            max-width: 100% !important;
            max-height: 90vh !important;
            aspect-ratio: 1 / 1 !important;
            object-fit: contain !important;
            image-rendering: pixelated !important;
            pointer-events: auto !important;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5) !important;
        `;

        // [Fix] Ensure Zoom Controls are on top
        // Finding the container that has 'zoom-in-btn'
        setTimeout(() => {
            const zoomBtn = document.getElementById('zoom-in-btn');
            if (zoomBtn && zoomBtn.parentElement) {
                zoomBtn.parentElement.style.zIndex = '20';
            }
        }, 100);

        // Buffer is strictly 32x32
        this.bufferCanvas.width = 32;
        this.bufferCanvas.height = 32;

        // [Fix] Force Main Canvas Logical Resolution to 32x32 (Pixel Perfect)
        this.canvas.width = 32;
        this.canvas.height = 32;
    }

    /**
     * 캔버스의 크기를 설정합니다. 이 클래스에서는 32x32 논리적 해상도를 강제합니다.
     * @param {number} w - 너비
     * @param {number} h - 높이
     */
    setSize(w, h) {
        // Force 32x32 Logical Size
        this.width = 32;
        this.height = 32;
        this.enforceAttributes();
        this.clear();
    }

    /**
     * 메인 캔버스와 버퍼 캔버스를 모두 투명하게 지웁니다.
     */
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.bufferCtx.clearRect(0, 0, this.bufferCanvas.width, this.bufferCanvas.height);
    }

    /**
     * 버퍼 캔버스의 특정 좌표에 점을 찍습니다.
     * @param {number} x - X 좌표
     * @param {number} y - Y 좌표
     * @param {string} colorHex - Hex 색상 코드
     */
    drawPixel(x, y, colorHex) {
        if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
        this.bufferCtx.fillStyle = colorHex;
        this.bufferCtx.fillRect(Math.floor(x), Math.floor(y), 1, 1);
    }

    /**
     * 버퍼 캔버스 전체를 특정 색상으로 채웁니다.
     * @param {string} colorHex - 채울 Hex 색상 코드
     */
    fill(colorHex) {
        this.bufferCtx.fillStyle = colorHex;
        this.bufferCtx.fillRect(0, 0, this.width, this.height);
    }

    /**
     * 버퍼 캔버스의 픽셀 데이터를 가져옵니다.
     * @returns {ImageData} 픽셀 데이터 객체
     */
    getImageData() {
        return this.bufferCtx.getImageData(0, 0, this.width, this.height);
    }

    /**
     * 픽셀 데이터를 버퍼에 그리고, 이를 메인 캔버스에 확대(Upscale)하여 렌더링합니다.
     * @param {ImageData} imageData - 그릴 픽셀 데이터 객체
     */
    putImageData(imageData) {
        // 1. Draw to Buffer (Low Res 32x32)
        this.bufferCtx.putImageData(imageData, 0, 0);

        // 2. Clear Main Screen
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 3. Scale Buffer to Main Screen (High Res)
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.drawImage(
            this.bufferCanvas,
            0, 0, 32, 32,                         // Source (Fixed 32)
            0, 0, this.canvas.width, this.canvas.height // Dest (Fit Screen)
        );
    }

    /**
     * 버퍼 캔버스의 내용을 PNG 데이터 URL로 반환합니다. (32x32 원본 해상도)
     * @returns {string} Base64 인코딩된 이미지 데이터 URL
     */
    getExportDataURL() {
        return this.bufferCanvas.toDataURL('image/png');
    }
}
