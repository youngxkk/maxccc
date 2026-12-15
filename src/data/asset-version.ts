import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const cache = new Map<string, string>();

/** Append a build-time content hash (?v=...) to a static file in public/ for instant cache busting. */
export function versionedAsset(publicPath: string): string {
  let versioned = cache.get(publicPath);
  if (!versioned) {
    const filePath = resolve(process.cwd(), "public", publicPath.replace(/^\//, ""));
    const hash = createHash("sha256").update(readFileSync(filePath)).digest("hex").slice(0, 8);
    versioned = `${publicPath}?v=${hash}`;
    cache.set(publicPath, versioned);
  }
  return versioned;
}
