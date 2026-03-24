/**
 * 다국어(i18n) 지원을 관리하는 클래스
 * 언어 설정 변경 및 리스너 등록을 통해 UI 갱신을 지원합니다.
 */
export class LocaleManager {
    /**
     * LocaleManager 인스턴스를 초기화합니다.
     * 기본 언어 설정 및 번역 리소스를 로드합니다.
     */
    constructor() {
        this.lang = 'en';
        this.listeners = [];

        this.resources = {
            en: {
                ui: {
                    generate: "Regenerate (R)",
                    export: "Export PNG",
                    title: "AssetGenerator",
                    params: "Parameters",
                    toggle: "한글로 보기"
                },
                generators: {
                    nature: "Nature (L-System)",
                    item: "Item (General)",
                    weapon: "Arsenal (Weapons)",
                    terrain: "Terrain (Advanced)",
                    armor: "Armor (The Wardrobe)",
                    building: "Building (Modular)",
                    vfx: "VFX (Special Effects)",
                    ui: "User Interface (Bars)",
                    creature: "Creature (Mon/Char)"
                },
                params: {
                    seed: "Seed",
                    depth: "Recursion Depth",
                    len: "Base Length",
                    spread: "Spread Angle",
                    decay: "Decay Rate",
                    foliage: "Foliage Size",
                    rarity: "Rarity (0:C, 1:R, 2:L)",
                    blade: "Blade Type",
                    guard: "Guard Type",
                    hilt: "Hilt Type",
                    type_terrain: "Type (0:G, 1:W)",
                    type_nature: "Type (0:Pine, 1:Bam, 2:Rock)",
                    ui_style: "Style (0:KR, 1:CN, 2:JP)",
                    ui_type: "Type (0:Swd, 1:Spr, 2:Bow)",
                    type_weapon: "Type (Legacy)",
                    count: "Count",
                    segments: "Segments",
                    thickness: "Thickness",
                    smooth: "Smoothness",
                    scale: "Noise Scale",
                    decor: "Decoration %",
                    head_type: "Hat (0:None, 1:Gat)",
                    body_type: "Body (0:Cloth, 1:Armor)",
                    pattern_type: "Pattern (0:N, 1:Scale, 2:Check)",
                    primary_color: "Color (0-5)",
                    build_cat: "Category (0:Wall, 1:Roof, 2:Struct)",
                    build_type: "Type (M/S/B or G/S)",
                    build_part: "Part (T/M/B)",
                    build_variant: "Variant",
                    vfx_type: "Effect Type",
                    frame: "Frame",
                    ui_type: "UI Element",
                    ui_fill: "Fill Percentage",
                    ui_cat: "UI Category",
                    creature_cat: "Creature Category",
                    creature_idx: "DB Index (0-499)"
                }
            },
            ko: {
                ui: {
                    generate: "생성하기 (R)",
                    export: "PNG 저장",
                    title: "에셋 생성기",
                    params: "매개변수",
                    toggle: "Switch to English",
                    editor: "마스크 에디터"
                },
                generators: {
                    nature: "자연물 (확장)",
                    item: "아이템 (일반)",
                    weapon: "무구 (Arsenal)",
                    terrain: "지형 (고급)",
                    armor: "의상 (방어구)",
                    building: "건축 (모듈형)",
                    vfx: "특수 효과 (VFX)",
                    ui: "인터페이스 (게이지)",
                    creature: "생명체 (몬스터/영웅)"
                },
                params: {
                    seed: "시드",
                    depth: "재귀 깊이",
                    len: "기본 길이",
                    spread: "퍼짐 각도",
                    decay: "감쇠율",
                    foliage: "잎사귀 크기",
                    rarity: "희귀도 (0:일반, 1:희귀, 2:전설)",
                    blade: "칼날 형태",
                    guard: "코등이 형태",
                    hilt: "손잡이 형태",
                    type_terrain: "유형 (0:풀, 1:물)",
                    type_nature: "유형 (0:송, 1:죽, 2:석)",
                    ui_style: "양식 (0:KR, 1:CN, 2:JP)",
                    ui_type: "유형 (0:검, 1:창, 2:활)",
                    type_weapon: "무기 (구버전)",
                    count: "개수",
                    segments: "마디 수",
                    thickness: "두께",
                    smooth: "다듬기 횟수",
                    scale: "노이즈 크기",
                    decor: "장식 밀도 %",
                    head_type: "머리 (0:없음, 1:갓)",
                    body_type: "의상 (0:도포, 1:찰갑)",
                    pattern_type: "패턴 (0:없음, 1:비늘, 2:격자)",
                    primary_color: "기본 색상 (0-5)",
                    build_cat: "카테고리 (0:벽, 1:지붕, 2:구조)",
                    build_type: "유형 (흙/돌/벽돌 또는 기와/초가)",
                    build_part: "부위 (상/중/하 또는 용/경/끝)",
                    build_variant: "변형 (구멍 등)",
                    vfx_type: "효과 종류",
                    frame: "프레임",
                    ui_type: "UI 요소",
                    ui_fill: "게이지 채우기 %",
                    ui_cat: "인터페이스 분류",
                    creature_cat: "생명체 분류 (0:몬스터, 1:캐릭터)",
                    creature_idx: "DB 인덱스 (0-499)"
                }
            }
        };

        const browserLang = typeof navigator !== 'undefined' ? (navigator.language || navigator.userLanguage) : 'en';
        if (browserLang && browserLang.startsWith('ko')) {
            this.lang = 'ko';
        }
    }

    /**
     * 키값에 해당하는 번역 텍스트를 반환합니다.
     * @param {string} key - 번역 키 (예: 'ui.generate')
     * @returns {string} 번역된 텍스트 또는 키값 자체
     */
    t(key) {
        const keys = key.split('.');
        let val = this.resources[this.lang];
        for (const k of keys) {
            val = val ? val[k] : null;
        }
        return val || key;
    }

    /**
     * 현재 언어를 변경(Toggle)합니다.
     * @returns {string} 변경된 언어 코드 ('en' 또는 'ko')
     */
    toggle() {
        this.lang = this.lang === 'en' ? 'ko' : 'en';
        this.notify();
        return this.lang;
    }

    /**
     * 언어 변경 시 호출될 콜백 함수를 등록합니다.
     * @param {Function} callback - 실행될 콜백 함수
     */
    subscribe(callback) {
        this.listeners.push(callback);
    }

    /**
     * 등록된 모든 리스너에게 언어 변경을 알립니다.
     */
    notify() {
        this.listeners.forEach(cb => cb());
    }
}

/**
 * 전역에서 사용할 다국어 관리자 인스턴스
 */
export const i18n = new LocaleManager();