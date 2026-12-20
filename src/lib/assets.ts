import fs from 'node:fs';
import path from 'node:path';

const PUBLIC = path.join(process.cwd(), 'public');
const IMAGE_EXTS = ['.svg', '.png', '.webp', '.jpg', '.jpeg', '.gif'];

/**
 * Resolve a file in /public from a path without its extension,
 * e.g. "figures/sbi/posterior-pairplot" -> "/figures/sbi/posterior-pairplot.png".
 * Returns null if no matching file exists yet. Runs at build time, so the
 * published site never links to a file that isn't there.
 */
/**
 * Prefix a site path with the deploy base (e.g. "/portfolio").
 * Always use this for internal links: url('/research/') -> '/portfolio/research/'.
 * External links (http..., mailto:) pass through unchanged.
 */
export function url(p: string): string {
  if (/^([a-z]+:|#)/i.test(p)) return p;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return base + (p.startsWith('/') ? p : '/' + p);
}

export function findAsset(stem: string, exts: string[] = IMAGE_EXTS): string | null {
  const clean = stem.replace(/^\/+/, '');
  for (const ext of exts) {
    for (const e of [ext, ext.toUpperCase()]) {
      if (fs.existsSync(path.join(PUBLIC, clean + e))) return url('/' + clean + e);
    }
  }
  return null;
}

/** True only under `npm run dev`; placeholders and TODO notes show only there. */
export const isDev = import.meta.env.DEV;
