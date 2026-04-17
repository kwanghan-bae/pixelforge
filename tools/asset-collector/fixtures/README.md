# Sprite Extractor Test Fixtures

Real PNGs from previously collected OGA packs. Used as regression inputs for `sprite-extractor.test.ts`.

| File | Source pack | What it tests |
|---|---|---|
| `landscape_512.png` | pack_oga_a9540c08 (2d-lost-garden) | R1: no-dominant-bg-color fallback |
| `icons_equipment.png` | pack_oga_904ecfb7 (8x8-icons-and-symbols) | R2: icon-grid not killed by tilemap filter |
| `icons_symbols.png` | pack_oga_904ecfb7 | R2 (second input) |
| `silhouette_tileset.png` | pack_oga_4f69e055 (minimal-sidescroller-tileset) | R5: low-contrast tolerance |
| `gradient_bg.png` | pack_oga_4f69e055 | R5 (negative control — truly no sprites) |
| `tiny16_characters.png` | pack_oga_1b44676c | happy-path regression |
| `tiny16_font.png` | pack_oga_1b44676c | happy-path: font rows should not crash |
| `rpg_tileset_merged.png` | pack_oga_090baf4b (rpg tileset by Raagan) | D3: multiple sprites merged into 77×79 / 80×33 / 64×49 components; tests the oversized-component split |
| `roguedb32_merged.png` | pack_oga_3026ac8c (roguedb32 plus add on tiles) | D2: entire 217×109 sprite grid collapses to one component under flood fill; tests split on a large grid |

All files are CC0 or CC-BY per their pack `meta.json`.
