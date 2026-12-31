// A colorway without a `back` photo simply shows no Front/Back toggle.
// To mark a color sold out, add `soldOut: true` to that colorway. The product
// page then shows "Sold Out", checkout refuses it, and Google is told it is
// out of stock. Remove the line (or set it to false) when it is back.
//
// To hide a color everywhere (collection, product page, home, sitemap, Google
// feed, checkout) without deleting it, add `hidden: true` to that colorway.
// Remove the line to bring it back.
// Every bag is currently sold as a preorder. Set to false once stock arrives;
// that removes the tag across the site and restores the "Add to Bag" button.
export const PREORDER = true;
// Shown beside every preorder (product page, bag, Stripe checkout). Update when the ship window changes.
export const SHIP_DATE = "Late January 2027";
// Last day of the ship window, for Google Merchant Center / structured data.
export const SHIP_DATE_ISO = "2027-01-31";

const ALL_LINES = [
  {
    id: "intrecciato",
    category: "woven",
    name: "Trellara Portfolio Clutch",
    subtitle: "Woven Leather",
    // Describes the bag in photo alt text, the image sitemap and llms.txt.
    photoDescription: "hand-woven leather portfolio clutch with three button pockets",
    material: "Hand-woven calfskin, trellara technique",
    description:
      "Constructed entirely by hand using the signature trellara weaving technique, each portfolio clutch is made with meticulous handwork. The supple calfskin strips are woven by hand, creating a structure that is simultaneously architectural and yielding.",
    details: [
      "Size: 19.5 in wide x 10.5 in high",
      "Hand-woven calfskin in the trellara technique",
      "3 pockets accessorized with leather-covered dome buttons",
      "Large front pocket",
      "Interior pocket, interior zip pocket and slip pockets",
    ],
    price: 248,
    heroImage:
      "/images/products/aani-trellara-portfolio-clutch-emerald-front.webp",
    colorways: [
      {
        id: "noir",
        label: "Noir",
        swatch: "#1a1a1a",
        front: "/images/products/aani-trellara-portfolio-clutch-noir-front.webp",
        back:  "/images/products/aani-trellara-portfolio-clutch-noir-back.webp",
      },
      {
        id: "espresso",
        label: "Espresso",
        hidden: true,
        swatch: "#3b2314",
        front: "/images/products/7c0c46de0-m.webp",
        back:  "/images/products/23c56172f-m.webp",
      },
      {
        id: "cognac",
        label: "Cognac",
        swatch: "#b5763a",
        front: "/images/products/aani-trellara-portfolio-clutch-cognac-front.webp",
        back:  "/images/products/aani-trellara-portfolio-clutch-cognac-back.webp",
      },
      {
        id: "emerald",
        label: "Emerald",
        swatch: "#3f7a45",
        front: "/images/products/aani-trellara-portfolio-clutch-emerald-front.webp",
        back:  "/images/products/aani-trellara-portfolio-clutch-emerald-back.webp",
      },
      {
        id: "stone",
        label: "Fog",
        swatch: "#8a9fa3",
        front: "/images/products/aani-trellara-portfolio-clutch-fog-front.webp",
        back:  "/images/products/aani-trellara-portfolio-clutch-fog-back.webp",
      },
      {
        id: "cobalt",
        label: "Cobalt Blue",
        hidden: true,
        swatch: "#174789",
        front: "/images/products/e47c92d15-g.webp",
        back:  "/images/products/a93b6e2d5.webp",
      },
      {
        id: "winter-green",
        label: "Winter Green",
        hidden: true,
        swatch: "#244830",
        front: "/images/products/8f3a1c6d0-g.webp",
        back:  "/images/products/4b8d0f6e3-g.webp",
      },
    ],
  },
  {
    id: "liscio",
    category: "smooth",
    name: "Liscio Clutch",
    subtitle: "Pebbled Leather",
    photoDescription: "pebbled leather clutch with three button pockets",
    material: "Full-grain pebbled calfskin",
    description:
      "The Liscio presents the purest expression of the leather itself — full-grain calfskin with a natural pebbled grain and a soft matte finish. Its clean lines and three button pockets let the material speak for itself.",
    details: [
      "Full-grain pebbled calfskin",
      "Soft matte finish",
      "3 pockets accessorized with leather-covered dome buttons",
      "Large front pocket",
      "Interior pocket, interior zip pocket and slip pockets",
    ],
    price: 198,
    heroImage:
      "/images/products/aani-liscio-clutch-noir-front.webp",
    colorways: [
      {
        id: "noir",
        label: "Noir",
        swatch: "#1a1a1a",
        front: "/images/products/aani-liscio-clutch-noir-front.webp",
        back:  "/images/products/aani-liscio-clutch-noir-back.webp",
      },
      {
        id: "espresso",
        label: "Espresso",
        hidden: true,
        swatch: "#3b2314",
        front: "/images/products/74ed2f359.webp",
        back:  "/images/products/23c56172f-m.webp",
      },
      {
        id: "cognac",
        label: "Cognac",
        swatch: "#b5763a",
        front: "/images/products/aani-liscio-clutch-cognac-front.webp",
        back:  "/images/products/aani-liscio-clutch-cognac-back.webp",
      },
      {
        id: "winter-green",
        label: "Winter Green",
        hidden: true,
        swatch: "#244830",
        front: "/images/products/6caf9e7d2.webp",
        back:  "/images/products/5a78d83b9.webp",
      },
      {
        id: "stone",
        label: "Fog",
        hidden: true,
        swatch: "#a09b93",
        front: "/images/products/1e6d26e8c.webp",
        back:  "/images/products/528e27e9e.webp",
      },
    ],
  },
  {
    id: "trellara-flap",
    category: "woven",
    name: "Trivette Clutch",
    subtitle: "Woven Leather",
    photoDescription: "hand-woven leather flap clutch with a leather-covered dome button",
    material: "Hand-woven leather, trellara technique",
    description:
      "A hand-woven flap clutch in the signature trellara technique. Soft leather piping frames the flap, which closes over an oversized leather-covered dome button. Inside, a leather-lined zip pocket carries the debossed AANI mark.",
    details: [
      "Size: 17.5 in wide x 6 in high x 5 in deep",
      "Hand-woven leather in the trellara technique, woven inside the flap too",
      "Leather piping around the flap",
      "Oversized leather-covered dome button; lift the bottom of the flap to open",
      "Leather-lined zip pocket with debossed AANI mark",
    ],
    price: 348,
    heroImage:
      "/images/products/aani-trivette-clutch-vienna-fog-front.webp",
    colorways: [
      {
        id: "fog",
        label: "Vienna Fog",
        swatch: "#819298",
        front: "/images/products/aani-trivette-clutch-vienna-fog-front.webp",
      back: "/images/products/aani-trivette-clutch-vienna-fog-back.webp",
      bottom: "/images/products/aani-trivette-clutch-vienna-fog-bottom.webp",
      },
      {
        id: "cobalt-blue",
        label: "Cobalt Blue",
        hidden: true,
        swatch: "#3e6696",
        front: "/images/products/c54196418.webp",
      back: "/images/products/f421f14a8.webp",
      bottom: "/images/products/84ea8e166.webp",
      },
      {
        id: "vienna-tan",
        label: "Vienna Tan",
        swatch: "#844f34",
        front: "/images/products/aani-trivette-clutch-vienna-tan-front.webp",
      back: "/images/products/aani-trivette-clutch-vienna-tan-back.webp",
      bottom: "/images/products/aani-trivette-clutch-vienna-tan-bottom.webp",
      },
      {
        id: "vienna-navy",
        label: "Vienna Navy",
        hidden: true,
        swatch: "#34414c",
        front: "/images/products/eed01b200.webp",
      back: "/images/products/ade015231.webp",
      bottom: "/images/products/8a44ad2b9.webp",
      },
      {
        id: "vienna-olive",
        label: "Vienna Olive",
        hidden: true,
        swatch: "#56594a",
        front: "/images/products/d886415c0.webp",
      back: "/images/products/2aa5090a1.webp",
      bottom: "/images/products/996d62ad3.webp",
      },
      {
        id: "vienna-brown",
        label: "Vienna Brown",
        hidden: true,
        swatch: "#594f49",
        front: "/images/products/07e0b15dd.webp",
      back: "/images/products/799dcfa2c.webp",
      bottom: "/images/products/25570071d.webp",
      },
      {
        id: "vienna-black",
        label: "Vienna Black",
        swatch: "#1c1c1e",
        front: "/images/products/aani-trivette-clutch-vienna-black-front.webp",
      back: "/images/products/aani-trivette-clutch-vienna-black-back.webp",
      bottom: "/images/products/aani-trivette-clutch-vienna-black-bottom.webp",
      },
      {
        id: "emerald",
        label: "Emerald",
        swatch: "#218f68",
        front: "/images/products/aani-trivette-clutch-emerald-front.webp",
        back: "/images/products/aani-trivette-clutch-emerald-back.webp",
        bottom: "/images/products/aani-trivette-clutch-emerald-bottom.webp",
      },
      {
        id: "winter-green",
        label: "Winter Green",
        hidden: true,
        swatch: "#244830",
        front: "/images/products/tv-forest-green.webp",
        back: "/images/products/tv-forest-green-back.webp",
        bottom: "/images/products/tv-forest-green-bottom.webp",
      },
    ],
  },
];

// Everything else in the site reads this: lines and colorways marked `hidden` are dropped.
export const COLLECTION_LINES = ALL_LINES.filter((line) => !line.hidden).map((line) => ({
  ...line,
  colorways: line.colorways.filter((cw) => !cw.hidden),
}));

// Product photos, in display order, with descriptive alt text. The site, the
// Product structured data, the image sitemap and llms.txt all read this, so a
// photo's description stays the same everywhere Google and AI search see it.
const VIEW_TEXT = { front: "front view", back: "back view", bottom: "underside view" };
export const PHOTO_VIEWS = ["front", "back", "bottom"];

export function photoAlt(line, colorway, view = "front") {
  const desc = line.photoDescription ? `, ${line.photoDescription}` : "";
  return `AANI ${line.name} in ${colorway.label}${desc}, ${VIEW_TEXT[view] || view}`;
}

export function productPhotos(line, colorway) {
  return PHOTO_VIEWS.filter((view) => colorway[view]).map((view) => ({
    view,
    src: colorway[view],
    alt: photoAlt(line, colorway, view),
  }));
}
