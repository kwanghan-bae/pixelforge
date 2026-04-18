// tools/asset-collector/kenney-collector.ts
// Kenney.nl CC0 pack collector.
//
// Each pack is downloaded as a ZIP, extracted into memory, and its PNGs
// are saved under /data/packs/pack_kenney_<hash>/ using the same layout
// as the OGA collector.  classifyType + sprite-extractor handle the rest.
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import AdmZip from 'adm-zip';
import sharp from 'sharp';
import { Deduplicator } from './dedup.js';
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';
import { classifyType } from './classify.js';
import { PACKS_DIR, INDEX_DIR, HASH_FILE } from './paths.js';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const BASE = 'https://kenney.nl';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const HEADERS = { 'User-Agent': 'PixelForge-Collector/5.0 (asset-hub; open-source)' };
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const DELAY_MS = 500;

// Curated list of verified pixel-art Kenney pack slugs. Extend as needed.
// Each entry must be tested (pack page resolves, ZIP link extractable).
export const KENNEY_PACKS: string[] = [
  'tiny-dungeon',
  'tiny-town',
  'pixel-platformer',
  'pixel-shmup',
  '1-bit-platformer-pack',
  'monochrome-rpg',
  'pixel-ui-pack',
  'pixel-line-platformer',
  'pixel-platformer-industrial-expansion',
  'pixel-platformer-food-expansion',
];

export function kenneyPackId(slug: string): string {
  return `pack_kenney_${crypto.createHash('md5').update(slug).digest('hex').slice(0, 8)}`;
}

export function extractZipUrl(html: string): string | null {
  const m = html.match(/https:\/\/kenney\.nl\/media\/pages\/assets\/[^"'\s]+\.zip/);
  return m ? m[0] : null;
}

// Placeholder exports to prevent TypeScript errors on unused imports during stub phase
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _unused = { fs, path, AdmZip, sharp, Deduplicator, extractSprites, classifyType, PACKS_DIR, INDEX_DIR, HASH_FILE };
