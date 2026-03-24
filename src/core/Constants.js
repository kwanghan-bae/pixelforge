/**
 * Constants.js: 프로젝트 전반에서 공통으로 사용되는 상수 정의
 */

/**
 * 픽셀 색상 인덱스 정의
 */
export const PIXEL_COLORS = {
    TRANSPARENT: '00',
    INK_BLEED: '09',
    PAPER_NOISE_1: '09',
    PAPER_NOISE_2: '08',
    RAIN_SNOW: '0F',
    DEFAULT_PEN: '01'
};

/**
 * 날씨 효과 유형 정의
 */
export const WEATHER_TYPE = {
    NONE: 0,
    RAIN: 1,
    SNOW: 2
};

/**
 * 기본 캔버스 크기 정의
 */
export const DEFAULT_DIMENSIONS = {
    WIDTH: 32,
    HEIGHT: 32
};

/**
 * PALLS: 애플리케이션에서 사용하는 색상 팔레트 프리셋 모음
 * 각 팔레트는 256색 배열이며, 0번 인덱스는 투명을 의미하는 null입니다.
 */
export const PALLS = {
    PICO8: [null, "#1D2B53", "#7E2553", "#008751", "#AB5236", "#5F574F", "#C2C3C7", "#FFF1E8", "#FF004D", "#FFA300", "#FFEC27", "#00E436", "#29ADFF", "#83769C", "#FF77A8", "#FFCCAA", "#291814", "#111d35", "#422136", "#125351", "#742f29", "#49333b", "#a28879", "#f3ef7d", "#be1250", "#ff6c24", "#a8ca58", "#0099db", "#257179", "#7a367b", "#a23e8c", "#c65197", ...Array(32).fill("#000000")],
    Cyberpunk: [null, "#000000", "#1a1a1a", "#333333", "#ff00ff", "#00ffff", "#ffff00", "#ff0000", "#00ff00", "#0000ff", "#7a00ff", "#ff007a", "#00ff7a", "#7aff00", "#f0f0f0", "#ffffff", "#220022", "#002222", "#222200", "#440044", "#004444", "#444400", "#ff0055", "#00ff55", "#55ff00", "#5500ff", "#ff5500", "#0055ff", "#aa00ff", "#ff00aa", "#00aaff", "#aa00ff", ...Array(32).fill("#000000")],
    RPG_Fantasy: [null, "#3b2e2a", "#854c30", "#d4af37", "#567d46", "#2c4f2f", "#a07040", "#704020", "#fdf5e6", "#1a1a1a", "#555555", "#e0e0e0", "#b56d58", "#4169e1", "#202a44", "#5090a0", "#332211", "#443322", "#554433", "#665544", "#776655", "#887766", "#998877", "#aa9988", "#bbbaaa", "#ccbbaa", "#ddccbb", "#eeddcc", "#ffeeee", "#ffffff", "#111111", "#222222", ...Array(32).fill("#000000")],
    GameBoy: [null, "#0f380f", "#306230", "#8bac0f", "#9bbc0f", ...Array(59).fill("#000000")]
};
