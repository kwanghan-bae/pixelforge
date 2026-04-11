export const PIXEL_COLORS = {
  TRANSPARENT: 0x00,
  INK_BLEED: 0x01,
  PAPER_NOISE_1: 0x08,
  PAPER_NOISE_2: 0x07,
  RAIN_SNOW: 0x0f,
  DEFAULT_PEN: 0x01,
} as const;

export const WEATHER_TYPE = {
  NONE: 0,
  RAIN: 1,
  SNOW: 2,
} as const;

export type WeatherType = (typeof WEATHER_TYPE)[keyof typeof WEATHER_TYPE];

export const DEFAULT_DIMENSIONS = {
  WIDTH: 32,
  HEIGHT: 32,
} as const;

export const GENERATOR_CATEGORY = {
  BUILDING: 'BUILDING',
  TERRAIN: 'TERRAIN',
  NATURE: 'NATURE',
  WEAPON: 'WEAPON',
  CHARACTER: 'CHARACTER',
  CREATURE: 'CREATURE',
  ARMOR: 'ARMOR',
  ITEM: 'ITEM',
  VFX: 'VFX',
  UI: 'UI',
  EQUIPMENT: 'EQUIPMENT',
  PROPS: 'PROPS',
} as const;

export type GeneratorCategory = (typeof GENERATOR_CATEGORY)[keyof typeof GENERATOR_CATEGORY];
