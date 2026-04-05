import sharp from "sharp";
import { writeFile } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

const iconSvg = `
<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a12"/>
      <stop offset="50%" style="stop-color:#1a0a2e"/>
      <stop offset="100%" style="stop-color:#050510"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="1024" height="1024" fill="url(#g)"/>
  <polygon points="512,180 780,380 680,700 344,700 244,380" fill="none" stroke="#00f5ff" stroke-width="8" filter="url(#glow)"/>
  <polygon points="512,280 660,420 600,580 424,580 364,420" fill="none" stroke="#ff00aa" stroke-width="6"/>
  <text x="512" y="880" text-anchor="middle" fill="#39ff14" font-family="sans-serif" font-size="42" font-weight="bold">NEON</text>
</svg>`;

const thumbSvg = `
<svg width="1200" height="628" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#120018"/>
      <stop offset="100%" style="stop-color:#000814"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="628" fill="url(#bg)"/>
  <rect x="40" y="40" width="1120" height="548" fill="none" stroke="#a855f7" stroke-width="3" rx="12"/>
  <text x="600" y="200" text-anchor="middle" fill="#22d3ee" font-family="sans-serif" font-size="56" font-weight="bold">THE ROOM SERIES</text>
  <text x="600" y="280" text-anchor="middle" fill="#f472b6" font-family="sans-serif" font-size="32">Cyberpunk chambers on Base</text>
  <circle cx="300" cy="420" r="60" fill="none" stroke="#39ff14" stroke-width="4"/>
  <circle cx="600" cy="420" r="60" fill="none" stroke="#00f5ff" stroke-width="4"/>
  <circle cx="900" cy="420" r="60" fill="none" stroke="#e879f9" stroke-width="4"/>
</svg>`;

async function main() {
  const iconBuf = await sharp(Buffer.from(iconSvg)).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
  const thumbBuf = await sharp(Buffer.from(thumbSvg)).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
  await writeFile(join(publicDir, "app-icon.jpg"), iconBuf);
  await writeFile(join(publicDir, "app-thumbnail.jpg"), thumbBuf);
  console.log("Wrote public/app-icon.jpg and public/app-thumbnail.jpg", iconBuf.length, thumbBuf.length);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
