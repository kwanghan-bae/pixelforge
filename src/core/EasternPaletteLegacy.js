/**
 * Eastern Premium Palette (256 Colors)
 * "Simdo-gipge" (Profound) Upgrade.
 * Scientifically researched historical colors from Korea (Dancheong), China (Lacquer), and Japan.
 */

/**
 * 동양풍 프리미엄 팔레트 레거시 (256색)
 * 한국(단청), 중국(칠기), 일본의 역사적 색상을 과학적으로 조사하여 업그레이드한 버전
 */
export const EasternPremiumPalette = new Array(256).fill("#000000");
EasternPremiumPalette[0] = null; // 투명색

// --- 표준 시스템 색상 (1-15) ---
/**
 * 팔레트의 기초가 되는 기본 색상 배열
 */
const base = [
    "#000000", "#7f0909", "#0e500e", "#7f7f0e", "#0e0e7f", "#7f0e7f", "#0e7f7f", "#c0c0c0",
    "#808080", "#ff1a1a", "#1aff1a", "#ffff1a", "#1a1aff", "#ff1aff", "#1affff"
];
for (let i = 0; i < 15; i++) EasternPremiumPalette[i + 1] = base[i];


// --- Material Ramps (5 shades each: Dark -> Light) ---

// 1. Cold Iron / Steel (Weaponry) - Indices 16-20
// Based on Carbon Steel reflections
EasternPremiumPalette[16] = "#141618"; // Darkened Iron
EasternPremiumPalette[17] = "#2c313a";
EasternPremiumPalette[18] = "#495261"; // Base
EasternPremiumPalette[19] = "#7c899c";
EasternPremiumPalette[20] = "#c5d1e0"; // Chrome Highlight

// 2. Antique Brass / Gold (Yugi/Gilt) - Indices 21-25
// Based on traditional Korean Yugi (Bronzeware) and Gold Leaf
EasternPremiumPalette[21] = "#423212"; // Aged Bronze
EasternPremiumPalette[22] = "#7a5e22";
EasternPremiumPalette[23] = "#b59035"; // Base Gold
EasternPremiumPalette[24] = "#e6c265";
EasternPremiumPalette[25] = "#fae8a0"; // Specular Gold

// 3. Goryeo Celadon / Jade (Ok) - Indices 26-30
// "Bisaek" (Kingfisher Color) - #8FAAC3 to #5E7D6F
EasternPremiumPalette[26] = "#1e362d"; // Deep Jade
EasternPremiumPalette[27] = "#365c4e";
EasternPremiumPalette[28] = "#5e8c78"; // Base Celadon
EasternPremiumPalette[29] = "#89bca6";
EasternPremiumPalette[30] = "#c4e8d8"; // Glaze Highlight

// 4. Cinnabar Red (Dancheong/Lacquer) - Indices 31-35
// "Seokganju" (Red Ocher) and Cinnabar
EasternPremiumPalette[31] = "#3d080b"; // Dried Blood/Deep Lacquer
EasternPremiumPalette[32] = "#700e15";
EasternPremiumPalette[33] = "#a81923"; // Base Cinnabar
EasternPremiumPalette[34] = "#de3541";
EasternPremiumPalette[35] = "#ff757e";

// 5. Indigo / Woad (Jjok) - Indices 36-40
// Traditional Natural Dye
EasternPremiumPalette[36] = "#0c0c2e";
EasternPremiumPalette[37] = "#1a1a52";
EasternPremiumPalette[38] = "#2d2d85"; // Base Indigo
EasternPremiumPalette[39] = "#5252b8";
EasternPremiumPalette[40] = "#8a8aec";

// 6. Pine / Forest (Song) - Indices 41-45
EasternPremiumPalette[41] = "#0a210f";
EasternPremiumPalette[42] = "#16401f";
EasternPremiumPalette[43] = "#2c6e38"; // Base Pine
EasternPremiumPalette[44] = "#529c60";
EasternPremiumPalette[45] = "#91d69d";

// 7. Earth / Clay (Hwang/Terracotta) - Indices 46-50
// Loess Soil
EasternPremiumPalette[46] = "#3d2011";
EasternPremiumPalette[47] = "#6b3a21";
EasternPremiumPalette[48] = "#9c5736"; // Base Clay
EasternPremiumPalette[49] = "#d18058";
EasternPremiumPalette[50] = "#f5bca0";

// 8. Lacquer Black / Ink (Meok) - Indices 51-55
// "Ochil" (Lacquer) - Warm Black vs Ink Cool Black. Going for Deep Tinted Black.
EasternPremiumPalette[51] = "#0f0f12"; // Deepest Charcoal
EasternPremiumPalette[52] = "#1f1f26";
EasternPremiumPalette[53] = "#353540"; // Base Ink
EasternPremiumPalette[54] = "#525263";
EasternPremiumPalette[55] = "#7a7a91";

// 9. Joseon White Porcelain (Baekja) - Indices 56-60
// "Seolbaek" (Snow White) vs "Yubaek" (Milk White). Going for warm milky white.
EasternPremiumPalette[56] = "#8c8883";
EasternPremiumPalette[57] = "#ada8a1";
EasternPremiumPalette[58] = "#cfcac0"; // Base Porcelain
EasternPremiumPalette[59] = "#ebe7de";
EasternPremiumPalette[60] = "#fdfbf7"; // Pure Glaze

