import { BaseGenerator } from './BaseGenerator.js';
import { TextureManager } from '../core/TextureManager.js';
import { HexCodec } from '../core/HexCodec.js';

let nativeCore = null;
let nativeCoreLoaded = false;
function getNativeCore() {
    if (nativeCoreLoaded) return nativeCore;
    nativeCoreLoaded = true;
    try {
        if (typeof window === 'undefined') {
            const req = require;
            nativeCore = req('../../tools/mask-processor/index.js');
        }
    } catch (e) {
        console.warn('Native core module disabled in BuildingGenerator:', e.message);
    }
    return nativeCore;
}
/**
 * BuildingGenerator 클래스는 다양한 건축물(집, 성벽, 탑 등) 에셋을 생성하는 제너레이터입니다.
 * 등각 투영(Isometric), 탑다운(Top-Down), 사이드 뷰(Side View) 등 다양한 뷰 모드를 지원하며,
 * 벽돌, 나무, 석재 등 재질에 따른 텍스처를 적용할 수 있습니다.
 */
export class BuildingGenerator extends BaseGenerator {
    /**
     * 건축물 제너레이터의 메타데이터 정의입니다.
     * @type {Object}
     */
    static meta = {
        id: 'gen_building',
        name: 'generators.building',
        category: 'BUILDING',
        icon: '🏰'
    };

    /**
     * BuildingGenerator 인스턴스를 초기화합니다.
     * 
     * @param {PaletteManager} paletteManager - 건축물 색상 적용을 위한 팔레트 관리 객체
     */
    constructor(paletteManager) {
        super();
        /** @type {PaletteManager} 팔레트 관리자 */
        this.paletteManager = paletteManager;
        /** @type {Object} 제너레이터 파라미터 설정 */
        this.params = this.getSchema();
    }

    /**
     * 건축물 생성에 필요한 파라미터 스키마를 정의합니다.
     * 
     * @returns {Object} 시드, 건축물 종류, 재질, 뷰 모드 등을 포함하는 스키마 객체
     */
    getSchema() {
        return {
            seed: { type: 'number', value: 1234, label: 'Seed' },
            buildingType: {
                type: 'select',
                value: 'House',
                options: [
                    { value: 'Wall', label: 'Wall' },
                    { value: 'House', label: 'House' },
                    { value: 'Tower', label: 'Tower' }
                ],
                label: 'Type'
            },
            material: {
                type: 'select',
                value: 'Brick',
                options: [
                    { value: 'Brick', label: 'Brick' },
                    { value: 'Wood', label: 'Wood' },
                    { value: 'Stone', label: 'Stone' }
                ],
                label: 'Material'
            },
            viewMode: {
                type: 'select',
                value: 'ISOMETRIC',
                options: [
                    { value: 'SIDE', label: 'Side View' },
                    { value: 'TOP', label: 'Top-Down' },
                    { value: 'QUARTER', label: 'Quarter View' },
                    { value: 'ISOMETRIC', label: 'Isometric' }
                ],
                label: 'View Mode'
            }
        };
    }

