import { BaseGenerator } from './BaseGenerator.js';
import { Layer } from '../core/Layer.js';
import { LightingEngine } from '../core/LightingEngine.js';
import { HexCodec } from '../core/HexCodec.js';
import { TREE_PRESETS } from '../data/TreePresets.js';

// Native acceleration
let nativeCore = null;
try {
    nativeCore = require('../../tools/mask-processor');
} catch (e) {
    // Fallback if native module is not built
}

/**
 * SEASON_THEMES: 계절별 자연 환경의 색상 테마 정보를 담고 있는 객체입니다.
 */
const SEASON_THEMES = {
    spring: { ground: "2a8e38", wood: "5d4037", leaf_pine: "2d6e32", leaf_oak: "4caf50" },
    summer: { ground: "389e48", wood: "5d4037", leaf_pine: "228b22", leaf_oak: "32cd32" },
    autumn: { ground: "d68e22", wood: "4e342e", leaf_pine: "a0522d", leaf_oak: "ff9800" },
    winter: { ground: "ddeeff", wood: "3e2723", leaf_pine: "aaddff", leaf_oak: "ffffff" }
};

/**
 * NatureGenerator: 나무, 숲 등 자연 에셋을 생성하는 제너레이터입니다.
 * 계절 및 나무 종류에 따른 절차적 생성 알고리즘을 사용합니다.
 */
export class NatureGenerator extends BaseGenerator {
    /** @type {Object} 제너레이터 메타데이터 */
    static meta = { id: 'gen_nature', name: 'generators.nature', category: 'NATURE', icon: '🌲' };

    /**
     * NatureGenerator 생성자
     * @param {PaletteManager} paletteManager - 팔레트 관리자
     * @param {MaskManager} maskManager - 마스크 관리자
     */
    constructor(paletteManager, maskManager) {
        super();
        this.paletteManager = paletteManager;
        /** @type {Object} 생성 파라미터 (나무 종류, 계절, 뷰 모드, 시드 등) */
        this.params = {
            treeType: { type: 'select', label: 'Tree Type', value: 'oak', options: [ { value: 'oak', label: 'Oak' }, { value: 'pine', label: 'Pine' }, { value: 'willow', label: 'Willow' }, { value: 'bamboo', label: 'Bamboo' }, { value: 'palm', label: 'Palm' } ] },
            season: { type: 'select', label: 'Season', value: 'summer', options: [ { value: 'spring', label: 'Spring' }, { value: 'summer', label: 'Summer' }, { value: 'autumn', label: 'Autumn' }, { value: 'winter', label: 'Winter' } ] },
            viewMode: { type: 'select', label: 'View Mode', value: 'SIDE', options: [ { value: 'SIDE', label: 'Side View' }, { value: 'TOP', label: 'Top-Down' }, { value: 'QUARTER', label: 'Quarter View' }, { value: 'ISOMETRIC', label: 'Isometric' } ] },
            seed: { label: "Seed", value: 12345, min: 1, max: 99999 }
        };
    }

