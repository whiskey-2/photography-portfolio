import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import crypto from "node:crypto";

/**
 * Read-only image dimension extraction.
 *
 * Sharp is used ONLY for `.metadata()` — a read-only, ~1ms/image operation
 * that never re-encodes the JPEG. The user uploads camera JPEGs; we never
 * touch their bytes. Conversion to AVIF/WebP happens at serve time via
 * Next/Image on Vercel's edge.
 *
 * Cache is keyed by SHA-256 of the absolute path. Stored at
 * `.cache/photo-portfolio/sizes.json` so re-builds only read new images.
 */

const CACHE_DIR = path.join(process.cwd(), ".cache", "photo-portfolio");
const CACHE_FILE = path.join(CACHE_DIR, "sizes.json");

type SizeCache = Record<string, { width: number; height: number }>;

function loadCache(): SizeCache {
  try {
    const raw = fs.readFileSync(CACHE_FILE, "utf8");
    return JSON.parse(raw) as SizeCache;
  } catch {
    return {};
  }
}

function saveCache(cache: SizeCache): void {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), "utf8");
}

function keyFor(absolutePath: string): string {
  return crypto.createHash("sha256").update(absolutePath).digest("hex");
}

/**
 * Returns intrinsic `{ width, height }` for the JPEG at `publicPath`
 * (a path relative to `/public`). Used by `lib/projects.ts` at build time
 * to populate `<Image width height>` for zero CLS. Falls back to 3:2 if
 * sharp cannot read the file (an unreadable image never breaks the build).
 *
 * Cache key includes the file's mtime so a replaced JPEG at the same path
 * re-extracts dimensions on next build. Stored at `.cache/photo-portfolio/sizes.json`.
 */
export async function getImageSizeAsync(
  publicPath: string
): Promise<{ width: number; height: number }> {
  const absolutePath = path.join(process.cwd(), "public", publicPath);
  const stats = fs.statSync(absolutePath);
  const cache = loadCache();
  const key = `${keyFor(absolutePath)}:${stats.mtimeMs}`;

  if (cache[key]) return cache[key];

  let size: { width: number; height: number };
  try {
    const meta = await sharp(absolutePath).metadata();
    if (meta.width && meta.height) {
      size = { width: meta.width, height: meta.height };
    } else {
      throw new Error("no dimensions in metadata");
    }
  } catch (err) {
    console.warn(
      `[image-sizes] could not read ${publicPath}: ${(err as Error).message}`
    );
    size = { width: 1600, height: 1067 }; // 3:2 fallback prevents build break
  }

  cache[key] = size;
  const stalePrefix = keyFor(absolutePath) + ":";
  for (const k of Object.keys(cache)) {
    if (k.startsWith(stalePrefix) && k !== key) delete cache[k];
  }
  saveCache(cache);
  return size;
}