// 10. Aged Wood (Mok) - Indices 61-65
EasternPremiumPalette[61] = "#2e1b0f";
EasternPremiumPalette[62] = "#52301c";
EasternPremiumPalette[63] = "#7a4a2e"; // Base Wood
EasternPremiumPalette[64] = "#a66b49";
EasternPremiumPalette[65] = "#d49b79";

/**
 * 재질별 팔레트 시작 인덱스 정의
 */
export const Materials = {
    Iron: 16,
    Brass: 21,
    Celadon: 26,
    LacquerRed: 31,
    Indigo: 36,
    Pine: 41,
    Clay: 46,
    Ink: 51,
    Porcelain: 56,
    Wood: 61,
    // 섬유류 (Fabrics)
    SilkPurple: 66,
    SilkGreen: 71,
    SilkPeach: 76,
    SilkYellow: 81,
    // 보석류 (Gems)
    Amber: 86,
    Coral: 91,
    Amethyst: 96,
    WhiteJade: 101,
    // 자연 요소 (Nature)
    Water: 106,
    Fire: 111,
    Spirit: 116
};

// --- Fabrics / Silk (Myeongju) ---

// 11. Silk Jaju (Royal Purple) - Indices 66-70
EasternPremiumPalette[66] = "#2a002a";
EasternPremiumPalette[67] = "#4a004a";
EasternPremiumPalette[68] = "#6b006b"; // Base Jaju
EasternPremiumPalette[69] = "#8d288d";
EasternPremiumPalette[70] = "#b76eb7";

// 12. Silk Yeondu (Light Green) - Indices 71-75
EasternPremiumPalette[71] = "#24330a";
EasternPremiumPalette[72] = "#445e14";
EasternPremiumPalette[73] = "#688f1f"; // Base Yeondu
EasternPremiumPalette[74] = "#8cb83e";
EasternPremiumPalette[75] = "#b5e070";

// 13. Silk Poksaek (Peach/Pink) - Indices 76-80
EasternPremiumPalette[76] = "#421818";
EasternPremiumPalette[77] = "#753333";
EasternPremiumPalette[78] = "#a85454"; // Base Peach (Dampened)
EasternPremiumPalette[79] = "#d68585";
EasternPremiumPalette[80] = "#fad0d0";

// 14. Silk Hwang (Imperial Gold/Yellow) - Indices 81-85
EasternPremiumPalette[81] = "#4a3b00";
EasternPremiumPalette[82] = "#7d6505";
EasternPremiumPalette[83] = "#b59b0b"; // Base Hwang
EasternPremiumPalette[84] = "#e6ce35";
EasternPremiumPalette[85] = "#faf08e";

// --- Gemstones (Boseok) ---

// 15. Amber (Hobak) - Indices 86-90
EasternPremiumPalette[86] = "#4d2600";
EasternPremiumPalette[87] = "#8a4b00";
EasternPremiumPalette[88] = "#c77500"; // Base Amber
EasternPremiumPalette[89] = "#ff9e1f";
EasternPremiumPalette[90] = "#ffcd70";

// 16. Coral (Sanho) - Indices 91-95
EasternPremiumPalette[91] = "#4d150e";
EasternPremiumPalette[92] = "#8f2b1d";
EasternPremiumPalette[93] = "#d14e3b"; // Base Coral
EasternPremiumPalette[94] = "#ff7f6e";
EasternPremiumPalette[95] = "#ffb3a8";

// 17. Amethyst (Ja) - Indices 96-100
EasternPremiumPalette[96] = "#1f1433";
EasternPremiumPalette[97] = "#3d2863";
EasternPremiumPalette[98] = "#5e3e96"; // Base Amethyst
EasternPremiumPalette[99] = "#8362cc";
EasternPremiumPalette[100] = "#a98cf5";

// 18. White Jade (Baek-Ok) - Indices 101-105
// Distinct from Porcelain (warmer), this is cooler/greener white
EasternPremiumPalette[101] = "#7c8ca3";
EasternPremiumPalette[102] = "#9aaec7";
EasternPremiumPalette[103] = "#bfd6f0"; // Base
EasternPremiumPalette[104] = "#dbebfa";
EasternPremiumPalette[105] = "#f0f8ff";

// --- Nature Elements ---

// 19. Deep Water (Mul) - Indices 106-110
EasternPremiumPalette[106] = "#09141f";
EasternPremiumPalette[107] = "#102336";
EasternPremiumPalette[108] = "#18324f"; // Base
EasternPremiumPalette[109] = "#25486e";
EasternPremiumPalette[110] = "#396796";

// 20. Sacred Fire (Bul) - Indices 111-115
EasternPremiumPalette[111] = "#5e1202";
EasternPremiumPalette[112] = "#8f280b";
EasternPremiumPalette[113] = "#cf4600"; // Base
EasternPremiumPalette[114] = "#ff7b00";
EasternPremiumPalette[115] = "#ffaa00";

// 21. Spirit/Ghost (Gwi) - Indices 116-120
EasternPremiumPalette[116] = "#4b6b6b";
EasternPremiumPalette[117] = "#6e9494";
EasternPremiumPalette[118] = "#95c2c2"; // Base
EasternPremiumPalette[119] = "#b6e0e0";
EasternPremiumPalette[120] = "#dcf5f5";
