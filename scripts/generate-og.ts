import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;
const OUTPUT = resolve(process.cwd(), 'public', 'og-cover.png');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <radialGradient id="glow" cx="82%" cy="0%" r="78%">
      <stop offset="0" stop-color="#7C3AED" stop-opacity="0.4" />
      <stop offset="1" stop-color="#7C3AED" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#A78BFA" stroke-opacity="0.07" stroke-width="1" />
    </pattern>
    <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#A78BFA" stop-opacity="0.9" />
      <stop offset="1" stop-color="#8B5CF6" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="#08060D" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)" />

  <rect x="72" y="72" width="72" height="72" rx="18" fill="#100C18" stroke="#3C3150" stroke-width="1.5" />
  <text x="108" y="119" text-anchor="middle" font-family="Space Grotesk, DejaVu Sans, sans-serif" font-size="28" font-weight="700" letter-spacing="1" fill="#F5F3FF">VF</text>

  <text x="${WIDTH - 72}" y="104" text-anchor="end" font-family="ui-monospace, DejaVu Sans Mono, monospace" font-size="15" letter-spacing="3" fill="#A1A1AA">PORTFÓLIO · 2026</text>

  <text x="72" y="316" font-family="Space Grotesk, DejaVu Sans, sans-serif" font-size="94" font-weight="700" letter-spacing="-3" fill="#F5F3FF">VALLIER<tspan fill="#A78BFA">.</tspan>FLUX</text>

  <text x="72" y="374" font-family="Space Grotesk, DejaVu Sans, sans-serif" font-size="34" font-weight="400" fill="#A1A1AA">Yohan Vallier</text>

  <rect x="72" y="416" width="260" height="2" fill="url(#rule)" />

  <text x="72" y="482" font-family="ui-monospace, DejaVu Sans Mono, monospace" font-size="24" font-weight="600" letter-spacing="7" fill="#A78BFA">CODE. DATA. AUTOMATION.</text>

  <text x="72" y="566" font-family="ui-monospace, DejaVu Sans Mono, monospace" font-size="16" letter-spacing="1" fill="#A1A1AA">React 19 · TypeScript · Vite 7</text>
  <text x="${WIDTH - 72}" y="566" text-anchor="end" font-family="ui-monospace, DejaVu Sans Mono, monospace" font-size="16" letter-spacing="1" fill="#A1A1AA">WCAG 2.2 AA · Lighthouse CI</text>
</svg>`;

mkdirSync(resolve(process.cwd(), 'public'), { recursive: true });

const info = await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9, palette: true })
  .toFile(OUTPUT);

console.log(
  JSON.stringify({
    event: 'og_cover',
    level: 'info',
    result: 'success',
    width: info.width,
    height: info.height,
    bytes: info.size,
    path: 'public/og-cover.png',
  }),
);
