// packages/web/src/lib/stores/studio.svelte.ts
import type { IGenerator, ParamSchema } from '@pixelforge/core';

export class StudioStore {
  isOpen = $state(false);
  currentAsset = $state<{ id: string; category: string; seed: number; generator: IGenerator } | null>(null);
  params = $state<Record<string, unknown>>({});
  schema = $state<ParamSchema>({});
  variations = $state<string[]>([]); // thumbnail data URLs

  open(asset: { id: string; category: string; seed: number; generator: IGenerator }) {
    this.currentAsset = asset;
    this.schema = asset.generator.getSchema();
    this.params = Object.fromEntries(
      Object.entries(this.schema).map(([k, v]) => [k, v.value]),
    );
    this.params['seed'] = asset.seed;
    this.variations = [];
    this.isOpen = true;
  }

  close() {
    this.isOpen = false;
    this.currentAsset = null;
  }

  updateParam(key: string, value: unknown) {
    this.params = { ...this.params, [key]: value };
  }

  setVariations(thumbs: string[]) {
    this.variations = thumbs;
  }
}
