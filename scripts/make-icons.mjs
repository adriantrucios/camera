// One-off: renders the app icon SVG to the PNG sizes the web manifest and iOS
// expect, into public/icons. Uses sharp, which Next already ships for image
// optimisation. Run with `node scripts/make-icons.mjs` after editing the SVG.
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "icons");
mkdirSync(outDir, { recursive: true });

// fullBleed: square background for maskable / iOS icons; otherwise rounded.
function iconSvg(fullBleed) {
  const radius = fullBleed ? 0 : 96;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radius}" fill="#121820"/>
  <rect x="196" y="126" width="120" height="60" rx="18" fill="#f7fafc"/>
  <rect x="86" y="166" width="340" height="230" rx="36" fill="#f7fafc"/>
  <circle cx="256" cy="281" r="86" fill="#121820"/>
  <circle cx="256" cy="281" r="62" fill="none" stroke="#c41e3a" stroke-width="18"/>
  <circle cx="256" cy="281" r="28" fill="#2f6f9f"/>
  <circle cx="372" cy="214" r="16" fill="#c41e3a"/>
</svg>`;
}

const targets = [
  { file: "icon-192.png", size: 192, fullBleed: false },
  { file: "icon-512.png", size: 512, fullBleed: false },
  { file: "icon-maskable-512.png", size: 512, fullBleed: true },
  { file: "apple-touch-icon.png", size: 180, fullBleed: true },
];

for (const { file, size, fullBleed } of targets) {
  await sharp(Buffer.from(iconSvg(fullBleed))).resize(size, size).png().toFile(join(outDir, file));
  console.log(`make-icons: wrote public/icons/${file} (${size}px)`);
}
