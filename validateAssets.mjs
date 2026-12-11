import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootPath = fileURLToPath(new URL('./src/assets/images/', import.meta.url));

function walk(directory) {
  return readdirSync(directory).flatMap((name) => {
    const fullPath = join(directory, name);
    return statSync(fullPath).isDirectory() ? walk(fullPath) : [fullPath];
  });
}

const files = walk(rootPath);
const webpFiles = files.filter((file) => extname(file).toLowerCase() === '.webp');

assert(webpFiles.length >= 700, `Expected extensive local illustration coverage, found ${webpFiles.length}`);

for (const file of webpFiles) {
  const data = readFileSync(file);
  assert.equal(data.subarray(8, 12).toString('ascii'), 'WEBP', `Invalid WebP asset: ${file}`);
  assert(data.length > 1000, `Suspiciously small image asset: ${file}`);
}

console.log(`Illustration assets: ${webpFiles.length} valid local WebP files verified.`);
