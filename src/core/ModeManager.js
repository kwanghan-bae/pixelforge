/**
 * 로컬 스토리지에 모드 정보를 저장할 때 사용할 키
 */
const STORAGE_KEY = 'unipixel.mode';

/**
 * 시스템에서 지원하는 작동 모드 정의
 */
export const MODES = {
    DEFAULT: 'default',
    ULW: 'ulw'
};

/**
 * 애플리케이션의 작동 모드(Default, ULW 등)를 관리하는 클래스
 * CLI 인자나 URL 파라미터로부터 모드 설정을 읽어옵니다.
 */
export class ModeManager {
    /**
     * CLI 실행 인자로부터 작동 모드를 추출합니다.
     * @param {string[]} argv - 프로세스 실행 인자 배열
     * @returns {string} 추출된 모드 값
     */
    static getModeFromCliArgs(argv) {
        if (!Array.isArray(argv) || argv.length === 0) return MODES.DEFAULT;

        const args = argv;

        if (args.includes('--ulw')) return MODES.ULW;

        const modeArg = args.find(a => a.startsWith('--mode='));
        if (modeArg) {
            const value = modeArg.split('=')[1];
            if (value) return value;
        }

        const idx = args.indexOf('--mode');
        if (idx !== -1 && idx < args.length - 1) {
            return args[idx + 1];
        }

        return MODES.DEFAULT;
    }

    /**
     * URL 쿼리 파라미터 또는 로컬 스토리지로부터 작동 모드를 추출합니다.
     * @returns {string} 추출된 모드 값
     */
    static getModeFromUrl() {
        if (typeof window === 'undefined') return MODES.DEFAULT;

        const params = new URLSearchParams(window.location.search);
        const urlMode = params.get('mode');
        if (urlMode) return urlMode;

        try {
            const stored = window.localStorage.getItem(STORAGE_KEY);
            return stored || MODES.DEFAULT;
        } catch (err) {
            return MODES.DEFAULT;
        }
    }

    /**
     * 설정된 모드를 로컬 스토리지에 저장합니다.
     * @param {string} mode - 저장할 모드 값
     */
    static setModeInUrlStorage(mode) {
        if (typeof window === 'undefined') return;

        try {
            window.localStorage.setItem(STORAGE_KEY, mode);
        } catch (err) {
        }
    }

    /**
     * 현재 모드가 ULW(Ultra Light Weight) 모드인지 확인합니다.
     * @param {string} mode - 확인할 모드 값
     * @returns {boolean} ULW 모드 여부
     */
    static isUlw(mode) {
        return mode === MODES.ULW;
    }
}
