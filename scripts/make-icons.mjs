// Generates every icon from the real app icon, public/brand/app-icon.png (1024x1024, square,
// copied from the app project). The source file is only READ, never written.
//   public/brand/app-icon-{60,120,180,512}.{png,webp}  square, no baked corners (CSS rounds them)
//   public/apple-touch-icon.png                          180x180 square (iOS rounds it itself)
//   public/favicon.ico (16/32/48) and favicon-32.png     with iOS-style rounded corners, because
//                                                        browser tabs show favicons as plain squares
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const SRC = 'public/brand/app-icon.png';
const before = await sharp(SRC).metadata();

for (const size of [60, 120, 180, 512]) {
  await sharp(SRC).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/brand/app-icon-${size}.png`);
  await sharp(SRC).resize(size, size).webp({ quality: 88, effort: 6 }).toFile(`public/brand/app-icon-${size}.webp`);
}
await sharp(SRC).resize(180, 180).png({ compressionLevel: 9 }).toFile('public/apple-touch-icon.png');

// Rounded square (corner radius 22.37% of the size, the iOS icon ratio) with transparent corners.
async function roundedIcon(size) {
  const r = size * 0.2237;
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="#fff"/></svg>`,
  );
  return sharp(SRC).resize(size, size).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
}

await writeFile('public/favicon-32.png', await roundedIcon(32));

// ICO container holding PNG images.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(roundedIcon));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile('public/favicon.ico', Buffer.concat([header, ...pngs]));

const after = await sharp(SRC).metadata();
if (after.width !== before.width || after.height !== before.height) throw new Error('app-icon.png changed');
console.log(`Source ${SRC} ${after.width}x${after.height} (unchanged). Wrote app-icon-{60,120,180,512}.{png,webp}, apple-touch-icon.png, favicon.ico, favicon-32.png`);
