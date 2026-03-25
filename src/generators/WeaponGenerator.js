import { BaseGenerator } from './BaseGenerator.js';
import { HexCodec } from '../core/HexCodec.js';
import { Layer } from '../core/Layer.js';

/**
 * WeaponGenerator: 기본적인 검(Sword) 형태의 무기 에셋을 생성하는 제너레이터입니다.
 */
export class WeaponGenerator extends BaseGenerator {
    /** @type {Object} 제너레이터 메타데이터 */
    static meta = {
        id: 'gen_weapon_sword',
        name: 'Basic Sword',
        category: 'WEAPON',
        icon: '⚔️'
    };

    /**
     * WeaponGenerator 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        super();
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 스키마 */
        this.params = this.getSchema();
    }

    /**
     * 제너레이터에서 사용할 파라미터 스키마를 정의합니다.
     * @returns {Object} 파라미터 정의 객체
     */
    getSchema() {
        return {
            type: { label: "Type", value: 0, min: 0, max: 2 }, // 0:Short, 1:Long, 2:Great
            seed: { label: "Seed", value: 12345, min: 1, max: 99999 }
        };
    }

    /**
     * 무기 에셋을 생성합니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} params - 생성 파라미터
     */
    async generate(renderer, width, height, rng, params) {
        const layer = new Layer(32, 32);
        let nativeCore = null;
        try { nativeCore = require('../../tools/mask-processor/index.js'); } catch (e) { /* 브라우저/ESM 환경 - JS 폴백 사용 */ }
        const palette = this.paletteManager.getPalette();

        if (nativeCore && nativeCore.render_item_part) {
            nativeCore.render_item_part(layer.buffer, 32, 32, 'blade', 16); // Default blade color ramp
            nativeCore.render_item_part(layer.buffer, 32, 32, 'guard', 61); // Wooden hilt/guard
            nativeCore.render_item_part(layer.buffer, 32, 32, 'hilt', 61); 
        } else {
            // [JS Fallback]
            const cx = 16;
            // 손잡이 (Hilt) 그리기
            for (let y = 20; y < 28; y++) layer.setPixel(cx, y, '3D'); // 61 in hex
            // 코등이 (Guard) 그리기
            layer.setPixel(cx - 1, 20, '3D');
            layer.setPixel(cx + 1, 20, '3D');
            // 칼날 (Blade) 그리기
            for (let y = 4; y < 20; y++) layer.setPixel(cx, y, '10'); // 16 in hex
        }

        renderer.putImageData(HexCodec.indicesToImageData(layer.buffer, 32, palette));
    }
}
