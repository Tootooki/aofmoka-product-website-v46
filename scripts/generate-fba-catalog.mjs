import { copyFile, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const [inventoryPath, mappingPath, imageSourceDirectory] = process.argv.slice(2);

if (!inventoryPath || !mappingPath || !imageSourceDirectory) {
  throw new Error(
    "Usage: node scripts/generate-fba-catalog.mjs <manage-fba-inventory.txt> <SKUWAY_MAPPING.csv> <SKUWAY image directory>",
  );
}

const root = path.resolve(import.meta.dirname, "..");
const sizeOrder = ["MEDIUM", "LARGE", "XLARGE"];
const attribution =
  "maas=maas_adg_BB79A945F56B216408CF5CDD520DC489_afap_abs&ref_=aa_maas&tag=maas";

const productIdentity = {
  "01_ts1": ["Hawaii Palms", "TROPICAL"],
  "01_tss1": ["Hawaii Palms", "TROPICAL"],
  "03_ts3": ["Flame Splash", "ANIMALS"],
  "03_tss3": ["Flame Splash", "ANIMALS"],
  "04_ts4": ["Palm Square", "TROPICAL"],
  "05_ts5": ["Splash Party", "ANIMALS"],
  "05_tss5": ["Splash Party", "ANIMALS"],
  "06_ts6": ["Ulia Team", "ART"],
  "07_ts7": ["Neon Cats", "ANIMALS"],
  "08_ts8": ["Face Dragon", "ART"],
  "13_ts13": ["Lion Jungle", "ANIMALS"],
  "13_tss13": ["Lion Jungle", "ANIMALS"],
  "14_ts14": ["Dream Away", "ART"],
  "15_ts15": ["Leopard Africa", "ANIMALS"],
  "15_tss15": ["Leopard Africa", "ANIMALS"],
  "16_ts16": ["Majestic Elephant", "ANIMALS"],
  "17_ts17": ["Paradise Palms", "TROPICAL"],
  "23_ts23": ["Drip City", "COSMIC"],
  "24_ts24": ["Nation Chief", "ART"],
  "25_ts25": ["Acid Cream", "ART"],
  "25_tsm25": ["Acid Cream", "ART"],
  "26_ts26": ["Color Fingerprint", "ART"],
  "28_ts28": ["White Spot", "ART"],
  "29_ts29": ["Cosmic Color", "COSMIC"],
  "32_ts32": ["Blue Lagoon", "TROPICAL"],
  "33_ts33": ["Palm Vibes", "TROPICAL"],
  "34_ts34": ["Your Rainbow", "ART"],
  "35_ts35": ["Sugar Sayings", "COSMIC"],
  "36_ts36": ["Color Splash", "ART"],
  "37_ts37": ["Ganesh Energy", "ART"],
  "38_ts38": ["New Reality", "ART"],
  "39_ts39": ["Cosmic White", "COSMIC"],
  "40_ts40": ["Moka Creation", "ART"],
  "41_ts41": ["Cosmic Black", "COSMIC"],
  "43_ts43": ["Liquid Art", "ART"],
  "46_tsm46": ["Cotton Candy", "ART"],
  "47_tsm47": ["Green Fairy", "ART"],
  "48_tsm48": ["Palm Leaf", "TROPICAL"],
  "49_tsm49": ["Face Mask", "ART"],
  "51_tsm51": ["Myth Creation", "ART"],
  "53_tsm53": ["Glow Lamp", "COSMIC"],
  TSM1001: ["Psychedelic Swirl", "ART"],
  TSM1002: ["Comet Plasma", "COSMIC"],
  TSM1003: ["Teal Gradient", "ART"],
  TSM1006: ["Teal Turquoise", "ART"],
  TSM1007: ["UV Splash", "ART"],
  TSM1010: ["Young Mama", "ART"],
  TSM1011: ["Quantum Aurora", "COSMIC"],
  TSM1012: ["Different Same", "ART"],
  TSM104: ["Paint Splatter", "ART"],
  TSM2000: ["Green Sunrise", "ART"],
};

const preferredOrder = [
  "51_tsm51",
  "07_ts7",
  "16_ts16",
  "37_ts37",
  "13_tss13",
  "25_tsm25",
  "15_tss15",
  "24_ts24",
  "29_ts29",
  "05_ts5",
  "01_tss1",
  "49_tsm49",
  "23_ts23",
  "14_ts14",
  "41_ts41",
  "03_ts3",
  "48_tsm48",
  "53_tsm53",
  "32_ts32",
  "46_tsm46",
];

function parseTable(text, delimiter) {
  const [headerLine, ...lines] = text.trim().split(/\r?\n/);
  const headers = headerLine.split(delimiter);
  return lines.map((line) => {
    const cells = line.split(delimiter);
    return Object.fromEntries(headers.map((header, index) => [header, cells[index] ?? ""]));
  });
}

function familyAndSize(sku) {
  const legacy = sku.match(/^(\d+_(?:ts|tss|tsm)\d+)_(Mediuml?|Large|X_Large)_/i);
  if (legacy) {
    const rawSize = legacy[2].toLowerCase();
    return {
      family: legacy[1],
      size: rawSize.startsWith("medium") ? "MEDIUM" : rawSize === "large" ? "LARGE" : "XLARGE",
    };
  }

  const modern = sku.match(/^(TSM\d+)(XL|M|L)_/i);
  if (modern) {
    return {
      family: modern[1].toUpperCase(),
      size: modern[2].toUpperCase() === "M" ? "MEDIUM" : modern[2].toUpperCase() === "L" ? "LARGE" : "XLARGE",
    };
  }

  throw new Error(`Unsupported SKU format: ${sku}`);
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function serializeObject(value) {
  return JSON.stringify(value).replace(/"([A-Z]+)":/g, "$1:");
}

const [inventoryText, mappingText] = await Promise.all([
  readFile(inventoryPath, "utf8"),
  readFile(mappingPath, "utf8"),
]);

const inventoryRows = parseTable(inventoryText, "\t").filter(
  (row) => row["afn-listing-exists"] === "Yes" && Number(row["afn-fulfillable-quantity"]) > 0,
);
const mappingRows = parseTable(mappingText, ",");
const mainImageBySku = new Map(
  mappingRows
    .filter((row) => row.IMAGE_ROLE === "MAIN")
    .map((row) => [row.CHILD_SKU, row.SKUWAY_FILENAME]),
);

const families = new Map();
for (const row of inventoryRows) {
  const { family, size } = familyAndSize(row.sku);
  const identity = productIdentity[family];
  const sourceImage = mainImageBySku.get(row.sku);
  if (!identity) throw new Error(`Missing product identity for ${family}`);
  if (!sourceImage) throw new Error(`Missing MAIN image mapping for ${row.sku}`);

  const current = families.get(family) ?? {
    family,
    name: identity[0],
    category: identity[1],
    sourceImage,
    sizes: {},
  };
  if (current.sourceImage !== sourceImage) {
    throw new Error(`Family ${family} maps to multiple MAIN images`);
  }
  if (current.sizes[size]) throw new Error(`Duplicate ${family} ${size}`);
  current.sizes[size] = row.asin;
  families.set(family, current);
}

const missingFamilies = Object.keys(productIdentity).filter((family) => !families.has(family));
if (missingFamilies.length) throw new Error(`Identity entries without FBA stock: ${missingFamilies.join(", ")}`);

const orderIndex = new Map(preferredOrder.map((family, index) => [family, index]));
const products = [...families.values()]
  .sort((a, b) => {
    const aPreferred = orderIndex.get(a.family) ?? Number.MAX_SAFE_INTEGER;
    const bPreferred = orderIndex.get(b.family) ?? Number.MAX_SAFE_INTEGER;
    return aPreferred - bPreferred || a.family.localeCompare(b.family, undefined, { numeric: true });
  })
  .map((product) => {
    const slug = `${slugify(product.name)}-${slugify(product.family)}`;
    const sizes = Object.fromEntries(sizeOrder.filter((size) => product.sizes[size]).map((size) => [size, product.sizes[size]]));
    return { ...product, slug, image: `${slug}.jpg`, sizes };
  });

const publicProductDirectory = path.join(root, "public/products");
const docsProductDirectory = path.join(root, "docs/products");
for (const directory of [publicProductDirectory, docsProductDirectory]) {
  await mkdir(directory, { recursive: true });
  const generatedImages = (await readdir(directory)).filter((name) => name.endsWith(".jpg"));
  await Promise.all(generatedImages.map((name) => rm(path.join(directory, name))));
}

for (const product of products) {
  const source = path.join(imageSourceDirectory, product.sourceImage);
  await Promise.all([
    copyFile(source, path.join(publicProductDirectory, product.image)),
    copyFile(source, path.join(docsProductDirectory, product.image)),
  ]);
}

const productLines = products.map(
  ({ slug, name, category, image, sizes }) =>
    `  { slug: ${JSON.stringify(slug)}, name: ${JSON.stringify(name)}, category: ${JSON.stringify(category)}, image: ${JSON.stringify(image)}, sizes: ${serializeObject(sizes)} },`,
);

const typeScriptCatalog = `export type ProductSize = "MEDIUM" | "LARGE" | "XLARGE";

export type Product = {
  slug: string;
  name: string;
  category: "ANIMALS" | "ART" | "COSMIC" | "TROPICAL";
  image: string;
  sizes: Partial<Record<ProductSize, string>>;
};

export const attribution =
  ${JSON.stringify(attribution)};

// Generated from the read-only Manage FBA Inventory report on 2026-08-15.
// Only child ASINs with AFN fulfillable quantity greater than zero are included.
export const products: Product[] = [
${productLines.join("\n")}
];

export const productSizes: ProductSize[] = ${JSON.stringify(sizeOrder)};

export function amazonLink(asin: string) {
  return \`https://www.amazon.com/dp/\${asin}?th=1&psc=1&\${attribution}\`;
}
`;

const browserCatalog = `window.AOFMOKA = {
  attribution: ${JSON.stringify(attribution)},
  sizes: ${JSON.stringify(sizeOrder)},
  // Generated from the read-only Manage FBA Inventory report on 2026-08-15.
  products: [
${productLines.join("\n")}
  ],
};

window.AOFMOKA.amazonLink = (asin) => \`https://www.amazon.com/dp/\${asin}?th=1&psc=1&\${window.AOFMOKA.attribution}\`;
`;

await Promise.all([
  writeFile(path.join(root, "app/products.ts"), typeScriptCatalog),
  writeFile(path.join(root, "docs/products.js"), browserCatalog),
]);

const asinCount = products.reduce((count, product) => count + Object.keys(product.sizes).length, 0);
console.log(`Generated ${products.length} product cards with ${asinCount} in-stock child ASINs.`);
