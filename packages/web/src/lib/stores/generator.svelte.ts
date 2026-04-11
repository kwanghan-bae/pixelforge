// packages/web/src/lib/stores/generator.svelte.ts
import {
  type IGenerator, type ParamSchema, type ParamValues, type GeneratorCategory,
  PaletteManager, createEasternPalette,
  GENERATOR_CATEGORY,
} from '@pixelforge/core';
import {
  GeneratorRegistry, TemplateBasedGenerator,
  WeaponGenerator, BuildingGenerator, TerrainGenerator,
  NatureGenerator, CharacterGenerator, CreatureGenerator, ArmorGenerator,
  ItemGenerator, VFXGenerator, UIGenerator, EquipmentGenerator, PropsGenerator,
} from '@pixelforge/generators';

// Fallback procedural generators (used when no templates available)
const PROCEDURAL_GENERATORS = [
  WeaponGenerator, BuildingGenerator, TerrainGenerator,
  NatureGenerator, CharacterGenerator, CreatureGenerator, ArmorGenerator,
  ItemGenerator, VFXGenerator, UIGenerator, EquipmentGenerator, PropsGenerator,
];

const CATEGORY_MAP: Record<string, GeneratorCategory> = {
  weapon: GENERATOR_CATEGORY.WEAPON, building: GENERATOR_CATEGORY.BUILDING,
  terrain: GENERATOR_CATEGORY.TERRAIN, nature: GENERATOR_CATEGORY.NATURE,
  character: GENERATOR_CATEGORY.CHARACTER, creature: GENERATOR_CATEGORY.CREATURE,
  armor: GENERATOR_CATEGORY.ARMOR, item: GENERATOR_CATEGORY.ITEM,
  vfx: GENERATOR_CATEGORY.VFX, ui: GENERATOR_CATEGORY.UI,
  equipment: GENERATOR_CATEGORY.EQUIPMENT, props: GENERATOR_CATEGORY.PROPS,
};

interface ManifestEntry {
  id: string;
  category: string;
  size: number;
  pixels: number[];
}

async function loadTemplateManifest(): Promise<Record<string, ManifestEntry[]>> {
  try {
    const res = await fetch('/template-manifest.json');
    if (!res.ok) return {};
    return await res.json();
  } catch { return {}; }
}

async function createRegistry(): Promise<GeneratorRegistry> {
  const registry = new GeneratorRegistry();
  const manifest = await loadTemplateManifest();

  // For each category, prefer template-based if templates exist
  const templateCategories = new Set<string>();

  for (const [key, entries] of Object.entries(manifest)) {
    if (!entries || entries.length === 0) continue;
    const category = key.split('/')[0]!;
    if (templateCategories.has(category)) continue;

    const catEnum = CATEGORY_MAP[category];
    if (!catEnum) continue;

    const templates = entries.map(e => ({
      id: e.id,
      pixels: new Uint8Array(e.pixels),
      size: e.size,
    }));

    registry.register(new TemplateBasedGenerator(category, catEnum, templates));
    templateCategories.add(category);
  }

  // Fall back to procedural for categories without templates
  for (const G of PROCEDURAL_GENERATORS) {
    const gen = new G();
    if (!templateCategories.has(gen.meta.category.toLowerCase())) {
      registry.register(gen);
    }
  }

  return registry;
}

export class GeneratorStore {
  registry = $state(new GeneratorRegistry());
  current = $state<IGenerator | null>(null);
  params = $state<ParamValues>({});
  schema = $state<ParamSchema>({});
  isGenerating = $state(false);
  seed = $state(42);
  palette = $state(new PaletteManager());
  ready = $state(false);

  constructor() {
    this.palette.registerPreset('EASTERN', createEasternPalette());
    this.palette.setPalette('EASTERN');
    this.init();
  }

  private async init() {
    this.registry = await createRegistry();
    const all = this.registry.getAll();
    if (all.length > 0) {
      this.select(all[0]!);
    }
    this.ready = true;
  }

  select(generator: IGenerator) {
    this.current = generator;
    this.schema = generator.getSchema();
    this.params = Object.fromEntries(
      Object.entries(this.schema).map(([k, v]) => [k, v.value]),
    );
  }

  updateParam(key: string, value: unknown) {
    this.params = { ...this.params, [key]: value };
  }

  randomizeSeed() {
    this.seed = Math.floor(Math.random() * 99999) + 1;
    this.params = { ...this.params, seed: this.seed };
  }
}
