// tools/asset-collector/classifier.ts

export type AssetType = 'characters' | 'tilesets' | 'objects' | 'ui' | 'icons' | 'backgrounds' | 'effects' | 'fonts';

export interface Classification {
  type: AssetType;
  tags: string[];
}

const FILENAME_RULES: Array<{ pattern: RegExp; type: AssetType; tags: string[] }> = [
  // Characters
  { pattern: /walk|idle|run|attack|death|hero|player|npc|enemy|char/i, type: 'characters', tags: ['character'] },
  // Tilesets
  { pattern: /tile|tileset|tilemap|ground|wall|platform|floor|dungeon/i, type: 'tilesets', tags: ['tileset'] },
  // UI
  { pattern: /btn|button|frame|panel|menu|hud|bar|slot|gui|ui/i, type: 'ui', tags: ['ui'] },
  // Icons
  { pattern: /icon|skill|ability|buff|status/i, type: 'icons', tags: ['icon'] },
  // Backgrounds
  { pattern: /bg|background|sky|parallax|backdrop/i, type: 'backgrounds', tags: ['background'] },
  // Effects
  { pattern: /fx|effect|particle|explo|fire|smoke|spark|magic|lightning/i, type: 'effects', tags: ['effect'] },
  // Fonts
  { pattern: /font|typeface|glyph|letter/i, type: 'fonts', tags: ['font'] },
  // Objects (weapons, items, props — catch-all for content)
  { pattern: /sword|axe|bow|weapon|shield|armor|helmet/i, type: 'objects', tags: ['weapon'] },
  { pattern: /potion|scroll|gem|key|coin|treasure|item/i, type: 'objects', tags: ['item'] },
  { pattern: /barrel|crate|chest|torch|door|sign|furniture|prop/i, type: 'objects', tags: ['prop'] },
  { pattern: /tree|flower|rock|bush|plant|mushroom/i, type: 'objects', tags: ['nature'] },
  { pattern: /house|castle|tower|building|shop|temple/i, type: 'objects', tags: ['building'] },
  { pattern: /monster|beast|dragon|slime|skeleton|zombie|creature/i, type: 'characters', tags: ['creature', 'enemy'] },
];

const STYLE_TAGS: Array<{ pattern: RegExp; tag: string }> = [
  { pattern: /pixel|8.?bit|16.?bit|retro/i, tag: 'pixel-art' },
  { pattern: /1.?bit|monochrome/i, tag: '1-bit' },
  { pattern: /vector|svg/i, tag: 'vector' },
  { pattern: /hand.?drawn|sketch|paint/i, tag: 'hand-drawn' },
];

const PERSPECTIVE_TAGS: Array<{ pattern: RegExp; tag: string }> = [
  { pattern: /top.?down|overhead|topdown/i, tag: 'top-down' },
  { pattern: /side|platform|sidescroll/i, tag: 'side-scroll' },
  { pattern: /iso|isometric/i, tag: 'isometric' },
];

const GENRE_TAGS: Array<{ pattern: RegExp; tag: string }> = [
  { pattern: /rpg|fantasy|medieval|knight|mage/i, tag: 'rpg' },
  { pattern: /sci.?fi|space|robot|cyber/i, tag: 'sci-fi' },
  { pattern: /horror|dark|undead|ghost/i, tag: 'horror' },
  { pattern: /platformer|jump|run/i, tag: 'platformer' },
  { pattern: /roguelike|dungeon|rogue/i, tag: 'roguelike' },
];

export function classify(filename: string, folderHints: string[], sourceCategory: string, w: number, h: number): Classification {
  const searchText = [filename, ...folderHints, sourceCategory].join(' ').toLowerCase();
  const tags: string[] = [];
  let type: AssetType = 'objects'; // default

  // 1. Filename + folder rule matching
  for (const rule of FILENAME_RULES) {
    if (rule.pattern.test(searchText)) {
      type = rule.type;
      tags.push(...rule.tags);
      break;
    }
  }

  // 2. Style tags
  for (const s of STYLE_TAGS) {
    if (s.pattern.test(searchText)) tags.push(s.tag);
  }

  // 3. Perspective tags
  for (const p of PERSPECTIVE_TAGS) {
    if (p.pattern.test(searchText)) tags.push(p.tag);
  }

  // 4. Genre tags
  for (const g of GENRE_TAGS) {
    if (g.pattern.test(searchText)) tags.push(g.tag);
  }

  // 5. Size tags
  if (w <= 16 && h <= 16) tags.push('16px');
  else if (w <= 32 && h <= 32) tags.push('32px');
  else if (w <= 64 && h <= 64) tags.push('64px');
  else tags.push('128px+');

  // Deduplicate tags
  return { type, tags: [...new Set(tags)] };
}
