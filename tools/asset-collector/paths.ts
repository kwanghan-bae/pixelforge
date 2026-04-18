// Single source of truth for collector-tool filesystem paths.
//
// Packs live outside Svelte's static/ so adapter-static does not copy
// 364 k files into the build. The web app serves them via a Vite dev
// middleware in development and via VITE_ASSET_BASE_URL (e.g. R2) in
// production.
//
// Indices (type lists) stay in static/ because they are small JSONs that
// SSR / prerender needs at build time.
import path from 'path';

export const PACKS_DIR = path.resolve('data/packs');
export const INDEX_DIR = path.resolve('packages/web/static/assets/index');
export const HASH_FILE = path.resolve('data/.dedup.json');
export const VISITED_DIR = path.resolve('data/reference-rules/.visited');