    /**
     * 자연 에셋을 생성합니다.
     * @param {AssetRenderer} renderer - 렌더러
     * @param {number} _w - 너비
     * @param {number} _h - 높이
     * @param {RNG} rng - 난수 생성기
     * @param {Object} p - 생성 파라미터
     */
    async generate(renderer, _w, _h, rng, p) {
        // rng가 Math 객체일 경우 range 메서드 폴리필
        if (!rng.range) rng = { random: () => Math.random(), range: (min, max) => min + Math.floor(Math.random() * (max - min + 1)) };
        const GW = 32, GH = 32, layer = new Layer(GW, GH);
        const palette = this.paletteManager.getPalette();
        const paletteRgb = palette.map(c => HexCodec.hexToRgb(c));
        const theme = SEASON_THEMES[p.season] || SEASON_THEMES['summer'];
        const dna = JSON.parse(JSON.stringify(TREE_PRESETS[p.treeType || 'oak'] || TREE_PRESETS['oak']));

        // 뷰 모드에 따른 비율 조정
        if (p.viewMode === 'TOP') dna.trunk.height = 1;
        else if (p.viewMode === 'QUARTER') dna.trunk.scaleHeight = 0.4;
        else if (p.viewMode === 'ISOMETRIC') { dna.trunk.scaleHeight = 1.0; dna.trunk.isometricShadow = true; }

        const getIdx = (r, g, b) => HexCodec.getClosestPaletteIndex(r, g, b, paletteRgb, palette);
        const shiftIdx = (hex, p) => {
            const rgb = HexCodec.hexToRgb(hex);
            return getIdx(Math.min(255, Math.max(0, rgb.r + p)), Math.min(255, Math.max(0, rgb.g + p)), Math.min(255, Math.max(0, rgb.b + p)));
        };

        const groundColorIdx = getIdx(...Object.values(HexCodec.hexToRgb(theme.ground)));
        const trunkColors = { mid: shiftIdx(theme[dna.trunk.color] || theme.wood, 0), dark: shiftIdx(theme[dna.trunk.color] || theme.wood, -40) };
        const leafColors = { mid: shiftIdx(theme[dna.canopy.color] || theme.leaf_oak, 0), highlight: shiftIdx(theme[dna.canopy.color] || theme.leaf_oak, 50), shadow: shiftIdx(theme[dna.canopy.color] || theme.leaf_oak, -40), deep: shiftIdx(theme[dna.canopy.color] || theme.leaf_oak, -80) };

        let groundY = GH - 2;
        if (p.viewMode === 'ISOMETRIC') groundY = 24; else if (p.viewMode === 'QUARTER') groundY = 28;
        
        if (nativeCore && nativeCore.generateNatureAsset) {
            // 네이티브 가속: 지면 + 줄기 + 캐노피 통합 생성
            layer.buffer.set(nativeCore.generateNatureAsset(
                Buffer.from(layer.buffer), 
                GW, GH, 
                (p.viewMode !== 'ISOMETRIC' && p.viewMode !== 'QUARTER') ? groundY : 0, 
                groundColorIdx,
                GW/2, groundY,
                {
                    style: dna.trunk.style,
                    width: dna.trunk.width || 1,
                    height: dna.trunk.height || 0,
                    scaleHeight: dna.trunk.scaleHeight || 1,
                    taper: !!dna.trunk.taper,
                    countMin: dna.trunk.count ? dna.trunk.count.min : 1,
                    countMax: dna.trunk.count ? dna.trunk.count.max : 1,
                    segmented: !!dna.trunk.segmented,
                    segmentHeight: dna.trunk.segmentHeight || 1,
                    curve: dna.trunk.curve || 0,
                    texture: dna.trunk.texture || "normal"
                },
                trunkColors.mid, trunkColors.dark,
                {
                    style: dna.canopy.style
                },
                leafColors.mid, leafColors.highlight, leafColors.shadow, leafColors.deep,
                p.seed || 12345
            ));
        } else {
            // JS 폴백
            if (p.viewMode !== 'ISOMETRIC' && p.viewMode !== 'QUARTER') {
                for (let x = 0; x < GW; x++) {
                    const noise = (Math.sin(x * 0.5) + rng.random()) > 1 ? 1 : 0;
                    for (let y = groundY - noise; y < GH; y++) layer.setPixel(x, y, groundColorIdx);
                }
            }

            const tip = this.drawTrunk(layer, GW/2, groundY, dna.trunk, trunkColors, rng);
            this.drawCanopy(layer, tip.x, tip.y, dna.canopy, leafColors, rng);
        }
        
        renderer.putImageData(HexCodec.indicesToImageData(layer.buffer, GW, palette));
    }