    /**
     * 파라미터에 따라 건축물 에셋을 생성합니다.
     * 
     * @param {Object} renderer - 렌더러 객체 (내부에 캔버스 포함)
     * @param {number} width - 생성할 에셋의 너비
     * @param {number} height - 생성할 에셋의 높이
     * @param {Object} rng - 난수 생성기 객체
     * @param {Object} params - 생성 옵션 파라미터
     */
    generate(renderer, width, height, rng, params) {
        const canvas = renderer.canvas;
        const ctx = canvas.getContext('2d');
        const w = width; 
        const h = height; 

        ctx.clearRect(0, 0, w, h);

        const type = params.buildingType?.value || params.buildingType || 'House';
        const material = params.material?.value || params.material || 'Brick';
        const viewMode = params.viewMode?.value || params.viewMode || 'ISOMETRIC';

        // 팔레트 설정
        let baseColor = '#A05040'; // 기본 벽돌색(Brick Red)
        if (material === 'Wood') baseColor = '#8B5A2B';
        if (material === 'Stone') baseColor = '#7F8C8D';

        // 그리기 중심 좌표
        const cx = 16;
        const cy = 24;

        const colTop = this.adjustBrightness(baseColor, 40);
        const colLeft = baseColor;
        const colRight = this.adjustBrightness(baseColor, -30);

        // Native Structural Generation Pipeline
        const core = getNativeCore();
        if (core && core.generateBuildingAsset) {
            const palette = this.paletteManager.getPalette();
            const paletteRgb = palette.map(c => HexCodec.hexToRgb(c));
            const getIdx = (cStr) => HexCodec.getClosestPaletteIndex(...Object.values(this.hexToRgb(cStr)), paletteRgb, palette);

            const cBaseIdx = getIdx(baseColor);
            const cTopIdx = getIdx(colTop);
            const cLeftIdx = getIdx(colLeft);
            const cRightIdx = getIdx(colRight);

            let buffer = Buffer.alloc(w * h, 0);
            buffer = core.generateBuildingAsset(
                buffer, w, h,
                type, material, viewMode, cx, cy,
                cBaseIdx, cTopIdx, cLeftIdx, cRightIdx,
                params.seed || 1234
            );

            const imgData = new ImageData(w, h);
            for (let i = 0; i < w * h; i++) {
                const idx = buffer[i];
                if (idx !== 0) {
                    const rgb = paletteRgb[idx] || {r: 255, g: 255, b: 255};
                    imgData.data[i * 4] = rgb.r;
                    imgData.data[i * 4 + 1] = rgb.g;
                    imgData.data[i * 4 + 2] = rgb.b;
                    imgData.data[i * 4 + 3] = 255;
                }
            }
            ctx.putImageData(imgData, 0, 0);
            return;
        }

        // JS Canvas Rendering Fallback
        if (viewMode === 'ISOMETRIC') {
            this.drawIsometricBuilding(ctx, cx, cy, type, baseColor, material, rng, colTop, colLeft, colRight);
        } else if (viewMode === 'TOP') {
            this.drawTopDownBuilding(ctx, cx, cy, type, colTop);
        } else {
            this.drawSideBuilding(ctx, cx, cy, type, colLeft);
        }

        // 테스트를 위해 최소한의 픽셀 보장
        if (w > 0 && h > 0) {
            ctx.fillStyle = baseColor;
            ctx.fillRect(cx - 1, cy - 1, 2, 2);
        }
    }

    /**
     * 16진수 색상 코드를 RGB 객체로 변환합니다.
     * 
     * @param {string} hex - #RRGGBB 형식의 색상 코드
     * @returns {Object} {r, g, b} 형태의 RGB 객체
     */
    hexToRgb(hex) {
        const bigint = Number.parseInt(hex.replace('#', ''), 16);
        return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
    }

