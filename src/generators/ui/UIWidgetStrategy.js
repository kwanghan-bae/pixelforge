import { parseMask } from '../../data/masks.js';
import { Layer } from '../../core/Layer.js';

/** @type {Object} 동적으로 로드된 UI 마스크 모듈 목록 */
const uiModules = import.meta.glob('../../data/masks/ui/**/*.json', { eager: true });
/** @type {Object} 파일명으로 매핑된 UI 마스크 데이터 */
const UIMasks = {};
for (const path in uiModules) {
    const parts = path.split('/');
    const filename = parts.pop().replace('.json', '');
    UIMasks[filename] = uiModules[path].default || uiModules[path];
}

/**
 * UIWidgetStrategy: 버튼, 슬롯 등 UI 위젯 생성을 담당하는 전략 클래스입니다.
 * 재질(나무, 황동, 한지, 단청 등) 텍스처를 마스크에 합성하여 에셋을 생성합니다.
 */
export class UIWidgetStrategy {
    /**
     * UI 위젯 전략 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     */
    constructor(paletteManager) {
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (위젯 유형, 재질, 프레임) */
        this.params = {
            type: { label: "params.widget_type", value: 0, min: 0, max: 1 },
            material: { label: "params.build_type", value: 0, min: 0, max: 3 }, // 0:나무, 1:황동, 2:한지, 3:단청
            frame: { label: "params.frame", value: 0, min: 0, max: 1 }
        };
        /** @type {string[]} 지원하는 위젯 유형 목록 */
        this.types = ['button_primary', 'slot_item'];
    }

    /**
     * UI 위젯 에셋을 생성합니다.
     */
    generate(renderer, width, height, rng, p) {
        const typeName = this.types[p.type % this.types.length];
        const raw = UIMasks[typeName];
        if (!raw) return;

        const uiLayer = new Layer(32, 32);
        const frameIdx = p.frame % raw.length;
        const baseMask = Layer.fromString(Array.isArray(raw[frameIdx]) ? raw[frameIdx][0] : raw[frameIdx], 32, 32);
        uiLayer.merge(baseMask);

        // --- 텍스처 매핑 처리 ---
        let texName = 'ui_tex_wood_grain';
        if (p.material === 1) texName = 'ui_tex_brass_etched';
        else if (p.material === 2) texName = 'ui_tex_hanji_rough';
        else if (p.material === 3) texName = 'ui_tex_dancheong_pattern';

        const texRaw = UIMasks[texName];
        if (texRaw) {
            const texData = Array.isArray(texRaw[0]) ? texRaw[0][0] : texRaw[0];
            const texLayer = Layer.fromString(texData, 32, 32);
            texLayer.applyMask(baseMask);
            uiLayer.merge(texLayer);
        }

        const palette = this.paletteManager.getPalette();
        const offX = Math.floor((width - 32) / 2);
        const offY = Math.floor((height - 32) / 2);

        // 최종 픽셀 렌더링 및 재질별 색상 변환
        for (let y = 0; y < 32; y++) {
            for (let x = 0; x < 32; x++) {
                const hex = uiLayer.getPixel(x, y);
                if (hex === '00') continue;

                let colorIdx = Number.parseInt(hex, 16);
                
                // 고급 재질 색상 매핑
                if (p.material === 2) { // 한지 (Hanji)
                    if (colorIdx === 1) colorIdx = 230; // 한지 바탕색
                    if (colorIdx === 4) colorIdx = 223; // 섬유 그림자
                } else if (p.material === 3) { // 단청 (Dancheong)
                    if (colorIdx === 9) colorIdx = 160; // 전통 붉은색
                    if (colorIdx === 11) colorIdx = 34;  // 전통 녹색
                }

                const drawColor = (palette && palette[colorIdx]) ? palette[colorIdx] : "#fff";
                renderer.drawPixel(offX + x, offY + y, drawColor);
            }
        }
    }
}
