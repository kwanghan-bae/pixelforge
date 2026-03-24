/**
 * Eastern Premium Palette (256 Colors)
 * Based on Pan-Asian Aesthetics:
 * - Jade (Ok/Yu)
 * - Cinnabar (Dancheong/Vermilion)
 * - Brass
 * - Indigo
 * - Ink
 * - White Paper
 */

/**
 * 동양풍 프리미엄 팔레트 (256색)
 * 옥, 단청, 놋쇠, 인디고, 먹, 한지 등 아시아 전통 색상 기반
 */
export const EasternPalette = new Array(256).fill("#000000");
EasternPalette[0] = null; // 투명색

// 1. 그레이스케일 및 기본 색상 - 인덱스 1-15
/**
 * 팔레트의 기초가 되는 기본 색상 배열
 */
const base = [
    "#000000", "#7f0909", "#0e500e", "#7f7f0e", "#0e0e7f", "#7f0e7f", "#0e7f7f", "#c0c0c0",
    "#808080", "#ff1a1a", "#1aff1a", "#ffff1a", "#1a1aff", "#ff1aff", "#1affff"
];

for (let i = 0; i < 15; i++) {
    EasternPalette[i + 1] = base[i];
}

// 2. Stone & Earth (Architecture Bases) - Indices 16-20
EasternPalette[16] = "#1a1a1a";
EasternPalette[17] = "#333333";
EasternPalette[18] = "#555555"; // Base
EasternPalette[19] = "#888888";
EasternPalette[20] = "#cccccc"; // Highlight

// 3. Gold / Brass (Ornaments) - Indices 21-25
EasternPalette[21] = "#4d3d0a";
EasternPalette[22] = "#755e1b";
EasternPalette[23] = "#aa8822"; // Base
EasternPalette[24] = "#d8b244";
EasternPalette[25] = "#f5d775";

// 4. Jade / Sage (Jewelry, Roofs) - Indices 26-30
EasternPalette[26] = "#0a3d2e";
EasternPalette[27] = "#16634a";
EasternPalette[28] = "#258e6e"; // Base
EasternPalette[29] = "#44c29d";
EasternPalette[30] = "#83e8ca";

// 5. Eastern Red (Dancheong/Vermilion) - Indices 31-35
EasternPalette[31] = "#4a0505";
EasternPalette[32] = "#7d0f0f";
EasternPalette[33] = "#CD2E3A"; // Dancheong Red (Researched)
EasternPalette[34] = "#e84646";
EasternPalette[35] = "#ff8585";

// 6. Eastern Blue (Indigo/Navy) - Indices 36-40
EasternPalette[36] = "#080838";
EasternPalette[37] = "#12125f";
EasternPalette[38] = "#0F64CD"; // Dancheong Blue (Researched)
EasternPalette[39] = "#4b4bc2";
EasternPalette[40] = "#8585f2";

// 7. Eastern Green (Pine/Celadon) - Indices 41-45
EasternPalette[41] = "#0f2e0f";
EasternPalette[42] = "#1f521f";
EasternPalette[43] = "#2E8B57"; // Dancheong Green (Researched)
EasternPalette[44] = "#5caa5c";
EasternPalette[45] = "#96da96";

// 8. Wood & Timber (Red Pine) - Indices 46-50
EasternPalette[46] = "#3d1f0f";
EasternPalette[47] = "#63351b";
EasternPalette[48] = "#91502b"; // Base
EasternPalette[49] = "#c2754b";
EasternPalette[50] = "#e8a482";

// 9. Eastern White Porcelain (Baekja/China) - Indices 56-60
EasternPalette[51] = "#0d0d14";
EasternPalette[52] = "#1d1d2b";
EasternPalette[53] = "#303045"; // Base
EasternPalette[54] = "#4a4a63";
EasternPalette[55] = "#6e6e8a";
EasternPalette[56] = "#8f8a83";
EasternPalette[57] = "#b0aaa3";
EasternPalette[58] = "#d1ccc4"; // Base
EasternPalette[59] = "#ebe7e1";
EasternPalette[60] = "#faf9f7";

// 10. Leather & Fabric - Indices 61-65
EasternPalette[61] = "#362011";
EasternPalette[62] = "#57351d";
EasternPalette[63] = "#7d4e2d"; // Base
EasternPalette[64] = "#a66c42";
EasternPalette[65] = "#d4966a";

// 11. Sanhwuhwa (Ink-wash) Premium - Indices 66-70
// Muted, earthy tones with deep shadows
EasternPalette[66] = "#050505"; // Deep Shadow
EasternPalette[67] = "#1a1a15";
EasternPalette[68] = "#3d3d33"; // Base
EasternPalette[69] = "#6b6b5e";
EasternPalette[70] = "#9e9e8f"; // Highlight

// 12. Azalea & Spring Flowers - Indices 71-75
EasternPalette[71] = "#3d0a1a";
EasternPalette[72] = "#63162e";
EasternPalette[73] = "#B03060"; // Azalea Base
EasternPalette[74] = "#d65a8a";
EasternPalette[75] = "#ffb3d1";

// 13. Autumn Maple & Gold - Indices 76-80
EasternPalette[76] = "#4a1a05";
EasternPalette[77] = "#7d2e0f";
EasternPalette[78] = "#B22222"; // Maple Red
EasternPalette[79] = "#DAA520"; // Golden Maple
EasternPalette[80] = "#FFD700"; // Highlight

// 14. Mystic Purple Mist (Sangsahwa) - Indices 81-85
EasternPalette[81] = "#1a0a2e";
EasternPalette[82] = "#331652";
EasternPalette[83] = "#4B0082"; // Indigo/Purple Base
EasternPalette[84] = "#8a2be2";
EasternPalette[85] = "#e6e6fa"; // Mist White

/**
 * 재질별 팔레트 시작 인덱스 정의
 */
export const Materials = {
    Iron: 16,
    Brass: 21,
    Jade: 26,
    Red: 31,
    Blue: 36,
    Green: 41,
    Brown: 46,
    Ink: 51,
    Paper: 56,
    Wood: 61,
    Sanhwuhwa: 66,
    Azalea: 71,
    Maple: 76,
    Mystic: 81
};
