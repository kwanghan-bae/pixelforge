import { describe, it, expect } from 'vitest';
import { classifyType } from './classify.js';

describe('classifyType', () => {
  it('creature keywords route to characters even when "tileset" is in the title', () => {
    expect(classifyType('scifi creature tileset mini 32x32 scifi creature icons', '', '')).toBe('characters');
    expect(classifyType('monster pack', '', '')).toBe('characters');
    expect(classifyType('animated orcs', '', '')).toBe('characters');
  });

  it('icons route to icons, not tilesets, when both keywords present', () => {
    expect(classifyType('16x16 weapon rpg icons', '', '')).toBe('icons');
    expect(classifyType('skill icon pack for tilesets', '', '')).toBe('icons');
  });

  it('explicit terrain/wall titles route to tilesets', () => {
    expect(classifyType('16x16 fantasy tileset', '', '')).toBe('tilesets');
    expect(classifyType('castle tiles for rpgs', '', '')).toBe('tilesets');
    expect(classifyType('top down dungeon tileset', '', '')).toBe('tilesets');
    expect(classifyType('stone brick wall pack', '', '')).toBe('tilesets');
  });

  it('happy path: typical titles land in the right bucket', () => {
    expect(classifyType('tiny 16 expanded character sprites', '', '')).toBe('characters');
    expect(classifyType('classic hero', '', '')).toBe('characters');
    expect(classifyType('cute monster sprite sheet', '', '')).toBe('characters');
    expect(classifyType('camp fire animation for rpgs', '', '')).toBe('effects');
    expect(classifyType('ui button pack', '', '')).toBe('ui');
    expect(classifyType('fontlarge', '', '')).toBe('fonts');
    expect(classifyType('potions 9', '', '')).toBe('objects');
    expect(classifyType('32x sword icon', '', '')).toBe('icons');
  });

  it('tags field contributes to the decision', () => {
    // Title is ambiguous; tag disambiguates.
    expect(classifyType('pack 42', 'creature', '')).toBe('characters');
    expect(classifyType('pack 42', 'tileset terrain', '')).toBe('tilesets');
  });

  it('searchCategory contributes when title/tags are silent', () => {
    expect(classifyType('unnamed', '', 'character')).toBe('characters');
    expect(classifyType('unnamed', '', 'tileset')).toBe('tilesets');
  });

  it('unknown content falls through to objects', () => {
    expect(classifyType('asdf qwer', '', '')).toBe('objects');
  });
});
