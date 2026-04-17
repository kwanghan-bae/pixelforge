// Shared classification logic used by pack-collector.ts (fresh packs) and
// re-extract.ts (migration of existing packs). Kept in its own module so
// re-extract can import it without triggering pack-collector's CLI side
// effects on module load.

export function classifyType(title: string, tags: string, searchCategory: string): string {
  const text = `${title} ${tags} ${searchCategory}`.toLowerCase();
  // Priority order: specific animate/UI signals first, then the generic "tile"
  // catch-all, then the objects default. "tile" is a very common word and would
  // otherwise outrank creature/icon/ui signals when authors write titles like
  // "scifi creature tileset mini 32x32 scifi creature icons".
  if (/\b(characters?|heroes?|hero|players?|npcs?|walk|idle|attack|sprites?|creatures?|monsters?|enemies|enemy|beasts?|mobs?|animals?|trolls?|goblins?|orcs?|dragons?|undead|zombies?|skeletons?|knights?|warriors?|mages?|wizards?|priests?|rogues?)\b/.test(text)) return 'characters';
  if (/\b(icons?|skills?|abilities|ability)\b/.test(text)) return 'icons';
  if (/\b(ui|gui|buttons?|frames?|menus?|hud|dialog|panels?|cursors?)\b/.test(text)) return 'ui';
  if (/\b(effects?|fx|particles?|explosions?|spells?|aura|fire|flame|magic|smoke|glow|shine)\b/.test(text)) return 'effects';
  if (/\b(backgrounds?|parallax|skybox|skyline)\b/.test(text)) return 'backgrounds';
  // Font names often appear as `fontlarge`, `fontsmall1` — substring match,
  // since "font" is almost never a meaningful prefix of an unrelated word.
  if (/font|typeface|glyph/.test(text)) return 'fonts';
  if (/\b(tiles?|tileset|tilemap|terrain|grounds?|platforms?|dungeons?|walls?|floors?|cavern|bricks?|stones?)\b/.test(text)) return 'tilesets';
  return 'objects';
}
