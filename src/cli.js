import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';
import { writePng } from './utils/PngEncoder.js';
import { RNG } from './utils/RNG.js';
import { EasternPalette as EasternPremiumPalette } from './core/EasternPalette.js';
import { PaletteManager } from './core/PaletteManager.js';
import { PropsGenerator } from './generators/PropsGenerator.js';
import { TerrainGenerator } from './generators/TerrainGenerator.js';
import { NatureGenerator } from './generators/NatureGenerator.js';
import { BuildingGenerator } from './generators/BuildingGenerator.js';
import { EquipmentGenerator } from './generators/EquipmentGenerator.js';
import { CreatureGenerator } from './generators/CreatureGenerator.js';
import { VFXGenerator } from './generators/VFXGenerator.js';
import { ArmorGenerator } from './generators/ArmorGenerator.js';
import { WeaponGenerator } from './generators/WeaponGenerator.js';
import { UIGenerator } from './generators/UIGenerator.js';
import { CharacterGenerator } from './generators/CharacterGenerator.js';
import { maskManager } from './core/MaskManager.js';

/**
 * NodeRenderer: Node.js 환경에서 캔버스 없이 이미지 데이터를 처리하고 파일로 저장하는 렌더러입니다.
 */
class NodeRenderer {
    /**
     * NodeRenderer 생성자
     * @param {number} width - 캔버스 너비
     * @param {number} height - 캔버스 높이
     */
    constructor(width, height) {
        this.width = width;
        this.height = height;
        /** @type {Buffer} RGBA 픽셀 데이터를 담는 버퍼 */
        this.buffer = Buffer.alloc(width * height * 4);
    }

    /**
     * 버퍼를 초기화(투명하게 설정)합니다.
     */
    clear() {
        this.buffer.fill(0);
    }

