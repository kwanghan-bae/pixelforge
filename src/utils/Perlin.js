import { RNG } from './RNG.js';

/**
 * Perlin: 펄린 노이즈(Perlin Noise) 생성기입니다.
 * 지형 생성, 텍스처 합성 등 자연스러운 무작위 패턴이 필요한 곳에 사용됩니다.
 */
export class Perlin {
    /**
     * 펄린 노이즈 생성기 생성자
     * @param {number} seed - 난수 생성을 위한 시드 값
     */
    constructor(seed) {
        this.rng = new RNG(seed);
        this.p = new Uint8Array(512);
        this.permutation = new Uint8Array(256);

        // 순차적인 숫자 배열 생성
        for (let i = 0; i < 256; i++) {
            this.permutation[i] = i;
        }

        // 시드 기반 셔플 (Fisher-Yates 알고리즘 유사)
        for (let i = 0; i < 256; i++) {
            let j = this.rng.range(0, 255);
            let swap = this.permutation[i];
            this.permutation[i] = this.permutation[j];
            this.permutation[j] = swap;
        }

        // 오버플로우 방지를 위해 배열 복제
        for (let i = 0; i < 256; i++) {
            this.p[i] = this.permutation[i];
            this.p[i + 256] = this.permutation[i];
        }
    }

    /**
     * 페이드(Fade) 함수: 부드러운 보간을 위해 t 값을 변환합니다.
     */
    fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }

    /**
     * 선형 보간(Linear Interpolation) 함수
     */
    lerp(t, a, b) { return a + t * (b - a); }

    /**
     * 그라디언트(Gradient) 계산 함수
     */
    grad(hash, x, y, z) {
        let h = hash & 15;
        let u = h < 8 ? x : y;
        let v = h < 4 ? y : h === 12 || h === 14 ? x : z;
        return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
    }

    /**
     * 3D 펄린 노이즈 값을 계산합니다.
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {number} z - z 좌표
     * @returns {number} -1.0 ~ 1.0 사이의 노이즈 값
     */
    noise(x, y, z) {
        let X = Math.floor(x) & 255;
        let Y = Math.floor(y) & 255;
        let Z = Math.floor(z) & 255;

        x -= Math.floor(x);
        y -= Math.floor(y);
        z -= Math.floor(z);

        let u = this.fade(x);
        let v = this.fade(y);
        let w = this.fade(z);

        let A = this.p[X] + Y;
        let AA = this.p[A] + Z;
        let AB = this.p[A + 1] + Z;
        let B = this.p[X + 1] + Y;
        let BA = this.p[B] + Z;
        let BB = this.p[B + 1] + Z;

        // 부드러운 보간을 통해 최종 노이즈 값 산출
        return this.lerp(w,
            this.lerp(v,
                this.lerp(u, this.grad(this.p[AA], x, y, z), this.grad(this.p[BA], x - 1, y, z)),
                this.lerp(u, this.grad(this.p[AB], x, y - 1, z), this.grad(this.p[BB], x - 1, y - 1, z))),
            this.lerp(v,
                this.lerp(u, this.grad(this.p[AA + 1], x, y, z - 1), this.grad(this.p[BA + 1], x - 1, y, z - 1)),
                this.lerp(u, this.grad(this.p[AB + 1], x, y - 1, z - 1), this.grad(this.p[BB + 1], x - 1, y - 1, z - 1)))
        );
    }

    /**
     * 대량의 노이즈 버퍼를 생성합니다. (네이티브 가속 지원)
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {number} scale - 스케일
     * @param {number} z - z 좌표
     * @returns {Float32Array} 노이즈 값 배열
     */
    generateBuffer(width, height, scale, z = 0) {
        try {
            const nativeCore = require('../../tools/mask-processor/index.js');
            if (nativeCore && nativeCore.generateNoiseBufferNative) {
                const seed = this.initialSeed || 12345;
                const buffer = nativeCore.generateNoiseBufferNative(seed, width, height, scale, z);
                // NAPI Buffer is interpreted as Uint8Array byte buffer, 
                // so we need to wrap it in Float32Array
                return new Float32Array(buffer.buffer, buffer.byteOffset, buffer.length / 4);
            }
        } catch (e) {
            // Native acceleration failed, fallback to JS implementation
            console.warn("[Perlin] Native acceleration failed, using JS fallback:", e);
        }

        const buffer = new Float32Array(width * height);
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                buffer[y * width + x] = this.noise(x * scale, y * scale, z);
            }
        }
        return buffer;
    }
}

