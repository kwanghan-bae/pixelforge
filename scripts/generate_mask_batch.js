
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/** 현재 실행 중인 파일이 위치한 디렉토리 경로를 가져옵니다. */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
/** 생성된 마스크 파일들이 저장될 루트 디렉토리 경로를 설정합니다. */
const ROOT_DIR = path.join(__dirname, '..', 'src', 'data', 'masks');

/**
 * 마스크 데이터를 생성하고 관리하기 위한 그리드 클래스입니다.
 * 2차원 배열 형태로 픽셀 데이터를 저장하며 사각형, 원 그리기 등의 편의 메서드를 제공합니다.
 */
class MaskGrid {
    /**
     * @param {number} w - 그리드 너비
     * @param {number} h - 그리드 높이
     */
    constructor(w, h) {
        /** 그리드 너비 */
        this.width = w;
        /** 그리드 높이 */
        this.height = h;
        /** 픽셀 값을 저장하는 2차원 배열입니다. 0으로 초기화됩니다. */
        this.data = Array(h).fill().map(() => Array(w).fill(0));
    }

    /**
     * 특정 좌표의 픽셀 값을 설정합니다. 좌표가 범위를 벗어나면 무시합니다.
     * @param {number} x - x 좌표
     * @param {number} y - y 좌표
     * @param {number} val - 설정할 픽셀 값 (0-99)
     */
    set(x, y, val) {
        x = Math.floor(x);
        y = Math.floor(y);
        if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
            this.data[y][x] = val;
        }
    }

    /**
     * 그리드에 지정된 값으로 채워진 사각형을 그립니다.
     * @param {number} x - 시작 x 좌표
     * @param {number} y - 시작 y 좌표
     * @param {number} w - 사각형 너비
     * @param {number} h - 사각형 높이
     * @param {number} val - 채울 값
     */
    drawRect(x, y, w, h, val) {
        for (let dy = 0; dy < h; dy++) {
            for (let dx = 0; dx < w; dx++) {
                this.set(x + dx, y + dy, val);
            }
        }
    }

    /**
     * 그리드에 지정된 값으로 채워진 원을 그립니다.
     * @param {number} cx - 원의 중심 x 좌표
     * @param {number} cy - 원의 중심 y 좌표
     * @param {number} r - 원의 반지름
     * @param {number} val - 채울 값
     */
    drawCircle(cx, cy, r, val) {
        for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
            for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
                if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) this.set(x, y, val);
            }
        }
    }

    /**
     * 그리드 데이터를 시스템 마스크 형식(2자리 숫자 문자열의 1차원 배열)으로 변환합니다.
     * @returns {string[]} 마스크 형식의 문자열 배열
     */
    toJSON() {
        return this.data.map(row => row.map(v => v.toString().padStart(2, '0')).join(''));
    }
}

// === HIGH VARIANCE GENERATORS ===

