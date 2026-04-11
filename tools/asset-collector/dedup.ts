import { createHash } from 'crypto';
import fs from 'fs';

export class Deduplicator {
  private hashes = new Set<string>();
  private filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as string[];
      for (const h of data) this.hashes.add(h);
    }
  }

  isNew(buffer: Buffer): boolean {
    const hash = createHash('sha256').update(buffer).digest('hex');
    if (this.hashes.has(hash)) return false;
    this.hashes.add(hash);
    return true;
  }

  save(): void {
    fs.writeFileSync(this.filePath, JSON.stringify([...this.hashes]));
  }

  get count(): number {
    return this.hashes.size;
  }
}
