import { loadMask, parseMask } from '../../data/masks.js';
import { Layer } from '../../core/Layer.js';
import { PIXEL_COLORS } from '../../core/Constants.js';
import { HexCodec } from '../../core/HexCodec.js';

/**
 * ArmorStrategy: 갑옷(방어구) 생성을 위한 전략 클래스입니다.
 * 머리, 몸통 등 여러 부위의 마스크를 레이어별로 합성하여 최종 에셋을 완성합니다.
 */
export class ArmorStrategy {
    /**
     * 방어구 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (머리 유형, 몸통 유형, 주요 색상) */
        this.params = {
            head: { label: "params.head_type", value: 0, min: 0, max: 5 },
            body: { label: "params.body_type", value: 0, min: 0, max: 5 },
            primaryColor: { label: "params.primary_color", value: 0, min: 0, max: 5 }
        };
    }

    /**
     * 방어구 에셋을 생성합니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} width - 너비
     * @param {number} height - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    async generate(renderer, width, height, rng, p) {
        const mainLayer = new Layer(32, 32);

        // 1단계: 기본 마네킹 레이어
        await this.applyPart(mainLayer, 'base', 'mannequin');

        // 2단계: 안쪽 의복 (도포 등)
        await this.applyPart(mainLayer, 'body', 'dopo');

        // 3단계: 외부 갑옷 (파라미터에 따라 동적 선택)
        const bodyTypes = ['chalgap', 'dujeonggap', 'myeongap', 'oyoroi', 'heavy_yoroi_hq', 'armor_chalgap_hq'];
        const selectedBody = bodyTypes[p.body % bodyTypes.length];
        await this.applyPart(mainLayer, 'body', selectedBody);

        // 4단계: 머리 방어구 (투구, 갓 등)
        const headTypes = ['gat', 'jeonrip', 'helm_golden_eagle'];
        const selectedHead = headTypes[p.head % headTypes.length];
        await this.applyPart(mainLayer, 'head', selectedHead);

        // 렌더링 최적화: 00 투명 픽셀 필터링 및 팰릿 색상 적용
        const palette = this.paletteManager.getPalette();
        
        // Native Acceleration for color remapping
        try {
            const nativeCore = require('../../../tools/mask-processor');
            if (nativeCore && nativeCore.applyArmorRemapping) {
                // Assuming maskData and remapping are defined elsewhere or need to be derived.
                // For now, using the original logic for remapping type.
                const remappingType = (selectedBody.includes('hq') || selectedBody.includes('yoroi')) ? "hq" : "";
                nativeCore.applyArmorRemapping(mainLayer.buffer, remappingType);
            } else {
                // [JS Fallback]
                if (selectedBody.includes('hq') || selectedBody.includes('yoroi')) {
                    for (let i = 0; i < mainLayer.buffer.length; i++) {
                        if (mainLayer.buffer[i] === 1) mainLayer.buffer[i] = 240;
                        else if (mainLayer.buffer[i] === 3) mainLayer.buffer[i] = 255;
                    }
                }
            }
        } catch (e) {
            // [JS Fallback]
            if (selectedBody.includes('hq') || selectedBody.includes('yoroi')) {
                for (let i = 0; i < mainLayer.buffer.length; i++) {
                    if (mainLayer.buffer[i] === 1) mainLayer.buffer[i] = 240;
                    else if (mainLayer.buffer[i] === 3) mainLayer.buffer[i] = 255;
                }
            }
        }

        renderer.putImageData(HexCodec.indicesToImageData(mainLayer.buffer, 32, palette));
        
        // 아무것도 그려지지 않았을 경우를 대비한 대체 점 찍기 (지속 유지)
        if (mainLayer.buffer.every(v => v === 0)) {
            renderer.drawPixel(width / 2, height / 2, palette ? palette[1] : "#fff");
        }
    }

    /**
     * 특정 부위의 마스크를 로드하여 기본 레이어에 합성합니다.
     * @param {Layer} baseLayer - 합성 대상이 될 기본 레이어
     * @param {string} type - 부위 유형 (head, body 등)
     * @param {string} name - 마스크 파일 이름
     */
    async applyPart(baseLayer, type, name) {
        try {
            const maskData = await loadMask('armor', type, name);
            if (!maskData) return;

            const { grid } = parseMask(maskData, 32, 32);
            
            const partLayer = new Layer(32, 32);
            for (let i = 0; i < grid.length; i++) {
                const x = i % 32;
                const y = Math.floor(i / 32);
                if (grid[i] !== 0) {
                    partLayer.setPixel(x, y, grid[i].toString(16).padStart(2, '0'));
                }
            }
            baseLayer.merge(partLayer);
        } catch (e) {
            console.error(`[ArmorStrategy] ${name} 적용 중 오류 발생:`, e);
        }
    }
}