/**
 * 방어구 몸통(갑옷) 마스크를 생성합니다. 역삼각형 구조와 흉부 패턴, 어깨 비대칭 등을 구현합니다.
 * @param {number} i - 생성 인덱스 (난수 시드 대용)
 * @param {string} style - 갑옷 스타일 ('taper', 'box')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeBody(i, style) {
    const grid = new MaskGrid(32, 32);
    // 스타일 선택: taper(역삼각형), box(직사각형)
    const isTaper = style === 'taper';

    const wTop = 10 + Math.floor(Math.random() * 8); // 어깨 너비: 10-18
    const wBot = isTaper ? 8 + Math.floor(Math.random() * 4) : wTop; // 허리 너비
    const h = 12 + Math.floor(Math.random() * 6); // 높이
    const yStart = 10;

    // 몸통 생성 (선형 보간을 통한 사다리꼴 형태 구현)
    for (let y = 0; y < h; y++) {
        const progress = y / h;
        const currentW = wTop + (wBot - wTop) * progress;
        const cx = 16;
        grid.drawRect(cx - currentW / 2, yStart + y, currentW, 1, 2);
    }

    // 어깨 보호구 생성
    const shoulderSize = 3 + Math.floor(Math.random() * 4);
    const shoulderType = i % 3; // 인덱스에 기반한 고정 타입 결정

    const drawShoulder = (ox, oy) => {
        if (shoulderType === 0) grid.drawRect(ox - shoulderSize / 2, oy, shoulderSize, shoulderSize, 3);
        else if (shoulderType === 1) grid.drawCircle(ox, oy + shoulderSize / 2, shoulderSize / 2, 3);
        else { // 가시 형태 어깨
            for (let s = 0; s < shoulderSize; s++) {
                grid.drawRect(ox - s, oy + shoulderSize - s, s * 2, 1, 3);
            }
        }
    };

    drawShoulder(16 - wTop / 2, yStart);
    drawShoulder(16 + wTop / 2, yStart);

    // 흉부 상세 디자인 (보석 또는 벨트)
    if (i % 2 === 0) {
        grid.drawCircle(16, yStart + 4, 2, 4); // 중앙 보석
    } else {
        for (let k = 0; k < h; k++) grid.set(16 - wTop / 2 + k, yStart + k, 4); // 교차 벨트
    }

    return grid;
}

/**
 * 동양식 투구(조선 시대 등) 마스크를 생성합니다. 원뿔형, 벙거지형, 돔형 등 다양한 스타일을 지원합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 투구 스타일 ('conical', 'kettle', 'dome')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeEasternHelmet(i, style) {
    const grid = new MaskGrid(32, 32);
    let type = 2; // 기본값: 돔형
    if (style === 'conical') type = 0;
    else if (style === 'kettle') type = 1;

    const w = 12 + (i % 6);
    const h = 8 + (i % 4);

    if (type === 0) { // 원뿔형 (첨주 스타일)
        for (let y = 0; y < h; y++) {
            const rowW = w * (1 - y / h);
            grid.drawRect(16 - rowW / 2, 20 - y, rowW, 1, 2);
        }
        grid.drawRect(15, 20 - h - 2, 2, 3, 4); // 투구 꼭대기 장식
    } else if (type === 1) { // 벙거지형 (챙이 있는 스타일)
        for (let y = 0; y < h; y++) {
            const rowW = w * Math.cos((y / h) * 1.2);
            grid.drawRect(16 - rowW / 2, 20 - y, rowW, 1, 2);
        }
        grid.drawRect(16 - w, 20, w * 2, 1, 3); // 챙(Brim)
    } else { // 일반 돔형
        for (let y = 0; y < h; y++) {
            const rowW = w * Math.sin(Math.acos(y / h));
            grid.drawRect(16 - rowW / 2, 20 - y, rowW, 1, 2);
        }
    }
    grid.drawRect(16 - w / 2, 21, w, 4, 1); // 목 가리개 (두정갑 스타일)
    return grid;
}

/**
 * 벽면 마스크를 생성합니다. 스타일별로 벽돌 패턴, 목조 프레임 등을 적용합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 벽 스타일 ('brick', 'timber')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeWall(i, style) {
    const grid = new MaskGrid(32, 32);
    grid.drawRect(0, 0, 32, 32, 2); // 기본 바탕 벽면

    if (style === 'brick') { // 벽돌 패턴
        for (let y = 0; y < 32; y += 4) {
            grid.drawRect(0, y, 32, 1, 1); // 가로 줄눈
            const offset = (y % 8 === 0) ? 0 : 4;
            for (let x = offset; x < 32; x += 8) grid.drawRect(x, y, 1, 4, 1); // 세로 줄눈
        }
    } else if (style === 'timber') { // 목조 프레임
        grid.drawRect(0, 0, 4, 32, 3); // 왼쪽 기둥
        grid.drawRect(28, 0, 4, 32, 3); // 오른쪽 기둥
        grid.drawRect(0, 0, 32, 4, 3); // 상단 대들보
        grid.drawRect(0, 28, 32, 4, 3); // 하단 보
        if (i % 2 === 0) { // 가새(Bracing) 추가
            for (let k = 0; k < 32; k++) { grid.set(k, k, 3); grid.set(31 - k, k, 3); }
        }
    }

    // 창문 레이어 추가
    if (i % 3 !== 0) {
        const wx = 8 + (i % 10);
        const wy = 8 + (i % 10);
        grid.drawRect(wx, wy, 8, 8, 0); // 창문 구멍
        grid.drawRect(wx + 3, wy, 2, 8, 4); // 창살 세로
        grid.drawRect(wx, wy + 3, 8, 2, 4); // 창살 가로
    }
    return grid;
}

/**
 * 지붕 마스크를 생성합니다. 스타일별로 볼록하거나 오목한(한옥 스타일) 곡선을 구현합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 지붕 스타일 ('convex', 'concave')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeRoof(i, style) {
    const grid = new MaskGrid(32, 32);
    const w = 24 + (i % 8);
    const h = 8 + (i % 6);
    // 스타일별 곡률 설정 (concave는 한옥의 처마 곡선)
    const curveValue = style === 'concave' ? -2.0 : 2.0;

    for (let y = 0; y < h; y++) {
        const progress = y / h;
        const nonlinear = progress + (curveValue * (progress * (1 - progress)));
        const rowW = w * (1.0 - nonlinear);
        grid.drawRect(16 - rowW / 2, 28 - y, rowW, 1, 2);
    }
    return grid;
}

/**
 * 유기적인 형태의 생명체 몸통 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일 ('blob' 등)
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeCreatureBody(i, style) {
    const grid = new MaskGrid(32, 32);
    const numBlobs = 2 + (i % 4);
    // 스타일 파라미터 활용 (추후 확장성 고려)
    const seed = style === 'blob' ? i : i * 2;

    for (let b = 0; b < numBlobs; b++) {
        const r = 4 + ( (seed + b) % 6);
        const cx = 16 + (((seed * b) % 25) - 12);
        const cy = 16 + (((seed + b * 7) % 25) - 12);
        grid.drawCircle(cx, cy, r, 2);
    }

    if (i % 2 === 0) { // 눈 추가
        grid.set(12, 12, 3);
        grid.set(20, 12, 3);
    }
    return grid;
}

/**
 * 폴암 무기인 '당파(삼지창)' 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeDangpa(i, style) {
    const grid = new MaskGrid(32, 32);
    grid.drawRect(15, 12, 2, 20, 2); // 자루
    const midLen = 10 + (i % 6);
    grid.drawRect(15, 12 - midLen, 2, midLen, 3); // 중앙 날

    const spread = 5 + (i % 4);
    const sideLen = Math.max(3, midLen * 0.7);
    const isCurved = style === 'dangpa';

    for (let y = 0; y < sideLen; y++) {
        const progress = y / sideLen;
        const curveX = isCurved ? Math.sin(progress * Math.PI) * 2 : 0;
        grid.set(15 - spread - curveX, 12 - y, 3); // 왼쪽 날
        grid.set(16 + spread + curveX, 12 - y, 3); // 오른쪽 날
    }
    grid.drawRect(15 - spread, 12, spread * 2 + 2, 1, 3); // 가로 연결부
    return grid;
}

/**
 * 곡선형 도검인 '환도' 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeHwando(i, style) {
    const grid = new MaskGrid(32, 32);
    const len = 20 + (i % 8);
    const handleLen = 6;
    const isHwando = style === 'hwando';

    grid.drawRect(15, 30 - handleLen, 2, handleLen, 2); // 손잡이
    grid.drawCircle(16, 30 - handleLen, 3, 4); // 코등이

    const curvature = isHwando ? 5 + (i % 5) : 2;
    for (let y = 0; y < len; y++) {
        const progress = y / len;
        const curveX = curvature * (progress * progress);
        const bx = 16 + curveX;
        const by = 30 - handleLen - y;
        grid.set(bx, by, 3); // 날
        grid.set(bx + 1, by, 1); // 칼등
    }
    return grid;
}

/**
 * 직선형 양날검인 '지안(Jian)' 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeJian(i, style) {
    const grid = new MaskGrid(32, 32);
    const len = 20 + (i % 6);
    const handleLen = 6;
    // 스타일별 가드 너비 결정
    const guardW = style === 'jian' ? 8 : 6;

    grid.drawRect(15, 30 - handleLen, 2, handleLen, 2); // 자루
    grid.drawRect(16 - guardW / 2, 30 - handleLen, guardW, 1, 3); // 가드

    for (let y = 0; y < len; y++) {
        const w = (y > len - 4) ? 2 : 4;
        grid.drawRect(16 - w / 2, 30 - handleLen - y, w, 1, 3); // 칼날
        grid.set(15, 30 - handleLen - y, 4); // 혈조(Blood groove)
        grid.set(16, 30 - handleLen - y, 4);
    }
    return grid;
}

/**
 * 무거운 달 모양 칼날을 가진 '관도' 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeGuanDao(i, style) {
    const grid = new MaskGrid(32, 32);
    grid.drawRect(15, 10, 2, 22, 2); // 긴 자루
    grid.drawCircle(16, 30, 2, 3); // 추(Counterweight)

    const bladeH = 12 + (i % 4);
    const bladeW = style === 'guandao' ? 8 + (i % 4) : 6;

    for (let y = 0; y < bladeH; y++) {
        const progress = y / bladeH;
        const curveBack = Math.sin(progress * Math.PI) * (bladeW * 0.3);
        const curveEdge = Math.sin(progress * Math.PI) * bladeW;
        const yPos = 10 - y;
        const startX = 16 - curveBack;
        const endX = 16 + curveEdge;
        for (let x = Math.floor(startX); x <= Math.floor(endX); x++) grid.set(x, yPos, 3);
        if (y === Math.floor(bladeH / 3)) grid.set(startX - 1, yPos, 4); // 뒷가시
    }
    return grid;
}

/**
 * 날카로운 곡선과 외날을 가진 '카타나' 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeKatana(i, style) {
    const grid = new MaskGrid(32, 32);
    const len = 22 + (i % 6);
    const handleLen = 7;
    // 스타일별 곡률 강도 조절
    const baseCurve = style === 'katana' ? 6 : 4;

    grid.drawRect(15, 30 - handleLen, 2, handleLen, 2); // 긴 손잡이
    grid.drawCircle(16, 30 - handleLen, 2, 4); // 코등이

    const curvature = baseCurve + (i % 3);
    for (let y = 0; y < len; y++) {
        const progress = y / len;
        const curveX = curvature * (progress * progress);
        const bx = 16 + curveX;
        const by = 30 - handleLen - y;
        grid.set(bx, by, 3); // 날
        grid.set(bx + 1, by, 1); // 칼등
    }
    return grid;
}

/**
 * 직선형 창과 횡단 막대 옵션이 있는 '야리' 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeYari(i, style) {
    const grid = new MaskGrid(32, 32);
    grid.drawRect(15, 8, 2, 24, 2); // 창대
    const headLen = 8 + (i % 4);
    grid.drawRect(15, 8 - headLen, 2, headLen, 3); // 창날

    if (style === 'yari' && i % 2 === 0) { // 십자형 야리 옵션
        const barW = 6;
        grid.drawRect(16 - barW / 2, 8, barW, 2, 3); // 가로 날
        grid.set(16 - barW / 2, 7, 3); grid.set(16 + barW / 2, 7, 3); // 위쪽 가시
    }
    return grid;
}

/**
 * 일본식 투구인 '카부토' 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 스타일
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeKabuto(i, style) {
    const grid = new MaskGrid(32, 32);
    const w = 12 + (i % 4);
    const h = 6 + (i % 3);
    // 스타일 기반 장식 타입 (추후 확장)
    const crestType = style === 'standard' ? i % 2 : 0;

    for (let y = 0; y < h; y++) {
        const rowW = w * Math.sin(Math.acos(y / h));
        grid.drawRect(16 - rowW / 2, 20 - y, rowW, 1, 2); // 투구 몸체(Hachi)
    }

    for (let l = 1; l <= 3; l++) { // 목 가리개(Shikoro)
        const lw = w + l * 2;
        grid.drawRect(16 - lw / 2, 20 + l, lw, 1, 3);
        grid.set(16 - lw / 2, 20 + l - 1, 4); grid.set(16 + lw / 2 - 1, 20 + l - 1, 4); // 귀 가리개(Fukigaeshi)
    }

    if (crestType === 0) { // V자형 장식
        grid.set(15, 20 - h, 4); grid.set(14, 20 - h - 1, 4); grid.set(16, 20 - h - 1, 4);
    } else { // 원형 장식
        grid.drawCircle(16, 20 - h - 2, 2, 4);
    }
    return grid;
}

/**
 * 동양 스타일의 UI 프레임 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 프레임 스타일 ('bamboo', 'lattice', 'cloud')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeEasternFrame(i, style) {
    const grid = new MaskGrid(32, 32);
    const borderW = 2 + (i % 2);

    grid.drawRect(0, 0, 32, borderW, 3); // 상단
    grid.drawRect(0, 32 - borderW, 32, borderW, 3); // 하단
    grid.drawRect(0, 0, borderW, 32, 3); // 좌측
    grid.drawRect(32 - borderW, 0, borderW, 32, 3); // 우측

    if (style === 'bamboo') { // 대나무 마디
        for (let k = 4; k < 32; k += 6) {
            grid.drawRect(0, k, borderW + 1, 1, 4); grid.drawRect(32 - borderW - 1, k, borderW + 1, 1, 4);
            grid.drawRect(k, 0, 1, borderW + 1, 4); grid.drawRect(k, 32 - borderW - 1, 1, borderW + 1, 4);
        }
    } else if (style === 'lattice') { // 창살 문양
        const cornerSize = 6;
        grid.drawRect(borderW, borderW + cornerSize / 2, cornerSize, 1, 2);
        grid.drawRect(borderW + cornerSize / 2, borderW, 1, cornerSize, 2);
        grid.drawRect(32 - borderW - cornerSize, borderW + cornerSize / 2, cornerSize, 1, 2);
    } else if (style === 'cloud') { // 구름 문양(모서리 둥글게)
        grid.drawCircle(borderW, borderW, 3, 2); grid.drawCircle(32 - borderW, borderW, 3, 2);
        grid.drawCircle(borderW, 32 - borderW, 3, 2); grid.drawCircle(32 - borderW, 32 - borderW, 3, 2);
    }
    return grid;
}

/**
 * 동양풍 아이템(스크롤, 약병, 부채 등) 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 아이템 스타일 ('scroll', 'potion', 'fan')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeItem(i, style) {
    const grid = new MaskGrid(32, 32);
    if (style === 'scroll') { // 비급서(두루마리)
        grid.drawRect(7, 4, 18, 24, 2); // 종이
        grid.drawRect(7, 4, 18, 2, 3); grid.drawRect(7, 26, 18, 2, 3); // 축
        for (let l = 8; l < 20; l += 2) grid.set(16, l, 4); // 문자열
    } else if (style === 'potion') { // 영약 호리병
        grid.drawCircle(16, 22, 6, 2); grid.drawCircle(16, 14, 4, 2); // 몸체
        grid.drawRect(15, 8, 2, 2, 3); // 마개
        grid.set(18, 20, 4); // 광택
    } else if (style === 'fan') { // 접부채
        for (let y = 0; y < 16; y++) grid.drawRect(16 - y, 20 - y, y * 2, 1, 2);
        grid.set(16, 22, 3); // 중심축
    }
    return grid;
}

/**
 * 동양풍 환경 요소(소나무, 대나무, 수석 등) 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 자연물 스타일 ('pine', 'bamboo', 'rock')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeNature(i, style) {
    const grid = new MaskGrid(32, 32);
    if (style === 'pine') { // 소나무
        grid.drawRect(15, 16, 2, 16, 3); // 줄기
        for (let c = 0; c < 5; c++) grid.drawCircle(16 + ((i * c) % 16 - 8), 6 + (c * 3), 3, 2); // 잎사귀
    } else if (style === 'bamboo') { // 대나무 숲
        for (let bx = 10; bx <= 22; bx += 6) {
            for (let y = 4; y < 32; y++) {
                if (y % 6 !== 0) grid.set(bx, y, 2);
                else grid.drawRect(bx - 1, y, 3, 1, 3); // 마디
            }
        }
    } else if (style === 'rock') { // 수석
        for (let a = 0; a < 6.28; a += 0.5) {
            const r = 4 + ((i + Math.floor(a * 2)) % 8);
            grid.drawCircle(16 + Math.cos(a) * r, 24 + Math.sin(a) * r, 2, 3);
        }
    }
    return grid;
}

/**
 * 시각 효과(화염, 번개 등) 마스크를 생성합니다.
 * @param {number} i - 생성 인덱스
 * @param {string} style - 효과 스타일 ('fire', 'lightning')
 * @returns {MaskGrid} 생성된 마스크 그리드 객체
 */