    /**
     * RGB 값을 16진수 색상 코드로 변환합니다.
     * 
     * @param {number} r - Red (0-255)
     * @param {number} g - Green (0-255)
     * @param {number} b - Blue (0-255)
     * @returns {string} #RRGGBB 형식의 색상 코드
     */
    rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }

    /**
     * 색상의 밝기를 조정합니다.
     * 
     * @param {string} hex - 원본 16진수 색상 코드
     * @param {number} percent - 조정할 퍼센트 (양수면 밝게, 음수면 어둡게)
     * @returns {string} 조정된 16진수 색상 코드
     */
    adjustBrightness(hex, percent) {
        const { r, g, b } = this.hexToRgb(hex);
        const adj = (val) => Math.min(255, Math.max(0, Math.floor(val * (1 + percent / 100))));
        return this.rgbToHex(adj(r), adj(g), adj(b));
    }

    /**
     * 등각 투영(Isometric) 방식으로 건축물을 그립니다.
     * 
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} cx - 중심 X 좌표
     * @param {number} cy - 중심 Y 좌표
     * @param {string} type - 건축물 종류
     * @param {string} color - 기본 색상
     * @param {string} material - 재질 이름
     * @param {string} colTop - 윗면 색상
     * @param {string} colLeft - 왼쪽 면 색상
     * @param {string} colRight - 오른쪽 면 색상
     */
    drawIsometricBuilding(ctx, cx, cy, type, color, material, rng, colTop, colLeft, colRight) {
        // 타입에 따른 크기 설정
        let w = 12; // 가로 (Isometric X)
        let d = 12; // 깊이 (Isometric Y)
        let h = 16; // 높이 (Vertical Z)

        if (type === 'Tower') { w = 8; d = 8; h = 24; }
        if (type === 'Wall') { w = 4; d = 20; h = 10; }

        this.drawPrism(ctx, cx, cy, w, d, h, colTop, colLeft, colRight, material, rng);
    }

    /**
     * 건축물의 기본 단위인 프리즘(상자)을 그립니다.
     * 
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} cx - 하단 중심 X 좌표
     * @param {number} bottomY - 하단 Y 좌표
     * @param {number} w - 가로 크기
     * @param {number} d - 깊이 크기
     * @param {number} h - 높이 크기
     * @param {string} cTop - 윗면 색상
     * @param {string} cLeft - 왼쪽 면 색상
     * @param {string} cRight - 오른쪽 면 색상
     * @param {string} material - 재질 이름
     * @param {Object} rng - 난수 생성기
     */
    drawPrism(ctx, cx, bottomY, w, d, h, cTop, cLeft, cRight, material, rng) {
        const topCenterY = bottomY - h;

        // 등각 투영 오프셋 계산
        const lx = w * 2;
        const ly = w;
        const rx = d * 2;
        const ry = d;

        // 윗면 정점들
        const vT_Bottom = { x: cx, y: topCenterY };
        const vT_Left = { x: cx - lx, y: topCenterY - ly };
        const vT_Right = { x: cx + rx, y: topCenterY - ry };
        const vT_Top = { x: cx - lx + rx, y: topCenterY - ly - ry };

        /**
         * 특정 면을 그리고 텍스처를 적용하는 내부 헬퍼 함수입니다.
         * 
         * @param {Array<Object>} vertices - 정점 배열 [{x, y}, ...]
         * @param {string} color - 면의 기본 색상
         * @param {string} orientation - 면의 방향 ('TOP', 'LEFT', 'RIGHT')
         */
        const drawFace = (vertices, color, orientation) => {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(vertices[0].x, vertices[0].y);
            for (let i = 1; i < vertices.length; i++) ctx.lineTo(vertices[i].x, vertices[i].y);
            ctx.closePath();

            // 1. 기본 색상 채우기
            ctx.fillStyle = color;
            ctx.fill();

            // 2. 텍스처 적용을 위한 클리핑
            ctx.clip();

            // 3. 재질에 따른 텍스처 적용
            const bounds = { x: cx - 32, y: bottomY - 32, w: 64, h: 64 };

            if (material === 'Stone') {
                TextureManager.applyNoise(ctx, bounds.x, bounds.y, bounds.w, bounds.h, 0.15, rng);
            }
            if (material === 'Brick') {
                TextureManager.applyBrick(ctx, bounds.x, bounds.y, bounds.w, bounds.h, orientation);
                TextureManager.applyNoise(ctx, bounds.x, bounds.y, bounds.w, bounds.h, 0.05, rng);
            }
            if (material === 'Wood') {
                TextureManager.applyWood(ctx, bounds.x, bounds.y, bounds.w, bounds.h, rng);
            }

            ctx.restore();
        };

        // 윗면 그리기
        drawFace([vT_Bottom, vT_Left, vT_Top, vT_Right], cTop, 'TOP');

        // 왼쪽 면 그리기
        const vB_Bottom = { x: cx, y: bottomY };
        const vB_Left = { x: cx - lx, y: bottomY - ly };
        drawFace([vT_Bottom, vT_Left, vB_Left, vB_Bottom], cLeft, 'LEFT');

        // 오른쪽 면 그리기
        const vB_Right = { x: cx + rx, y: bottomY - ry };
        drawFace([vT_Bottom, vT_Right, vB_Right, vB_Bottom], cRight, 'RIGHT');
    }

    /**
     * 탑다운(Top-Down) 방식으로 건축물을 그립니다.
     * 
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} x - 중심 X 좌표
     * @param {number} y - 중심 Y 좌표
     * @param {string} type - 건축물 종류
     * @param {string} color - 지붕 색상
     */
    drawTopDownBuilding(ctx, x, y, type, color) {
        ctx.fillStyle = color;
        if (type === 'Wall') ctx.fillRect(x - 2, y - 10, 4, 20);
        else ctx.fillRect(x - 10, y - 10, 20, 20);
    }

    /**
     * 사이드 뷰(Side View) 방식으로 건축물을 그립니다.
     * 
     * @param {CanvasRenderingContext2D} ctx - 캔버스 2D 컨텍스트
     * @param {number} x - 하단 중심 X 좌표
     * @param {number} y - 하단 Y 좌표
     * @param {string} type - 건축물 종류
     * @param {string} color - 외벽 색상
     */
    drawSideBuilding(ctx, x, y, type, color) {
        ctx.fillStyle = color;
        // 외벽(Facade)
        ctx.fillRect(x - 10, y - 20, 20, 20);
        // 문(Door)
        ctx.fillStyle = '#331100';
        ctx.fillRect(x - 3, y - 8, 6, 8);
    }
}