    /**
     * 특정 좌표에 픽셀을 그립니다.
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {string} hexColor - 16진수 색상 코드
     */
    drawPixel(x, y, hexColor) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
        let hex = hexColor.startsWith('#') ? hexColor.slice(1) : hexColor;
        if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
        const r = Number.parseInt(hex.substring(0, 2), 16),
              g = Number.parseInt(hex.substring(2, 4), 16),
              b = Number.parseInt(hex.substring(4, 6), 16);
        const idx = (y * this.width + x) * 4;
        this.buffer[idx] = r;
        this.buffer[idx + 1] = g;
        this.buffer[idx + 2] = b;
        this.buffer[idx + 3] = 255;
    }

    /**
     * 현재 버퍼의 내용을 PNG 파일로 저장합니다.
     * @param {string} filepath - 저장할 경로
     */
    save(filepath) {
        writePng(this.width, this.height, this.buffer, filepath);
    }

    /**
     * 이미지 데이터를 버퍼에 직접 복사합니다.
     * @param {Object} data - ImageData와 유사한 객체
     */
    putImageData(data) {
        for (let i = 0; i < data.data.length; i++) {
            this.buffer[i] = data.data[i];
        }
    }

    /**
     * 생성된 이미지의 품질 및 통계를 분석합니다. (비투명 픽셀 수, 크기, 해시 등)
     * @returns {Object} 분석 결과 객체
     */
    audit() {
        let stats = { nonTransparent: 0, minX: this.width, maxX: 0, minY: this.height, maxY: 0 };
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const idx = (y * this.width + x) * 4;
                if (this.buffer[idx + 3] === 0) continue;
                stats.nonTransparent++;
                if (x < stats.minX) stats.minX = x; if (x > stats.maxX) stats.maxX = x;
                if (y < stats.minY) stats.minY = y; if (y > stats.maxY) stats.maxY = y;
            }
        }
        stats.width = stats.maxX - stats.minX;
        stats.height = stats.maxY - stats.minY;
        stats.hash = createHash('sha256').update(this.buffer).digest('hex').substring(0, 16);
        return stats;
    }

    /** [canvas] BuildingGenerator 등 Canvas 2D API를 사용하는 제너레이터 호환용 스텁 */
    get canvas() {
        const self = this;
        return {
            width: self.width,
            height: self.height,
            getContext: (type) => {
                if (type === '2d') {
                    return {
                        canvas: { width: self.width, height: self.height },
                        getImageData: (x, y, w, h) => ({ data: self.buffer, width: w, height: h }),
                        putImageData: (imgData) => self.putImageData(imgData),
                        clearRect: () => {},
                        fillRect: (x, y, w, h) => {
                            // fillRect 최소 구현: 현재 fillStyle 색상으로 픽셀 채우기
                            for (let py = Math.max(0, y); py < Math.min(self.height, y + h); py++) {
                                for (let px = Math.max(0, x); px < Math.min(self.width, x + w); px++) {
                                    const idx = (py * self.width + px) * 4;
                                    self.buffer[idx] = self._fillR || 128;
                                    self.buffer[idx + 1] = self._fillG || 128;
                                    self.buffer[idx + 2] = self._fillB || 128;
                                    self.buffer[idx + 3] = 255;
                                }
                            }
                        },
                        set fillStyle(color) {
                            if (typeof color === 'string' && color.startsWith('#')) {
                                const hex = color.slice(1);
                                self._fillR = Number.parseInt(hex.substring(0, 2), 16);
                                self._fillG = Number.parseInt(hex.substring(2, 4), 16);
                                self._fillB = Number.parseInt(hex.substring(4, 6), 16);
                            }
                        },
                        get fillStyle() { return `#${(self._fillR || 0).toString(16).padStart(2,'0')}${(self._fillG || 0).toString(16).padStart(2,'0')}${(self._fillB || 0).toString(16).padStart(2,'0')}`; },
                        save: () => {},
                        restore: () => {},
                        beginPath: () => {},
                        moveTo: () => {},
                        lineTo: () => {},
                        closePath: () => {},
                        fill: () => {},
                        stroke: () => {},
                        clip: () => {},
                        translate: () => {},
                        scale: () => {},
                        setTransform: () => {},
                        resetTransform: () => {},
                        set imageSmoothingEnabled(v) {},
                        drawImage: () => {}
                    };
                }
                return null;
            },
            toDataURL: () => ''
        };
    }

    /** [ctx] canvas.getContext('2d') 단축 접근자 */
    get ctx() {
        return this.canvas.getContext('2d');
    }
}

/**
 * parseArgs: 커맨드라인 인자를 파싱하여 설정 객체를 반환합니다.
 * @param {string[]} args - process.argv 배열
 * @returns {Object} 파싱된 설정 정보
 */
function parseArgs(args) {
    const getArg = (name, def) => {
        const f = args.find(a => a.startsWith(`--${name}=`));
        if (f) return f.split('=')[1];
        const i = args.indexOf(`--${name}`);
        return (i !== -1 && i < args.length - 1) ? args[i + 1] : def;
    };
    return {
        outDir: getArg('out', './output'),
        count: Number.parseInt(getArg('count', '10')),
        type: getArg('type', 'all'),
        useManifest: args.includes('--manifest'),
        width: Number.parseInt(getArg('width', '64')),
        height: Number.parseInt(getArg('height', '64')),
        seed: getArg('seed', undefined)
    };
}

/**
 * setupGenerators: 모든 제너레이터를 인스턴스화하고 매핑 정보를 반환합니다.
 * @param {PaletteManager} pm - 팔레트 관리자
 * @returns {Object} 제너레이터 목록 및 맵
 */
