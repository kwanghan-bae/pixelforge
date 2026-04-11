export interface AssetSource {
  name: string;
  collect(category: string, limit: number): AsyncGenerator<{ buffer: Buffer; filename: string }>;
}

export const CATEGORY_SEARCH_TERMS: Record<string, string[]> = {
  weapon: ['sword', 'axe', 'weapon', 'blade', 'dagger'],
  character: ['character', 'hero', 'sprite', 'rpg character', 'player'],
  creature: ['monster', 'creature', 'enemy', 'beast', 'dragon'],
  building: ['building', 'house', 'castle', 'tower', 'structure'],
  terrain: ['tileset', 'terrain', 'ground', 'grass', 'tile'],
  nature: ['tree', 'plant', 'flower', 'forest', 'bush'],
  armor: ['armor', 'shield', 'helmet', 'equipment'],
  item: ['potion', 'item', 'treasure', 'gem', 'scroll'],
  vfx: ['effect', 'particle', 'explosion', 'fire', 'magic'],
  ui: ['ui', 'button', 'frame', 'icon', 'hud'],
  equipment: ['ring', 'amulet', 'accessory', 'jewelry'],
  props: ['barrel', 'crate', 'chest', 'torch', 'furniture'],
};
