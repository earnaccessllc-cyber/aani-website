// Writes dist/llms.txt after `vite build`: a plain-text guide to the site for AI
// search and assistants (ChatGPT, Claude, Perplexity, Google AI). It is built
// from src/lib/collectionData.js, so styles, colorways, prices and photos stay
// current on every deploy. https://llmstxt.org
import { writeFileSync } from "node:fs";
import { COLLECTION_LINES, PREORDER, SHIP_DATE, productPhotos } from "../src/lib/collectionData.js";

const SITE_URL = "https://aanimetier.com";
const url = (path) => `${SITE_URL}${path.endsWith("/") ? path : `${path}/`}`;

const styleNames = COLLECTION_LINES.map((l) => `the ${l.name}`);
const styleList =
  styleNames.length > 1 ? `${styleNames.slice(0, -1).join(", ")} and ${styleNames.at(-1)}` : styleNames[0];

const lines = [
  "# AANI Métier",
  "",
  `> AANI Métier (AANI) is a luxury leather goods house making clutches and handbags by hand in premium leather, from the first cut to the final stitch. The collection includes ${styleList}, each in a limited number of colorways. Prices are in USD.${PREORDER ? ` Every piece is currently sold as a preorder, shipping ${SHIP_DATE}.` : ""}`,
  "",
  "## Main pages",
  "",
  `- [Home](${url("/")}): brand overview of AANI Métier and its handmade leather clutches`,
  `- [Full collection](${url("/collection")}): every style and colorway currently offered, with prices`,
  "",
];

for (const line of COLLECTION_LINES) {
  lines.push(`## Products: ${line.name} (${line.material}, USD ${line.price})`, "");
  lines.push(line.description, "");
  for (const cw of line.colorways) {
    const photos = productPhotos(line, cw)
      .map((p) => `[${p.view} photo](${SITE_URL}${p.src})`)
      .join(", ");
    lines.push(
      `- [${line.name} in ${cw.label}](${url(`/collection/${line.id}/${cw.id}`)}): ${cw.label} ${line.photoDescription || "leather clutch"}${cw.soldOut ? " (sold out)" : ""}. Photos: ${photos}`,
    );
  }
  lines.push("");
}

lines.push(
  "## About",
  "",
  `- [About Us](${url("/about")}): who AANI is`,
  `- [Métier](${url("/metier")}): how each piece is made by hand, materials and craft`,
  `- [Atelier](${url("/atelier")}): the AANI Métier atelier and its makers`,
  `- [Stockists](${url("/stockists")}): where to buy AANI Métier pieces`,
  `- [Press](${url("/press")}): press kit, fact sheet, images; contact press@aanimetier.com`,
  "",
  "## Policies",
  "",
  `- [Returns and refunds](${url("/returns")}): unused pieces in original condition may be returned within 14 days of delivery; return shipping is paid by the customer`,
  "",
);

writeFileSync("dist/llms.txt", lines.join("\n"));
console.log(`llms.txt: wrote ${COLLECTION_LINES.reduce((n, l) => n + l.colorways.length, 0)} products`);
