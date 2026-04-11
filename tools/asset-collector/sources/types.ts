export interface AssetMetadata {
  license?: 'CC0' | 'CC-BY-3.0' | 'CC-BY-4.0' | 'CC-BY-SA-3.0' | 'CC-BY-SA-4.0';
  author?: string;
  sourceUrl?: string;
  title?: string;
}

export interface AssetSource {
  name: string;
  collect(category: string, limit: number): AsyncGenerator<{
    buffer: Buffer;
    filename: string;
    meta?: AssetMetadata;
  }>;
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
  // New 8
  vehicle: ['cart', 'ship', 'boat', 'wagon', 'horse', 'carriage', 'canoe', 'airship', 'mount', 'vehicle'],
  food: ['food', 'fruit', 'bread', 'meat', 'fish', 'apple', 'mushroom food', 'cooking', 'meal', 'drink'],
  portrait: ['portrait', 'face', 'bust', 'dialogue', 'avatar', 'headshot', 'emotion', 'expression', 'mugshot', 'profile'],
  animation: ['walk cycle', 'attack animation', 'idle animation', 'run cycle', 'death animation', 'cast animation', 'animation spritesheet', 'animated sprite', 'jump animation', 'dodge animation'],
  dungeon: ['dungeon', 'door', 'trap', 'stairs', 'wall tile', 'dungeon tile', 'lever', 'switch', 'gate', 'prison'],
  clothing: ['hat', 'cape', 'cloak', 'robe', 'dress', 'tunic', 'scarf', 'gloves', 'hood', 'outfit'],
  tool: ['pickaxe', 'shovel', 'hammer', 'fishing rod', 'saw', 'wrench', 'bucket', 'rake', 'hoe', 'lantern'],
  decoration: ['banner', 'flag', 'painting', 'rug', 'carpet', 'curtain', 'tapestry', 'statue', 'vase', 'chandelier'],
};

export const ALL_CATEGORIES = Object.keys(CATEGORY_SEARCH_TERMS);
