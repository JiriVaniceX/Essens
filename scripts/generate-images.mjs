// Vygeneruje ilustrační „produktové fotografie“ (SVG) pro všechny produkty v products.json.
// Spuštění: node scripts/generate-images.mjs
// Ve skutečném nasazení se nahradí reálnými fotografiemi – stačí změnit cestu v poli "image".
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const products = JSON.parse(readFileSync(join(root, 'src/data/products.json'), 'utf8'));
const outDir = join(root, 'public/images');
mkdirSync(outDir, { recursive: true });

// [světlá, tmavá] barva tekutiny + barva pozadí podle hlavní vonné rodiny
const palette = {
  floral: { liquid: ['#f7c6d0', '#d9788f'], bg: '#fbf1f3' },
  fruity: { liquid: ['#ffd3a8', '#f08a5d'], bg: '#fdf3ea' },
  fresh: { liquid: ['#cdeef0', '#5fb3c2'], bg: '#eef7f8' },
  woody: { liquid: ['#e2cba6', '#9c7349'], bg: '#f6f0e7' },
  oriental: { liquid: ['#e9b872', '#8a4b2a'], bg: '#f7eee4' },
};

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function bottle(gender, [light, dark], id) {
  // Tvar flakonu se liší podle určení – zaoblený (dámské), hranatý (pánské), válcový (unisex).
  const body =
    gender === 'female'
      ? '<path d="M150 150 C 95 160 80 210 80 260 C 80 330 110 360 200 360 C 290 360 320 330 320 260 C 320 210 305 160 250 150 Z"/>'
      : gender === 'male'
        ? '<rect x="95" y="150" width="210" height="210" rx="14"/>'
        : '<rect x="115" y="140" width="170" height="220" rx="60"/>';
  const cap =
    gender === 'female'
      ? '<ellipse cx="200" cy="118" rx="42" ry="30" fill="#2b2b2b"/>'
      : gender === 'male'
        ? '<rect x="160" y="88" width="80" height="50" rx="4" fill="#1e1e1e"/>'
        : '<rect x="170" y="84" width="60" height="58" rx="28" fill="#c9a96e"/>';
  return `
  <defs>
    <linearGradient id="liq-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <linearGradient id="shine-${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.55"/>
      <stop offset="0.35" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="clip-${id}">${body}</clipPath>
  </defs>
  <ellipse cx="200" cy="372" rx="130" ry="12" fill="#000" opacity="0.08"/>
  <rect x="182" y="132" width="36" height="24" fill="#d8d8d8"/>
  <g clip-path="url(#clip-${id})">
    <rect x="60" y="130" width="280" height="240" fill="#ffffff" opacity="0.6"/>
    <rect x="60" y="185" width="280" height="190" fill="url(#liq-${id})"/>
    <rect x="60" y="130" width="280" height="240" fill="url(#shine-${id})"/>
  </g>
  <g fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="3">${body}</g>
  ${cap}`;
}

for (const p of products) {
  const { liquid, bg } = palette[p.families[0]] ?? palette.fresh;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${escape(p.name)}">
  <rect width="400" height="400" fill="${bg}"/>
  ${bottle(p.gender, liquid, p.id)}
  <rect x="130" y="262" width="140" height="44" rx="2" fill="#ffffff" opacity="0.92"/>
  <text x="200" y="281" text-anchor="middle" font-family="Georgia, serif" font-size="13" letter-spacing="2" fill="#1a1a1a">ESSENS</text>
  <text x="200" y="297" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" letter-spacing="1" fill="#555">${escape(p.name.toUpperCase())}</text>
</svg>
`;
  writeFileSync(join(outDir, `${p.id}.svg`), svg);
}
console.log(`Vygenerováno ${products.length} obrázků do public/images`);