function setupGenerators(pm) {
    const gens = [
        new WeaponGenerator(pm), new PropsGenerator(pm), new TerrainGenerator(pm),
        new BuildingGenerator(pm), new EquipmentGenerator(pm), new ArmorGenerator(pm),
        new NatureGenerator(pm), new VFXGenerator(pm), new CreatureGenerator(pm),
        new UIGenerator(pm), new CharacterGenerator(pm)
    ];
    const map = {};
    gens.forEach(g => {
        // 클래스명에서 키 추출: WeaponGenerator → weapon, BuildingGenerator → building
        const className = g.constructor.name.replace('Generator', '').toLowerCase();
        map[className] = g;
        // getName()에서도 키 추출 (generators.weapon → weapon)
        const nameKey = (g.getName?.() || '').replace('generators.', '');
        if (nameKey && nameKey !== className) map[nameKey] = g;
        // 별칭 등록
        if (className === 'props') map['item'] = g;
        if (className === 'equipment') map['armor'] = g;
    });
    return { gens, map };
}

/**
 * runManifestMode: 매니페스트 파일에 정의된 목록에 따라 에셋을 생성합니다.
 */
async function runManifestMode(config, genMap, auditResults) {
    const manifestPath = './src/data/asset_manifest.json';
    if (!fs.existsSync(manifestPath)) throw new Error("매니페스트 파일을 찾을 수 없습니다!");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    const targets = (config.type === 'all' ? manifest : manifest.filter(i => i.type === config.type)).slice(0, config.count);

    for (const item of targets) {
        const gen = genMap[item.type];
        if (!gen) continue;
        const typeDir = path.join(config.outDir, item.type);
        if (!fs.existsSync(typeDir)) fs.mkdirSync(typeDir, { recursive: true });
        const renderer = new NodeRenderer(config.width, config.height);
        const seed = item.id.length;
        await gen.generate(renderer, config.width, config.height, new RNG(seed), { seed });
        renderer.save(path.join(typeDir, `${item.id}_${(item.name.eng || item.name.kor).replace(/[^a-zA-Z0-9]/g, '_')}.png`));
        auditResults.push({ ...renderer.audit(), id: item.id, type: item.type });
        process.stdout.write(`+`);
    }
}

/**
 * runRandomMode: 임의의 시드 값을 사용하여 에셋을 무작위로 생성합니다.
 */
async function runRandomMode(config, generators, auditResults, genMap) {
    /** @type {Array} 실행 대상 [typeName, generator] 쌍 */
    const targets = [];
    if (config.type === 'all') {
        for (const gen of generators) {
            const key = gen.getName().replace('generators.', '');
            targets.push([key, gen]);
        }
    } else {
        // genMap에서 직접 조회 (weapon, building 등 CLI 타입명으로)
        const gen = genMap[config.type];
        if (gen) targets.push([config.type, gen]);
    }

    for (const [typeName, gen] of targets) {
        const typeDir = path.join(config.outDir, typeName);
        if (!fs.existsSync(typeDir)) fs.mkdirSync(typeDir, { recursive: true });
        for (let i = 0; i < config.count; i++) {
            const renderer = new NodeRenderer(config.width, config.height);
            const seed = config.seed ? Number.parseInt(config.seed) : i;
            await gen.generate(renderer, config.width, config.height, new RNG(seed), { seed });
            renderer.save(path.join(typeDir, `asset_${i}.png`));
            auditResults.push({ ...renderer.audit(), id: i, type: typeName });
            process.stdout.write(`.`);
        }
    }
}

/**
 * main: CLI 애플리케이션의 메인 엔트리 포인트입니다.
 */
async function main() {
    const config = parseArgs(process.argv.slice(2));
    if (fs.existsSync(config.outDir)) fs.rmSync(config.outDir, { recursive: true, force: true });
    fs.mkdirSync(config.outDir, { recursive: true });

    const pm = new PaletteManager();
    pm.registerPreset('EASTERN', EasternPremiumPalette);
    pm.setPalette('EASTERN');
    await maskManager.loadAll();

    const { gens, map } = setupGenerators(pm);
    const auditResults = [];

    if (config.useManifest) {
        await runManifestMode(config, map, auditResults);
    } else {
        await runRandomMode(config, gens, auditResults, map);
    }

    fs.writeFileSync(path.join(config.outDir, 'audit_report.json'), JSON.stringify(auditResults, null, 2));
    console.log("\n모든 작업이 완료되었습니다.");
}

main().catch(console.error);
