// Vygeneruje ilustrační „produktové fotografie“ (SVG) pro všechny produkty v products.json.
// Spuštění: npm run images
// Ve skutečném nasazení se nahradí reálnými fotografiemi – stačí změnit cestu v poli "image".
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const products = JSON.parse(readFileSync(join(root, 'src/data/products.json'), 'utf8'));
const outDir = join(root, 'public/images');
mkdirSync(outDir, { recursive: true });

/* ---------- Tvary flakonů (plátno 400×400, tělo zhruba v oblasti y 130–360) ---------- */
// label: šířka a svislá pozice štítku, aby se vešel do tvaru
const SHAPES = {
  round: {
    body: '<path d="M150 150 C 95 160 80 210 80 260 C 80 330 110 360 200 360 C 290 360 320 330 320 260 C 320 210 305 160 250 150 Z"/>',
    label: { w: 140, y: 262 },
  },
  square: { body: '<rect x="95" y="150" width="210" height="210" rx="14"/>', label: { w: 140, y: 262 } },
  capsule: { body: '<rect x="115" y="140" width="170" height="220" rx="60"/>', label: { w: 130, y: 262 } },
  slim: { body: '<rect x="140" y="150" width="120" height="210" rx="22"/>', label: { w: 96, y: 270 } },
  hexagon: {
    body: '<polygon points="200,148 300,195 300,315 200,362 100,315 100,195"/>',
    label: { w: 140, y: 255 },
  },
  flask: {
    body: '<path d="M175 150 L225 150 L300 295 Q 318 360 255 360 L145 360 Q 82 360 100 295 Z"/>',
    label: { w: 130, y: 285 },
  },
  oval: { body: '<ellipse cx="200" cy="262" rx="108" ry="100"/>', label: { w: 140, y: 250 } },
  arch: { body: '<path d="M110 360 L110 235 A 90 90 0 0 1 290 235 L290 360 Z"/>', label: { w: 140, y: 270 } },
  trapezoid: { body: '<polygon points="135,150 265,150 310,360 90,360"/>', label: { w: 130, y: 270 } },
  barrel: { body: '<rect x="100" y="172" width="200" height="188" rx="38"/>', label: { w: 140, y: 255 } },
};

/* ---------- Uzávěry (spodní hrana zhruba y 135, kde začíná hrdlo) ---------- */
const CAPS = {
  ball: (c) => `<circle cx="200" cy="108" r="30" fill="${c}"/><circle cx="190" cy="98" r="8" fill="#fff" opacity="0.35"/>`,
  dome: (c) => `<ellipse cx="200" cy="116" rx="42" ry="28" fill="${c}"/>`,
  block: (c) => `<rect x="160" y="86" width="80" height="50" rx="4" fill="${c}"/>`,
  cylinder: (c) => `<rect x="172" y="80" width="56" height="58" rx="6" fill="${c}"/><rect x="172" y="80" width="14" height="58" fill="#fff" opacity="0.25"/>`,
  tall: (c) => `<rect x="182" y="52" width="36" height="86" rx="4" fill="${c}"/>`,
  gem: (c) => `<polygon points="200,66 236,98 222,138 178,138 164,98" fill="${c}"/><polygon points="200,66 236,98 200,104 164,98" fill="#fff" opacity="0.25"/>`,
  disc: (c) => `<rect x="138" y="110" width="124" height="26" rx="13" fill="${c}"/>`,
};

const METAL = { black: '#1e1e1e', gold: '#c9a96e', silver: '#b9bec4', white: '#f4f1ec', copper: '#b8734a', navy: '#1f3561' };

