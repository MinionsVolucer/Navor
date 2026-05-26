import sharp from 'sharp';
import { stat } from 'node:fs/promises';

const src = 'public/Imagens/site-bg.png';
const out = 'public/Imagens/site-bg.webp';

const before = (await stat(src)).size;
await sharp(src)
  .webp({ quality: 75, effort: 6 })
  .toFile(out);
const after = (await stat(out)).size;

const kib = (n) => (n / 1024).toFixed(1) + ' KiB';
console.log(`${src}: ${kib(before)} → ${out}: ${kib(after)} (${((1 - after / before) * 100).toFixed(1)}% smaller)`);
