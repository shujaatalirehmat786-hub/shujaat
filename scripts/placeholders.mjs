// Generates Altitude-styled placeholder SVGs with correct aspect ratios. Run: node scripts/placeholders.mjs
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("public/placeholders", { recursive: true });

const palettes = [
  ["#1A0F0A", "#3A1C12", "#FF5A1F"],
  ["#0E1A33", "#24406B", "#6EE7F9"],
  ["#1D4A9E", "#2C62C4", "#F2EFE8"],
  ["#0B1240", "#1B1F5E", "#C6F36B"],
  ["#0F2C6B", "#1A3F8A", "#FF5A1F"],
  ["#070B2C", "#0D1246", "#6EE7F9"],
];

function frame(w, h, [a, b, acc], title, sub, seed) {
  let r = seed * 9301 + 49297;
  const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const blocks = Array.from({ length: 9 }, (_, i) => {
    const x = 140 + (i % 3) * ((w - 280) / 3);
    const y = 220 + Math.floor(i / 3) * ((h - 380) / 3);
    const bw = (w - 280) / 3 - 30;
    const bh = (h - 380) / 3 - 30;
    return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="rgba(255,255,255,${0.03 + rnd() * 0.06})" stroke="rgba(242,239,232,0.18)"/>
      <rect x="${x + 20}" y="${y + 20}" width="${bw * (0.3 + rnd() * 0.5)}" height="10" rx="5" fill="${i % 4 === 0 ? acc : "rgba(242,239,232,0.35)"}"/>
      <rect x="${x + 20}" y="${y + 44}" width="${bw * (0.5 + rnd() * 0.3)}" height="6" rx="3" fill="rgba(242,239,232,0.18)"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(242,239,232,0.06)"/></pattern></defs>
<rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#grid)"/>
<rect x="100" y="110" width="${w - 200}" height="${h - 200}" rx="10" fill="rgba(2,2,5,0.35)" stroke="rgba(242,239,232,0.25)"/>
<circle cx="130" cy="140" r="6" fill="${acc}"/><circle cx="150" cy="140" r="6" fill="rgba(242,239,232,0.3)"/><circle cx="170" cy="140" r="6" fill="rgba(242,239,232,0.3)"/>
<rect x="200" y="132" width="${w * 0.35}" height="16" rx="8" fill="rgba(242,239,232,0.1)"/>
${blocks}
<g font-family="monospace" fill="rgba(242,239,232,0.75)" font-size="22" letter-spacing="4">
<text x="100" y="70">${title.toUpperCase()}</text>
<text x="${w - 100}" y="70" text-anchor="end">${sub}</text>
<text x="100" y="${h - 40}" font-size="18" fill="rgba(242,239,232,0.5)">PLACEHOLDER // REPLACE WITH ${w}×${h} SCREENSHOT</text>
</g>
<path d="M60 40v40M40 60h40M${w - 60} ${h - 40}v-40M${w - 40} ${h - 60}h-40" stroke="${acc}" stroke-width="2"/>
</svg>`;
}

const slugs = [
  "dallas-apartment-communities",
  "aonepos-web-modernisation",
  "conversion-landing-pages",
  "custom-nextjs-interfaces",
  "woocommerce-store-launch",
  "zero-downtime-migrations",
];
slugs.forEach((s, i) =>
  writeFileSync(`public/placeholders/payload-${s}.svg`, frame(1600, 1000, palettes[i], s.replace(/-/g, " "), `P-${String(i + 1).padStart(2, "0")}`, i + 1)),
);
[1, 2, 3].forEach((n) =>
  writeFileSync(`public/placeholders/gallery-${n}.svg`, frame(1600, 1000, palettes[(n + 2) % 6], `gallery ${n}`, `SCREEN ${n}`, n + 10)),
);

// Portrait 4:5 inspection placeholder
writeFileSync(
  "public/placeholders/portrait.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 2000" width="1600" height="2000">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a14"/><stop offset="1" stop-color="#120a08"/></linearGradient>
<radialGradient id="l" cx="0.35" cy="0.25" r="0.8"><stop offset="0" stop-color="#ff9a5a" stop-opacity="0.35"/><stop offset="1" stop-color="#ff9a5a" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="2000" fill="url(#g)"/><rect width="1600" height="2000" fill="url(#l)"/>
<g fill="#0a0605" opacity="0.9"><circle cx="800" cy="760" r="270"/><path d="M300 2000c0-420 220-700 500-700s500 280 500 700z"/></g>
<g stroke="rgba(242,239,232,0.35)" fill="none" stroke-width="2"><circle cx="800" cy="760" r="330" stroke-dasharray="8 10"/><path d="M800 300v120M800 1100v120M340 760h120M1140 760h120"/></g>
<g font-family="monospace" fill="rgba(242,239,232,0.7)" font-size="42" letter-spacing="8"><text x="120" y="160">SUBJECT 01</text><text x="1480" y="1900" text-anchor="end">PORTRAIT PENDING · 1600×2000</text></g>
</svg>`,
);
console.log("placeholders written");
