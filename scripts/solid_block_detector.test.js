import { describe, it, expect } from 'vitest';

/**
 * 버퍼에서 특정 좌표의 RGBA 값을 추출합니다.
 * @param {Buffer} buffer - 픽셀 데이터 버퍼
 * @param {number} width - 이미지 너비
 * @param {number} x - X 좌표
 * @param {number} y - Y 좌표
 * @returns {number[]} [R, G, B, A] 배열
 */
function rgbaAt(buffer, width, x, y) {
    const idx = (y * width + x) * 4;
    return [buffer[idx], buffer[idx + 1], buffer[idx + 2], buffer[idx + 3]];
}

/**
 * 두 색상(RGBA)이 동일한지 비교합니다.
 * @param {number[]} a - 첫 번째 색상 배열
 * @param {number[]} b - 두 번째 색상 배열
 * @returns {boolean} 동일 여부
 */
function colorsEqual(a, b) {
    return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
}

/**
 * 이미지 내에서 지정된 크기의 단색 블록 개수를 계산합니다.
 * @param {Buffer} buffer - 픽셀 데이터 버퍼
 * @param {number} width - 이미지 너비
 * @param {number} height - 이미지 높이
 * @param {number} blockSize - 검사할 블록 크기
 * @returns {number} 발견된 단색 블록 수
 */
function countSolidBlocks(buffer, width, height, blockSize) {
    let blocks = 0;
    for (let y = 0; y <= height - blockSize; y++) {
        for (let x = 0; x <= width - blockSize; x++) {
            const first = rgbaAt(buffer, width, x, y);
            if (first[3] === 0) continue;

            let allSame = true;
            for (let by = 0; by < blockSize && allSame; by++) {
                for (let bx = 0; bx < blockSize; bx++) {
                    const cur = rgbaAt(buffer, width, x + bx, y + by);
                    if (!colorsEqual(first, cur)) {
                        allSame = false;
                        break;
                    }
                }
            }

            if (allSame) blocks++;
        }
    }
    return blocks;
}

/**
 * 단색 블록 감지 로직에 대한 테스트 스위트입니다.
 * 4x4 크기의 단색 영역을 정확히 찾아내는지 검증합니다.
 */
describe('solid block detector', () => {
    it('counts a single 4x4 block of same visible color', () => {
        const width = 8;
        const height = 8;
        const buffer = Buffer.alloc(width * height * 4);

        for (let y = 2; y < 6; y++) {
            for (let x = 1; x < 5; x++) {
                const idx = (y * width + x) * 4;
                buffer[idx] = 10;
                buffer[idx + 1] = 20;
                buffer[idx + 2] = 30;
                buffer[idx + 3] = 255;
            }
        }

        expect(countSolidBlocks(buffer, width, height, 4)).toBe(1);
    });

    it('does not count a 4x4 region if any pixel differs', () => {
        const width = 4;
        const height = 4;
        const buffer = Buffer.alloc(width * height * 4);

        for (let i = 0; i < width * height; i++) {
            buffer[i * 4] = 1;
            buffer[i * 4 + 1] = 2;
            buffer[i * 4 + 2] = 3;
            buffer[i * 4 + 3] = 255;
        }

        buffer[(2 * width + 2) * 4] = 9;

        expect(countSolidBlocks(buffer, width, height, 4)).toBe(0);
    });

    it('ignores fully transparent areas', () => {
        const width = 4;
        const height = 4;
        const buffer = Buffer.alloc(width * height * 4);

        expect(countSolidBlocks(buffer, width, height, 4)).toBe(0);
    });
});