    /**
     * 나무 줄기를 그립니다.
     * @param {Layer} layer - 대상 레이어
     * @param {number} rootX - 뿌리 x 위치
     * @param {number} rootY - 뿌리 y 위치
     * @param {Object} data - 줄기 유전 데이터
     * @param {Object} palette - 줄기용 색상 팔레트
     * @param {RNG} rng - 난수 생성기
     * @returns {Object} 줄기의 끝점(tip) 좌표
     */
    drawTrunk(layer, rootX, rootY, data, palette, rng) {
        if (data.style === 'multiStem') {
            const count = rng.range(data.count.min, data.count.max), spacing = 3, startX = rootX - ((count-1)*spacing)/2, height = 20 + rng.random()*5;
            let tip = { x: rootX, y: rootY - height };
            for (let i = 0; i < count; i++) {
                const sx = Math.floor(startX + i * spacing + (rng.random() - 0.5)), sh = height - (Math.abs(i - count/2)*2) + rng.random()*3;
                for (let y = 0; y < sh; y++) {
                    const py = rootY - y, col = (data.segmented && (y % data.segmentHeight === 0)) ? palette.dark : palette.mid;
                    layer.setPixel(sx, py, col); if (data.width > 1) layer.setPixel(sx+1, py, col);
                }
                if (i === Math.floor(count/2)) tip = { x: sx, y: rootY - sh };
            }
            return tip;
        } else if (data.style === 'curved') {
            const h = 18 + rng.random()*4, cs = data.curve || 5, dir = rng.random() > 0.5 ? 1 : -1;
            for (let y = 0; y < h; y++) {
                const px = Math.floor(rootX + Math.pow(y/h, 2) * cs * dir), py = rootY - y;
                const col = (data.texture === 'rough' && rng.random() > 0.7) ? palette.dark : palette.mid;
                layer.setPixel(px, py, col); layer.setPixel(px+1, py, col);
            }
            return { x: Math.floor(rootX + cs * dir), y: rootY - h };
        } else {
            const h = Math.max(1, (data.height || 14 + rng.random()*6) * (data.scaleHeight || 1));
            let cx = rootX;
            for (let y = 0; y < h; y++) {
                if (data.style === 'wobbly') cx += (rng.random()-0.5)*1.5;
                const py = rootY - y, cw = data.taper ? Math.max(1, data.width * (1 - (y/h)*0.7)) : data.width;
                for (let x = Math.floor(cx - cw/2); x < Math.ceil(cx + cw/2); x++) layer.setPixel(x, py, (x === Math.floor(cx - cw/2)) ? palette.dark : palette.mid);
            }
            return { x: cx, y: rootY - h };
        }
    }

    /**
     * 나무의 캐노피(나뭇잎 뭉치)를 그립니다.
     * @param {Layer} layer - 대상 레이어
     * @param {number} tx - 시작 x 위치 (줄기 끝점)
     * @param {number} ty - 시작 y 위치 (줄기 끝점)
     * @param {Object} data - 캐노피 유전 데이터
     * @param {Object} palette - 캐노피용 색상 팔레트
     * @param {RNG} rng - 난수 생성기
     */
    drawCanopy(layer, tx, ty, data, palette, rng) {
        if (data.style === 'starBurst') {
            const lc = 5 + Math.floor(rng.random()*3);
            for (let i = 0; i < lc; i++) {
                const angle = Math.PI + (Math.PI/lc)*i + (rng.random()-0.5)*0.5, length = 8 + rng.random()*4;
                for (let r = 0; r < length; r++) {
                    const px = Math.floor(tx + Math.cos(angle)*r), py = Math.floor(ty + Math.sin(angle)*r + Math.pow(r/length, 2)*5);
                    if (px >= 0 && px < 32 && py >= 0 && py < 32) { layer.setPixel(px, py, palette.mid); if (r < length/2) layer.setPixel(px, py+1, palette.shadow); }
                }
            }
        } else if (data.style === 'triangleLayered') {
            for (let l = 0; l < 3; l++) {
                const ly = ty + (l*4), w = 3 + l*2;
                for (let y = 0; y < 3; y++) for (let x = -w+y; x <= w-y; x++) {
                    const px = Math.floor(tx+x), py = Math.floor(ly+y), ny = y/3;
                    if (px >= 0 && px < 32 && py >= 0 && py < 32) layer.setPixel(px, py, ny < 0.25 ? palette.highlight : (ny > 0.75 ? palette.deep : palette.mid));
                }
            }
        } else {
            const r = 6 + rng.random()*2;
            for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x*x + y*y <= r*r) {
                const px = Math.floor(tx+x), py = Math.floor(ty+y), ny = (y+r)/(r*2);
                if (px >= 0 && px < 32 && py >= 0 && py < 32) layer.setPixel(px, py, ny < 0.2 ? palette.highlight : (ny > 0.8 ? palette.deep : (ny > 0.6 ? palette.shadow : palette.mid)));
            }
        }
    }
}
