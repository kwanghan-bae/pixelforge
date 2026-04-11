// packages/web/src/lib/stores/generator.svelte.ts
import {
  type IGenerator, type ParamSchema, type ParamValues,
  RNG, PaletteManager, createEasternPalette,
} from '@unipixel/core';
import {
  GeneratorRegistry, WeaponGenerator, BuildingGenerator, TerrainGenerator,
  NatureGenerator, CharacterGenerator, CreatureGenerator, ArmorGenerator,
  ItemGenerator, VFXGenerator, UIGenerator, EquipmentGenerator, PropsGenerator,
} from '@unipixel/generators';

function createRegistry(): GeneratorRegistry {
  const registry = new GeneratorRegistry();
  const generators = [
    new WeaponGenerator(), new BuildingGenerator(), new TerrainGenerator(),
    new NatureGenerator(), new CharacterGenerator(), new CreatureGenerator(),
    new ArmorGenerator(), new ItemGenerator(), new VFXGenerator(),
    new UIGenerator(), new EquipmentGenerator(), new PropsGenerator(),
  ];
  for (const gen of generators) {
    registry.register(gen);
  }
  return registry;
}

export class GeneratorStore {
  registry = $state(createRegistry());
  current = $state<IGenerator | null>(null);
  params = $state<ParamValues>({});
  schema = $state<ParamSchema>({});
  isGenerating = $state(false);
  seed = $state(42);
  palette = $state(new PaletteManager());

  constructor() {
    // Register Eastern palette as default
    this.palette.registerPreset('EASTERN', createEasternPalette());
    this.palette.setPalette('EASTERN');

    // Select first generator
    const all = this.registry.getAll();
    if (all.length > 0) {
      this.select(all[0]!);
    }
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
