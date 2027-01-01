// Writes dist/sitemap.xml after `vite build`, listing every style + colorway in
// src/lib/collectionData.js, so bags added there (e.g. via add-bag.mjs) show up
// in the sitemap without editing it by hand.
//
// Each page also lists the photos it shows (Google image sitemap extension), so
// Google Images and AI search find every product and lifestyle photo, including
// back and underside views that only appear after a click.
import { writeFileSync } from "node:fs";
import { COLLECTION_LINES, productPhotos } from "../src/lib/collectionData.js";

const SITE_URL = "https://aanimetier.com";

// Lifestyle and craft photos, by the page that shows them. Keep in sync when a
// photo on these pages is added or renamed.
const HERO = "/aani-trivette-clutch-vienna-black-woven-leather.jpg";
const TAN_LIFESTYLE = "/aani-trivette-clutch-vienna-tan-woven-leather.jpg";
const FOG_LIFESTYLE = "/aani-trivette-clutch-vienna-fog-woven-leather.jpg";
const TRELLARA_FOG_LIFESTYLE = "/images/aani-trellara-portfolio-clutch-fog-woven-leather.webp";
const LEATHER_STRIPS = "/aani-hand-cut-leather-strips-trellara-weave.jpg";

const fronts = COLLECTION_LINES.flatMap((line) => line.colorways.map((cw) => cw.front));

const STATIC_PAGES = [
  { path: "/", changefreq: "weekly", priority: "1.0", images: [HERO, TRELLARA_FOG_LIFESTYLE, TAN_LIFESTYLE] },
  { path: "/collection", changefreq: "weekly", priority: "0.9", images: fronts },
  { path: "/metier", changefreq: "monthly", priority: "0.6", images: [LEATHER_STRIPS] },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/atelier", changefreq: "monthly", priority: "0.6" },
  { path: "/stockists", changefreq: "monthly", priority: "0.5" },
  { path: "/press", changefreq: "monthly", priority: "0.5", images: [TAN_LIFESTYLE, LEATHER_STRIPS, FOG_LIFESTYLE] },
  { path: "/returns", changefreq: "yearly", priority: "0.3" },
];

const productPages = COLLECTION_LINES.flatMap((line) =>
  line.colorways.map((cw) => ({
    path: `/collection/${line.id}/${cw.id}`,
    changefreq: "weekly",
    priority: "0.8",
    images: productPhotos(line, cw).map((p) => p.src),
  })),
);

const escapeXml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const pages = [...STATIC_PAGES, ...productPages];
const urls = pages
  .map((p) => {
    const images = [...new Set(p.images || [])]
      .map((src) => `\n    <image:image>\n      <image:loc>${escapeXml(SITE_URL + src)}</image:loc>\n    </image:image>`)
      .join("");
    return `  <url>
    <loc>${SITE_URL}${p.path.endsWith("/") ? p.path : `${p.path}/`}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>${images}
  </url>`;
  })
  .join("\n");

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`,
);
const imageCount = pages.reduce((n, p) => n + new Set(p.images || []).size, 0);
console.log(`sitemap: wrote ${pages.length} URLs with ${imageCount} image entries`);
