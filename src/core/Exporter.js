import { HexCodec } from './HexCodec.js';

/**
 * Exporter: 애니메이션 시퀀스 및 다양한 포맷으로의 에셋 내보내기를 담당합니다.
 */
export class Exporter {
    /**
     * 여러 프레임을 캡처하여 DataURL 배열로 반환합니다.
     * @param {string[]} frames - 16진수 프레임 데이터 배열
     * @param {number} width - 에셋 너비
     * @param {string[]} palette - 팔레트 배열
     * @param {number} scale - 확대 배율
     * @returns {Promise<string[]>} DataURL 배열
     */
    static async captureSequence(frames, width, palette, scale = 1) {
        const sequence = [];
        for (const hexMap of frames) {
            const decoded = HexCodec.hexToImageData(hexMap, width, palette);
            const canvas = document.createElement('canvas');
            canvas.width = decoded.width * scale;
            canvas.height = decoded.height * scale;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;

            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = decoded.width;
            tempCanvas.height = decoded.height;
            tempCanvas.getContext('2d').putImageData(new ImageData(decoded.data, decoded.width, decoded.height), 0, 0);

            ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);
            sequence.push(canvas.toDataURL("image/png"));
        }
        return sequence;
    }

    /**
     * 애니메이션 데이터를 JSON 매니페스트 형식으로 내보냅니다.
     * @param {string} name - 에셋 이름
     * @param {string[]} frames - 프레임 데이터 배열
     * @param {number} width - 에셋 너비
     * @param {string[]} palette - 팔레트 배열
     * @param {Object} meta - 메타데이터
     */
    static exportAnimationManifest(name, frames, width, palette, meta = {}) {
        const data = {
            name,
            frameCount: frames.length,
            frames,
            width,
            palette,
            meta,
            engine: "UniPixel-8"
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        this._triggerDownload(url, `${name}_anim.json`);
    }

    /**
     * 단일 에셋을 PNG 파일로 내보냅니다.
     * @param {string} hexMap - 16진수 데이터
     * @param {number} width - 너비
     * @param {string[]} palette - 팔레트
     * @param {number} scale - 확대 배율
     * @param {string} filename - 저장될 파일명
     */
    static exportPNG(hexMap, width, palette, scale = 1, filename = "asset.png") {
        const decoded = HexCodec.hexToImageData(hexMap, width, palette);
        const canvas = document.createElement('canvas');
        canvas.width = decoded.width * scale;
        canvas.height = decoded.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;

        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = decoded.width;
        tempCanvas.height = decoded.height;
        tempCanvas.getContext('2d').putImageData(new ImageData(decoded.data, decoded.width, decoded.height), 0, 0);

        ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);
        this._triggerDownload(canvas.toDataURL("image/png"), filename);
    }

    /**
     * 브라우저의 다운로드 기능을 트리거합니다.
     * @param {string} dataUrl - 다운로드할 데이터의 URL
     * @param {string} filename - 파일명
     */
    static _triggerDownload(dataUrl, filename) {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename;
        link.click();
    }

    /**
     * 여러 에셋을 하나의 스프라이트 시트로 묶습니다.
     * @param {string[]} assets - 에셋 데이터 배열
     * @param {number} spriteWidth - 개별 스프라이트 너비
     * @param {number} spriteHeight - 개별 스프라이트 높이
     * @param {string[]} palette - 팔레트
     * @param {number} cols - 열 수
     * @returns {HTMLCanvasElement} 생성된 스프라이트 시트 캔버스
     */
    static packSpritesheet(assets, spriteWidth, spriteHeight, palette, cols = 8) {
        const rows = Math.ceil(assets.length / cols);
        const canvas = document.createElement('canvas');
        canvas.width = spriteWidth * cols;
        canvas.height = spriteHeight * rows;
        const ctx = canvas.getContext('2d');

        assets.forEach((hexMap, index) => {
            const x = (index % cols) * spriteWidth;
            const y = Math.floor(index / cols) * spriteHeight;
            const decoded = HexCodec.hexToImageData(hexMap, spriteWidth, palette);
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = spriteWidth;
            tempCanvas.height = spriteHeight;
            tempCanvas.getContext('2d').putImageData(new ImageData(decoded.data, spriteWidth, spriteHeight), 0, 0);
            ctx.drawImage(tempCanvas, x, y);
        });
        return canvas;
    }
}

