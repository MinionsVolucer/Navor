// One-shot: convert public/generated/navor-card-*.png to compressed WebP.
// Target: max 1200px on the long edge, quality 78. Removes the original PNG.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dir = path.join(process.cwd(), 'public', 'generated');
const files = (await fs.readdir(dir)).filter((f) => f.toLowerCase().endsWith('.png'));

console.log(`Processing ${files.length} PNGs in ${dir}...`);

let totalIn = 0;
let totalOut = 0;

for (const f of files) {
  const src = path.join(dir, f);
  const dst = path.join(dir, f.replace(/\.png$/i, '.webp'));
  const before = (await fs.stat(src)).size;
  totalIn += before;

  await sharp(src)
    .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(dst);

  const after = (await fs.stat(dst)).size;
  totalOut += after;
  await fs.unlink(src);

  const kb = (n) => Math.round(n / 1024);
  console.log(`  ${f.padEnd(24)}  ${kb(before).toString().padStart(5)} KB -> ${kb(after).toString().padStart(4)} KB  (${Math.round((1 - after / before) * 100)}% smaller)`);
}

const mb = (n) => (n / 1024 / 1024).toFixed(1);
console.log(`\nTotal: ${mb(totalIn)} MB -> ${mb(totalOut)} MB  (${Math.round((1 - totalOut / totalIn) * 100)}% smaller)`);