/* ---------- Vzhled každého produktu: tvar, uzávěr, barva tekutiny a pozadí ---------- */
const DESIGNS = {
  'rose-lumiere': { shape: 'round', cap: 'dome', capColor: METAL.gold, liquid: ['#f9cdd6', '#e0798f'], bg: '#fbeff2' },
  'jasmine-noir': { shape: 'hexagon', cap: 'gem', capColor: METAL.black, liquid: ['#c9a6e3', '#4b2a5c'], bg: '#f1ecf6' },
  'peach-blossom': { shape: 'oval', cap: 'ball', capColor: METAL.gold, liquid: ['#ffd9b8', '#f2875c'], bg: '#fff2e8' },
  'velvet-amber': { shape: 'arch', cap: 'cylinder', capColor: METAL.gold, liquid: ['#f2b062', '#8a2f1f'], bg: '#f8ebdf' },
  'iris-poudre': { shape: 'slim', cap: 'disc', capColor: METAL.silver, liquid: ['#e3d9f5', '#8f7cc8'], bg: '#f2eff8' },
  'citrus-bloom': { shape: 'flask', cap: 'ball', capColor: METAL.white, liquid: ['#fff3a6', '#f2bb1f'], bg: '#fffbe6' },
  'cedar-code': { shape: 'square', cap: 'block', capColor: METAL.black, liquid: ['#e2c8a0', '#7d5530'], bg: '#f3ece2' },
  'ocean-drift': { shape: 'capsule', cap: 'tall', capColor: METAL.silver, liquid: ['#c4e8f7', '#2f7fb8'], bg: '#eaf4fa' },
  'black-oud': { shape: 'trapezoid', cap: 'gem', capColor: METAL.gold, liquid: ['#5e5a57', '#141414'], bg: '#ebe8e4' },
  'bergamot-blue': { shape: 'slim', cap: 'block', capColor: METAL.navy, liquid: ['#b3cbef', '#284a8a'], bg: '#ebf0f8' },
  'spice-route': { shape: 'barrel', cap: 'disc', capColor: METAL.copper, liquid: ['#eca772', '#9a3f1c'], bg: '#f8ece3' },
  'green-apple-rush': { shape: 'round', cap: 'tall', capColor: METAL.black, liquid: ['#ddf3a6', '#5ea832'], bg: '#f1f8e6' },
  'white-tea': { shape: 'capsule', cap: 'dome', capColor: METAL.silver, liquid: ['#f5eed8', '#bfa77a'], bg: '#e9eee6' },
  'santal-silk': { shape: 'arch', cap: 'block', capColor: METAL.gold, liquid: ['#f3e0c6', '#c39260'], bg: '#f7f0e6' },
  'fig-garden': { shape: 'hexagon', cap: 'ball', capColor: '#5c6e3c', liquid: ['#dccbe6', '#6b4a7a'], bg: '#eff3e6' },
};
const FALLBACK = { shape: 'square', cap: 'block', capColor: METAL.black, liquid: ['#e7e1d8', '#a8864f'], bg: '#f6f1ea' };

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function renderSvg(product) {
  const d = DESIGNS[product.id] ?? FALLBACK;
  if (!DESIGNS[product.id]) console.warn(`Produkt ${product.id} nemá vlastní design, použije se výchozí.`);
  const { body, label } = SHAPES[d.shape];
  const [light, dark] = d.liquid;
  const id = product.id;
  const labelX = 200 - label.w / 2;
  const nameSize = label.w < 120 ? 7.5 : 9;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${escape(product.name)}">
  <defs>
    <linearGradient id="liq-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <linearGradient id="shine-${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0.55"/>
      <stop offset="0.35" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.85" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.12"/>
    </linearGradient>
    <radialGradient id="bg-${id}" cx="0.5" cy="0.45" r="0.7">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.7"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clip-${id}">${body}</clipPath>
  </defs>
  <rect width="400" height="400" fill="${d.bg}"/>
  <rect width="400" height="400" fill="url(#bg-${id})"/>
  <ellipse cx="200" cy="370" rx="130" ry="12" fill="#000" opacity="0.08"/>
  <rect x="184" y="128" width="32" height="34" fill="#dcdcdc"/>
  <g clip-path="url(#clip-${id})">
    <rect x="60" y="120" width="280" height="260" fill="#ffffff" opacity="0.6"/>
    <rect x="60" y="190" width="280" height="190" fill="url(#liq-${id})"/>
    <rect x="60" y="120" width="280" height="260" fill="url(#shine-${id})"/>
  </g>
  <g fill="none" stroke="#ffffff" stroke-opacity="0.85" stroke-width="3">${body}</g>
  ${CAPS[d.cap](d.capColor)}
  <rect x="${labelX}" y="${label.y}" width="${label.w}" height="44" rx="2" fill="#ffffff" opacity="0.93"/>
  <text x="200" y="${label.y + 19}" text-anchor="middle" font-family="Georgia, serif" font-size="13" letter-spacing="2" fill="#1a1a1a">ESSENS</text>
  <text x="200" y="${label.y + 35}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${nameSize}" letter-spacing="1" fill="#555">${escape(product.name.toUpperCase())}</text>
</svg>
`;
}

for (const p of products) writeFileSync(join(outDir, `${p.id}.svg`), renderSvg(p));
console.log(`Vygenerováno ${products.length} obrázků do public/images`);
