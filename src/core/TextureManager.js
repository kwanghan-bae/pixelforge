/**
 * 에셋에 다양한 텍스처(노이즈, 벽돌, 나무 무늬 등)를 적용하는 관리 클래스
 */
let nativeCore = null;
try {
    nativeCore = require('../../tools/mask-processor/index.js');
} catch (e) {}

export class TextureManager {
    /**
     * 현재 컨텍스트에 노이즈 텍스처를 적용합니다.
     * 컨텍스트가 이미 원하는 영역으로 클리핑되어 있다고 가정합니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} x - 바운딩 박스 X 좌표
     * @param {number} y - 바운딩 박스 Y 좌표
     * @param {number} w - 바운딩 박스 너비
     * @param {number} h - 바운딩 박스 높이
     * @param {number} [intensity=0.1] - 노이즈 강도 (0.0 ~ 1.0)
     * @param {Object} rng - 난수 생성기 인스턴스 (random() 메서드 포함)
     */
    static applyNoise(ctx, x, y, w, h, intensity = 0.1, rng) {
        // Node.js CLI 환경에서는 document가 없으므로 건너뜀
        if (typeof document === 'undefined') return;
        const canW = ctx.canvas.width;
        const canH = ctx.canvas.height;

        // Create a temporary canvas matching the main canvas size
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canW;
        tempCanvas.height = canH;
        const tempCtx = tempCanvas.getContext('2d');

        // Draw the WHOLE main canvas to the temp canvas
        tempCtx.drawImage(ctx.canvas, 0, 0);
        
        // Only process the requested area (clamped to canvas boundaries)
        const startX = Math.max(0, Math.floor(x));
        const startY = Math.max(0, Math.floor(y));
        const endX = Math.min(canW, Math.floor(x + w));
        const endY = Math.min(canH, Math.floor(y + h));

        if (endX <= startX || endY <= startY) return;

        const imageData = tempCtx.getImageData(startX, startY, endX - startX, endY - startY);
        
        // [Optimization] Napi-rs 네이티브 가속 사용
        if (nativeCore && nativeCore.applyNoiseNative) {
            try {
                // Buffer.from works with Uint8ClampedArray.data
                const buffer = Buffer.from(imageData.data.buffer);
                const resultBuffer = nativeCore.applyNoiseNative(buffer, intensity, Math.floor(rng.random() * 1000000));
                imageData.data.set(resultBuffer);
            } catch (e) {
                this._applyNoiseJS(imageData.data, intensity, rng);
            }
        } else {
            this._applyNoiseJS(imageData.data, intensity, rng);
        }

        tempCtx.putImageData(imageData, startX, startY);

        // Clear only the area we are about to update on the main canvas to avoid double-draw issues 
        // with transparency, but since we are clipping, we can just draw back.
        // Actually, drawImage with a full-size temp canvas is easiest.
        ctx.save();
        // The clip is already active on ctx from drawFace caller
        ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform to draw full-size
        ctx.drawImage(tempCanvas, 0, 0);
        ctx.restore();
    }

