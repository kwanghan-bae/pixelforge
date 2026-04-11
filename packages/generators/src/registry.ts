import type { IGenerator, GeneratorCategory } from '@pixelforge/core';

export class GeneratorRegistry {
  private generators = new Map<string, IGenerator>();

  register(generator: IGenerator): void {
    this.generators.set(generator.meta.id, generator);
  }

  get(id: string): IGenerator | undefined {
    return this.generators.get(id);
  }

  getByCategory(category: GeneratorCategory): IGenerator[] {
    return [...this.generators.values()].filter((g) => g.meta.category === category);
  }

  getAll(): IGenerator[] {
    return [...this.generators.values()];
  }

  getCategories(): GeneratorCategory[] {
    const categories = new Set(this.getAll().map((g) => g.meta.category));
    return [...categories];
  }
}
