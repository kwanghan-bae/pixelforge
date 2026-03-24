import { HexCodec } from '../core/HexCodec.js';

/**
 * allMaskModules: 모든 하위 디렉토리의 마스크 JSON 파일을 지연 로딩(Lazy Loading) 방식으로 가져옵니다.
 * import.meta.glob을 사용하여 패턴에 일치하는 모든 파일을 동적으로 참조합니다.
 */
let allMaskModules = {};
try {
    allMaskModules = import.meta.glob('./masks/**/*.json');
} catch (e) {
    console.warn("[Masks] 이 환경에서는 import.meta.glob이 지원되지 않습니다.");
}

/**
 * buildMaskTree: 동적으로 가져온 모듈 목록을 디렉토리 구조에 맞게 트리 형태로 변환합니다.
 * @param {Object} modules - import.meta.glob으로 가져온 모듈 객체
 * @returns {Object} 계층 구조로 정리된 마스크 트리
 */
function buildMaskTree(modules) {
    const tree = {};
    if (!modules) return tree;
    for (const path in modules) {
        const parts = path.split('/');
        const filename = parts.pop().replace('.json', '');

        let current = tree;
        // 디렉토리 경로를 순회하며 트리를 생성 (./masks/ 이후부터 처리)
        for (let i = 2; i < parts.length; i++) {
            const dir = parts[i];
            if (!current[dir]) current[dir] = {};
            current = current[dir];
        }

        // 로더 함수(지연 로딩 함수)를 트리에 저장
        current[filename] = modules[path];
    }

    return tree;
}

/** @type {Object} 마스크 데이터 계층 트리 */
const maskDataTree = buildMaskTree(allMaskModules);

/**
 * loadMaskCategory: 특정 카테고리에 속한 모든 마스크를 로드합니다.
 * @param {string} category - 로드할 카테고리 (예: 'armor', 'weapons')
 * @returns {Promise<Object>} 마스크 이름과 데이터가 매핑된 객체
 */
export async function loadMaskCategory(category) {
    const categoryMap = {
        'armor': maskDataTree.armor || {},
        'weapons': maskDataTree.weapons || {},
        'items': maskDataTree.items || {},
        'nature': maskDataTree.nature || {},
        'ui': maskDataTree.ui || {},
        'vfx': maskDataTree.vfx || {},
        'creatures': maskDataTree.creatures || {},
        'terrain': maskDataTree.terrain || {},
        'building': maskDataTree.building || {},
        'props': maskDataTree.props || {}
    };

    const categoryModules = categoryMap[category];
    if (!categoryModules) {
        console.warn(`[Masks] 카테고리를 찾을 수 없습니다: ${category}`);
        return {};
    }

    const results = {};
    // 카테고리 내의 모든 모듈을 비동기적으로 로드
    for (const [path, loader] of Object.entries(categoryModules)) {
        try {
            const module = await loader();
            const maskData = module.default || module;
            results[path] = maskData;
        } catch (e) {
            console.error(`[Masks] ${path} 로드 실패:`, e);
        }
    }

    return results;
}

/**
 * [Senior Advice] loadMask: 마스크 데이터를 비동기적으로 로드하는 핵심 함수입니다.
 * 
 * 이 함수는 다음과 같은 복잡한 단계를 거쳐 데이터를 안전하게 반환합니다:
 * 1. categoryMap을 사용하여 요청된 대분류(category)에 해당하는 하위 트리 객체를 확보합니다.
 * 2. 요청된 세부 경로(category/type/name)를 조합하여 고유한 리소스 키 문자열을 생성합니다.
 * 3. 트리 객체에서 해당 키로 등록된 '지연 로딩 함수(loader)'를 찾아냅니다.
 * 4. 만약 로더가 존재한다면 await 키워드를 통해 비동기 호출을 실행하여 실제 JSON 데이터를 가져옵니다.
 * 5. 가져온 데이터에서 default 내보내기 항목을 우선적으로 추출하여 반환하며, 오류 발생 시 안전하게 null을 반환합니다.
 * 
 * @param {string} category - 갑옷, 무기 등의 대분류
 * @param {string} type - 머리, 몸통 등의 소분류
 * @param {string} name - 마스크의 실제 파일 명칭
 * @returns {Promise<Object|null>} 로드된 마스크 객체 혹은 실패 시 null
 */
export async function loadMask(category, type, name) {
    // [Senior Advice] 마스크 로딩 프로세스 시작: 카테고리별 분기 처리를 통해 로더를 식별합니다.
    const categoryMap = {
        'armor': maskDataTree.armor || {},
        'weapons': maskDataTree.weapons || {},
        'items': maskDataTree.items || {},
        'nature': maskDataTree.nature || {},
        'ui': maskDataTree.ui || {},
        'vfx': maskDataTree.vfx || {},
        'creatures': maskDataTree.creatures || {},
        'terrain': maskDataTree.terrain || {},
        'building': maskDataTree.building || {},
        'props': maskDataTree.props || {}
    };

    const categoryModules = categoryMap[category];
    if (!categoryModules) {
        console.warn(`[Masks] 카테고리를 찾을 수 없습니다: ${category}`);
        return null;
    }

    const key = `./masks/${category}/${type}/${name}.json`;
    const loader = categoryModules[key];

    if (!loader) {
        console.warn(`[Masks] 마스크를 찾을 수 없습니다: ${category}/${type}/${name}`);
        return null;
    }

    try {
        const module = await loader();
        return module.default || module;
    } catch (e) {
        console.error(`[Masks] ${key} 로드 실패:`, e);
        return null;
    }
}

/**
 * parseMask: 마스크 데이터를 픽셀 그리드(Int16Array)로 변환합니다.
 * @param {Object|string} maskData - 원본 마스크 데이터
 * @param {number} width - 너비
 * @param {number} height - 높이
 * @returns {Object} 변환된 그리드 데이터가 포함된 객체
 */
export function parseMask(maskData, width = 32, height = 32) {
    if (!maskData) return { width, height, grid: new Int16Array(width * height) };

    let target = maskData;
    if (Array.isArray(maskData) && typeof maskData[0] !== 'string') {
        target = maskData[0];
    }

    const hexString = Array.isArray(target) ? target.join('') : target;

    if (!hexString) return { width, height, grid: new Int16Array(width * height) };

    const grid = new Int16Array(width * height);
    // 2자리 16진수를 정수로 변환하여 그리드에 저장
    for (let i = 0; i < Math.min(hexString.length, width * height * 2); i += 2) {
        grid[i / 2] = parseInt(hexString.substring(i, i + 2), 16);
    }

    return { width, height, grid };
}

