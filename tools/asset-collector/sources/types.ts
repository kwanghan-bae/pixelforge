export interface AssetSource {
  name: string;
  collect(category: string, limit: number): AsyncGenerator<{ buffer: Buffer; filename: string }>;
}

export const CATEGORY_SEARCH_TERMS: Record<string, string[]> = {
  weapon: ['sword', 'axe', 'weapon', 'blade', 'dagger', 'spear', 'bow', 'mace', 'knife', 'halberd'],
  character: ['character', 'hero', 'sprite', 'rpg character', 'player', 'warrior', 'mage', 'rogue', 'knight', 'npc'],
  creature: ['monster', 'creature', 'enemy', 'beast', 'dragon', 'slime', 'goblin', 'skeleton', 'zombie', 'demon'],
  building: ['building', 'house', 'castle', 'tower', 'structure', 'church', 'shop', 'inn', 'fortress', 'ruins'],
  terrain: ['tileset', 'terrain', 'ground', 'grass', 'tile', 'dirt', 'water', 'sand', 'stone', 'lava'],
  nature: ['tree', 'plant', 'flower', 'forest', 'bush', 'mushroom', 'vine', 'rock', 'crystal', 'cave'],
  armor: ['armor', 'shield', 'helmet', 'chestplate', 'gauntlet', 'boots', 'plate', 'chainmail', 'leather armor', 'guard'],
  item: ['potion', 'item', 'treasure', 'gem', 'scroll', 'key', 'coin', 'flask', 'book', 'orb'],
  vfx: ['effect', 'particle', 'explosion', 'fire effect', 'magic effect', 'lightning', 'heal', 'smoke', 'aura', 'spell'],
  ui: ['ui', 'button', 'frame', 'icon', 'hud', 'health bar', 'mana bar', 'inventory', 'cursor', 'border'],
  equipment: ['ring', 'amulet', 'accessory', 'jewelry', 'necklace', 'bracelet', 'pendant', 'talisman', 'charm', 'brooch'],
  props: ['barrel', 'crate', 'chest', 'torch', 'furniture', 'table', 'chair', 'pot', 'lamp', 'sign'],
};

export const ALL_CATEGORIES = Object.keys(CATEGORY_SEARCH_TERMS);
