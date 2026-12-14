// Decode built raster assets rather than trusting file extensions or metadata.
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";

async function* images(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* images(path);
    else if (/\.(png|jpe?g|webp|avif)$/i.test(entry.name)) yield path;
  }
}

let count = 0;
for (const directory of ["dist/images", "dist/_astro"]) {
  for await (const path of images(directory)) {
    try {
      await sharp(path, { failOn: "warning" }).raw().toBuffer();
      count += 1;
    } catch (error) {
      throw new Error(`Cannot decode raster asset: ${path}`, { cause: error });
    }
  }
}
const card = "dist/images/social-card.png";
const metadata = await sharp(card).metadata();
assert.equal(metadata.format, "png");
assert.equal(metadata.width, 1200);
assert.equal(metadata.height, 630);
assert.ok((await stat(card)).size < 200_000, "Social card must stay under 200 KB");
assert.ok(count > 0, "Expected raster assets");
console.log(`Decoded ${count} built raster assets; social card is 1200 × 630 PNG.`);
