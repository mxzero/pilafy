/**
 * Generates pilafy arrow icons (black background, yellow arrow).
 * Run: node scripts/generate-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'assets', 'images');
fs.mkdirSync(outDir, { recursive: true });

function arrowSvg(size) {
  const stroke = Math.round(size * 0.09);
  const pad = Math.round(size * 0.22);
  const x1 = pad;
  const y = size / 2;
  const x2 = size - pad;
  const head = Math.round(size * 0.16);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#000000"/>
  <line x1="${x1}" y1="${y}" x2="${x2 - head}" y2="${y}" stroke="#FFCC22" stroke-width="${stroke}" stroke-linecap="round"/>
  <polyline points="${x2 - head},${y - head} ${x2},${y} ${x2 - head},${y + head}" fill="none" stroke="#FFCC22" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

const sizes = [
  ['icon.png', 1024],
  ['android-icon-foreground.png', 1024],
  ['splash-icon.png', 512],
  ['favicon.png', 48],
];

for (const [name, size] of sizes) {
  const svg = Buffer.from(arrowSvg(size));
  await sharp(svg).png().toFile(path.join(outDir, name));
  console.log('wrote', name);
}
