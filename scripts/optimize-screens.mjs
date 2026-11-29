// Creates optimized .webp copies of every .jpg/.png in public/screens (originals are kept).
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('public/screens');
for (const file of await readdir(dir)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const src = path.join(dir, file);
  const out = path.join(dir, file.replace(/\.(jpe?g|png)$/i, '.webp'));
  await sharp(src).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(out);
  const [a, b] = [await stat(src), await stat(out)];
  console.log(`${file.padEnd(24)} ${(a.size / 1024).toFixed(0).padStart(4)} KB -> ${path.basename(out).padEnd(24)} ${(b.size / 1024).toFixed(0).padStart(4)} KB`);
}
