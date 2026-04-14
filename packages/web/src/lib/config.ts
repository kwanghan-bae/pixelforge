// packages/web/src/lib/config.ts

/**
 * Asset base URL — points to local /assets in dev, R2 bucket in production.
 * Set via VITE_ASSET_BASE_URL environment variable.
 * Trailing slash is stripped.
 */
const raw = import.meta.env.VITE_ASSET_BASE_URL as string | undefined;
export const ASSET_BASE_URL = raw ? raw.replace(/\/+$/, '') : '/assets';

/** Build full asset path from relative path like "packs/pack_oga_0/preview.png" */
export function assetUrl(relativePath: string): string {
  return `${ASSET_BASE_URL}/${relativePath}`;
}