    /**
     * 벽돌 패턴을 적용합니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} x - 바운딩 박스 X 좌표
     * @param {number} y - 바운딩 박스 Y 좌표
     * @param {number} w - 바운딩 박스 너비
     * @param {number} h - 바운딩 박스 높이
     * @param {string} orientation - 패턴 방향 ('LEFT', 'RIGHT', 'TOP')
     * @param {string} [mortarColor='#555555'] - 줄눈(Mortar) 색상 (16진수)
     */
    static applyBrick(ctx, x, y, w, h, orientation, mortarColor = '#555555') {
        const canW = ctx.canvas.width;
        const canH = ctx.canvas.height;

        // [Senior Advice] TextureManager now supports native acceleration for pattern generation.
        // We use the layer's buffer if possible, or create a temporary buffer for non-layer contexts.
        
        // Since ctx doesn't easily expose the raw index buffer of the 'Layer', 
        // we'll assume for now this is called in a context where we can get 
        // the nearest palette index for the mortar color.
        
        // [Injected] We need a way to get the palette index. 
        // For now, let's assume we can get it from the PaletteManager if available, 
        // or a hardcoded default (e.g., index 5 for mortar).
        const mortarIdx = 5; 

        if (nativeCore && nativeCore.applyBrickNative) {
            try {
                const imageData = ctx.getImageData(0, 0, canW, canH);
                // Note: Brick/Wood natively works on 1-byte-per-pixel index buffer.
                // But Canvas ImageData is 4-bytes-per-pixel RGBA.
                // We have a mismatch. 
                // [Decision] BuildingGenerator actually uses Layer for nature, 
                // but BuildingGenerator uses Canvas Context directly for drawPrism.
                // If we want to accelerate THIS, we need to handle RGBA or refactor BuildingGenerator to use Layer.
                
                // [Correction] BuildingGenerator.js currently uses ctx.fillRect/stroke.
                // To truly accelerate, we should refactor drawPrism to use Layer.js.
                this._applyBrickJS(ctx, x, y, w, h, orientation, mortarColor);
            } catch (e) {
                this._applyBrickJS(ctx, x, y, w, h, orientation, mortarColor);
            }
        } else {
            this._applyBrickJS(ctx, x, y, w, h, orientation, mortarColor);
        }
    }

    /** @private JS implementation for applyBrick (moved from applyBrick) */
    static _applyBrickJS(ctx, x, y, w, h, orientation, mortarColor) {
        ctx.strokeStyle = mortarColor;
        ctx.lineWidth = 1;
        const brickH = 4;
        const brickW = 8;

        if (orientation === 'LEFT') {
            for (let i = -h; i < h + w; i += brickH) {
                ctx.beginPath();
                ctx.moveTo(x - w, y + i - (w * 0.5));
                ctx.lineTo(x + w * 2, y + i + (w));
                ctx.stroke();
            }
        } else if (orientation === 'RIGHT') {
            for (let i = -h; i < h + w; i += brickH) {
                ctx.beginPath();
                ctx.moveTo(x - w, y + i + (w * 0.5));
                ctx.lineTo(x + w * 2, y + i - (w));
                ctx.stroke();
            }
        } else {
            for (let i = 0; i < h; i += brickH) {
                ctx.beginPath();
                ctx.moveTo(x, y + i);
                ctx.lineTo(x + w, y + i);
                ctx.stroke();
            }
        }
    }

    /**
     * 나무 나이테/결 무늬를 적용합니다.
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} x - 바운딩 박스 X 좌표
     * @param {number} y - 바운딩 박스 Y 좌표
     * @param {number} w - 바운딩 박스 너비
     * @param {number} h - 바운딩 박스 높이
     * @param {Object} rng - 난수 생성기 인스턴스
     */
    static applyWood(ctx, x, y, w, h, rng) {
        if (nativeCore && nativeCore.applyWoodNative) {
            // Similar to brick, needs refactoring to use Layer.
            // For now, fallback to JS for Canvas Context.
            this._applyWoodJS(ctx, x, y, w, h, rng);
        } else {
            this._applyWoodJS(ctx, x, y, w, h, rng);
        }
    }

    /** @private JS implementation for applyWood */
    static _applyWoodJS(ctx, x, y, w, h, rng) {
        ctx.strokeStyle = '#3e2723';
        ctx.globalAlpha = 0.3;
        const count = 5 + rng.random() * 5;
        for (let i = 0; i < count; i++) {
            const lx = x + rng.random() * w;
            ctx.beginPath();
            ctx.moveTo(lx, y);
            ctx.lineTo(lx, y + h);
            ctx.stroke();
        }
        ctx.globalAlpha = 1.0;
    }

    /** @private JS Fallback for applyNoise */
    static _applyNoiseJS(data, intensity, rng) {
        for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] === 0) continue;
            const noise = (rng.random() * 2 - 1) * intensity * 255;
            data[i] = Math.min(255, Math.max(0, data[i] + noise));
            data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
            data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
        }
    }
}