function makeVFX(i, style) {
    const grid = new MaskGrid(32, 32);
    if (style === 'fire') { // 화염 효과
        for (let y = 10; y < 32; y++) {
            const spread = (32 - y) / 3;
            const wave = Math.sin(y * 0.5 + i) * 2;
            grid.drawRect(16 + wave - spread, y, spread * 2, 1, 2);
            if ((i + y) % 5 === 0) grid.set(16 + wave, y - 1, 4);
        }
    } else if (style === 'lightning') { // 번개 효과
        let lx = 16;
        for (let y = 0; y < 32; y++) {
            grid.set(lx, y, 4);
            lx += ((i + y) % 5 - 2);
            if ((i + y) % 10 === 0) { // 갈래 번개
                let bx = lx;
                for (let by = y; by < 32; by++) { grid.set(bx, by, 3); bx += 1; }
            }
        }
    }
    return grid;
}

// === EXECUTE ===

/** 배치 생성을 위한 작업 설정 목록입니다. 카테고리별 스타일과 수량을 정의합니다. */
const JOBS = [
    { name: 'armor/body', style: 'taper', prefix: 'body_taper', fn: makeBody, count: 20 },
    { name: 'armor/body', style: 'box', prefix: 'body_box', fn: makeBody, count: 20 },
    { name: 'armor/head', style: 'conical', prefix: 'helmet_conical', fn: makeEasternHelmet, count: 20 },
    { name: 'armor/head', style: 'kettle', prefix: 'helmet_kettle', fn: makeEasternHelmet, count: 20 },
    { name: 'armor/head', style: 'dome', prefix: 'helmet_dome', fn: makeEasternHelmet, count: 20 },
    { name: 'armor/kabuto', style: 'standard', prefix: 'kabuto', fn: makeKabuto, count: 40 },
    { name: 'weapons/sword', style: 'hwando', prefix: 'sword_hwando', fn: makeHwando, count: 30 },
    { name: 'weapons/sword', style: 'jian', prefix: 'sword_jian', fn: makeJian, count: 30 },
    { name: 'weapons/sword', style: 'katana', prefix: 'sword_katana', fn: makeKatana, count: 30 },
    { name: 'weapons/polearm', style: 'dangpa', prefix: 'polearm_dangpa', fn: makeDangpa, count: 30 },
    { name: 'weapons/polearm', style: 'guandao', prefix: 'polearm_guandao', fn: makeGuanDao, count: 30 },
    { name: 'weapons/polearm', style: 'yari', prefix: 'polearm_yari', fn: makeYari, count: 30 },
    { name: 'building/wall', style: 'brick', prefix: 'wall_brick', fn: makeWall, count: 25 },
    { name: 'building/wall', style: 'timber', prefix: 'wall_timber', fn: makeWall, count: 25 },
    { name: 'building/roof', style: 'convex', prefix: 'roof_convex', fn: makeRoof, count: 25 },
    { name: 'building/roof', style: 'concave', prefix: 'roof_concave', fn: makeRoof, count: 25 },
    { name: 'creatures/monster', style: 'blob', prefix: 'monster_blob', fn: makeCreatureBody, count: 50 },
    { name: 'ui/frame', style: 'bamboo', prefix: 'frame_bamboo', fn: makeEasternFrame, count: 20 },
    { name: 'ui/frame', style: 'lattice', prefix: 'frame_lattice', fn: makeEasternFrame, count: 20 },
    { name: 'ui/frame', style: 'cloud', prefix: 'frame_cloud', fn: makeEasternFrame, count: 20 },
    { name: 'items/prop', style: 'scroll', prefix: 'item_scroll', fn: makeItem, count: 30 },
    { name: 'items/prop', style: 'potion', prefix: 'item_potion', fn: makeItem, count: 30 },
    { name: 'items/prop', style: 'fan', prefix: 'item_fan', fn: makeItem, count: 30 },
    { name: 'nature/plant', style: 'pine', prefix: 'nature_pine', fn: makeNature, count: 30 },
    { name: 'nature/plant', style: 'bamboo', prefix: 'nature_bamboo', fn: makeNature, count: 30 },
    { name: 'nature/rock', style: 'rock', prefix: 'nature_rock', fn: makeNature, count: 30 },
    { name: 'vfx/element', style: 'fire', prefix: 'vfx_fire', fn: makeVFX, count: 20 },
    { name: 'vfx/element', style: 'lightning', prefix: 'vfx_storm', fn: makeVFX, count: 20 }
];

/** 작업 목록을 순회하며 마스크 파일들을 대량 생성합니다. */
JOBS.forEach(job => {
    const targetDir = path.join(ROOT_DIR, job.name);
    if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
    console.log(`🏭 Manufacturing ${job.count} ${job.style.toUpperCase()} masks for ${job.name}...`);
    for (let i = 0; i < job.count; i++) {
        const mask = job.fn(i, job.style);
        const json = [mask.toJSON()];
        const filename = `${job.prefix}_${i.toString().padStart(3, '0')}.json`;
        fs.writeFileSync(path.join(targetDir, filename), JSON.stringify(json, null, 2));
    }
});
console.log("✅ High-Variance Structured Generation Complete.");
