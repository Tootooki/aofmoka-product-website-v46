export type ProductSize = "MEDIUM" | "LARGE" | "XLARGE";

export type Product = {
  slug: string;
  name: string;
  category: "ANIMALS" | "ART" | "COSMIC" | "TROPICAL";
  image: string;
  sizes: Partial<Record<ProductSize, string>>;
};

export const attribution =
  "maas=maas_adg_BB79A945F56B216408CF5CDD520DC489_afap_abs&ref_=aa_maas&tag=maas";

// Generated from the read-only Manage FBA Inventory report on 2026-08-15.
// Only child ASINs with AFN fulfillable quantity greater than zero are included.
export const products: Product[] = [
  { slug: "myth-creation-51-tsm51", name: "Myth Creation", category: "ART", image: "myth-creation-51-tsm51.jpg", sizes: {MEDIUM:"B082Z9X4K8",LARGE:"B082ZBP9SJ",XLARGE:"B082Z9Z1NY"} },
  { slug: "neon-cats-07-ts7", name: "Neon Cats", category: "ANIMALS", image: "neon-cats-07-ts7.jpg", sizes: {MEDIUM:"B071XLHJH5",LARGE:"B071H2FYKB",XLARGE:"B071KNM7BG"} },
  { slug: "majestic-elephant-16-ts16", name: "Majestic Elephant", category: "ANIMALS", image: "majestic-elephant-16-ts16.jpg", sizes: {MEDIUM:"B07PG2RLWR",LARGE:"B07PG2STJM",XLARGE:"B07PF4PRZ7"} },
  { slug: "ganesh-energy-37-ts37", name: "Ganesh Energy", category: "ART", image: "ganesh-energy-37-ts37.jpg", sizes: {MEDIUM:"B07S8V1DFW",LARGE:"B07S9XJNNZ",XLARGE:"B07S8W8217"} },
  { slug: "lion-jungle-13-tss13", name: "Lion Jungle", category: "ANIMALS", image: "lion-jungle-13-tss13.jpg", sizes: {MEDIUM:"B07K2W5R92",LARGE:"B07K3158CZ",XLARGE:"B07K2ZJKSC"} },
  { slug: "acid-cream-25-tsm25", name: "Acid Cream", category: "ART", image: "acid-cream-25-tsm25.jpg", sizes: {MEDIUM:"B082ZB4GJ6",LARGE:"B082ZBKXMX",XLARGE:"B082ZB96LZ"} },
  { slug: "leopard-africa-15-tss15", name: "Leopard Africa", category: "ANIMALS", image: "leopard-africa-15-tss15.jpg", sizes: {MEDIUM:"B07K2Z86D7",LARGE:"B07K2ZH8K5",XLARGE:"B07K2XZBXC"} },
  { slug: "nation-chief-24-ts24", name: "Nation Chief", category: "ART", image: "nation-chief-24-ts24.jpg", sizes: {MEDIUM:"B07PH7822R",LARGE:"B07PH79HD7",XLARGE:"B07PH79X4L"} },
  { slug: "cosmic-color-29-ts29", name: "Cosmic Color", category: "COSMIC", image: "cosmic-color-29-ts29.jpg", sizes: {MEDIUM:"B07S8W6YDZ",LARGE:"B07S7VNZ73",XLARGE:"B07SDB6P7B"} },
  { slug: "splash-party-05-ts5", name: "Splash Party", category: "ANIMALS", image: "splash-party-05-ts5.jpg", sizes: {MEDIUM:"B071KNCG1B",LARGE:"B071KN23DH",XLARGE:"B072KVSPVL"} },
  { slug: "hawaii-palms-01-tss1", name: "Hawaii Palms", category: "TROPICAL", image: "hawaii-palms-01-tss1.jpg", sizes: {MEDIUM:"B07K2X8KQZ",LARGE:"B07K2YFDDT",XLARGE:"B07K2YXLJ4"} },
  { slug: "face-mask-49-tsm49", name: "Face Mask", category: "ART", image: "face-mask-49-tsm49.jpg", sizes: {MEDIUM:"B082ZB83QV",LARGE:"B082ZBGRL7",XLARGE:"B082ZBSZBG"} },
  { slug: "drip-city-23-ts23", name: "Drip City", category: "COSMIC", image: "drip-city-23-ts23.jpg", sizes: {MEDIUM:"B07PKCW9SD",LARGE:"B07PKCM37Z",XLARGE:"B07PG2STDG"} },
  { slug: "dream-away-14-ts14", name: "Dream Away", category: "ART", image: "dream-away-14-ts14.jpg", sizes: {MEDIUM:"B07B31D4DC",LARGE:"B07B3KQJ1M",XLARGE:"B07B3PT1K3"} },
  { slug: "cosmic-black-41-ts41", name: "Cosmic Black", category: "COSMIC", image: "cosmic-black-41-ts41.jpg", sizes: {MEDIUM:"B07S8V88PF",LARGE:"B07S8W3ZQS",XLARGE:"B07S8VFJG5"} },
  { slug: "flame-splash-03-ts3", name: "Flame Splash", category: "ANIMALS", image: "flame-splash-03-ts3.jpg", sizes: {MEDIUM:"B071H2N3FY",LARGE:"B071XLLPCL",XLARGE:"B072219QZR"} },
  { slug: "palm-leaf-48-tsm48", name: "Palm Leaf", category: "TROPICAL", image: "palm-leaf-48-tsm48.jpg", sizes: {MEDIUM:"B082ZBZ1ZY",LARGE:"B082Z9RDN4",XLARGE:"B082ZBGB7M"} },
  { slug: "glow-lamp-53-tsm53", name: "Glow Lamp", category: "COSMIC", image: "glow-lamp-53-tsm53.jpg", sizes: {MEDIUM:"B082ZBMM43",LARGE:"B082Z9Q91K",XLARGE:"B082Z9PJRD"} },
  { slug: "blue-lagoon-32-ts32", name: "Blue Lagoon", category: "TROPICAL", image: "blue-lagoon-32-ts32.jpg", sizes: {MEDIUM:"B07S8TQ4FC",LARGE:"B07S9XBV52",XLARGE:"B07S7VY81Y"} },
  { slug: "cotton-candy-46-tsm46", name: "Cotton Candy", category: "ART", image: "cotton-candy-46-tsm46.jpg", sizes: {MEDIUM:"B082XJJKH5",LARGE:"B082XK4B4F",XLARGE:"B082XJBBX7"} },
  { slug: "hawaii-palms-01-ts1", name: "Hawaii Palms", category: "TROPICAL", image: "hawaii-palms-01-ts1.jpg", sizes: {MEDIUM:"B0711R43RK",LARGE:"B071F86Z29",XLARGE:"B072J2538R"} },
  { slug: "flame-splash-03-tss3", name: "Flame Splash", category: "ANIMALS", image: "flame-splash-03-tss3.jpg", sizes: {MEDIUM:"B07K2Z3YRH",LARGE:"B07K2YN1VP",XLARGE:"B07K2YH7WK"} },
  { slug: "palm-square-04-ts4", name: "Palm Square", category: "TROPICAL", image: "palm-square-04-ts4.jpg", sizes: {MEDIUM:"B071XL8YYJ",LARGE:"B071KN23D8",XLARGE:"B071H2VDYN"} },
  { slug: "splash-party-05-tss5", name: "Splash Party", category: "ANIMALS", image: "splash-party-05-tss5.jpg", sizes: {MEDIUM:"B07K2YD1BK",LARGE:"B07K2XGYLX",XLARGE:"B07K2Y9B2Q"} },
  { slug: "ulia-team-06-ts6", name: "Ulia Team", category: "ART", image: "ulia-team-06-ts6.jpg", sizes: {MEDIUM:"B071KNV92D",LARGE:"B071KND88W",XLARGE:"B071KNVDV1"} },
  { slug: "face-dragon-08-ts8", name: "Face Dragon", category: "ART", image: "face-dragon-08-ts8.jpg", sizes: {MEDIUM:"B071H2QGWM",LARGE:"B071H2KYM5",XLARGE:"B071KNFWH2"} },
  { slug: "lion-jungle-13-ts13", name: "Lion Jungle", category: "ANIMALS", image: "lion-jungle-13-ts13.jpg", sizes: {MEDIUM:"B07B2ZXC5Z",LARGE:"B07B2ZZMT3",XLARGE:"B07B2Z7X22"} },
  { slug: "leopard-africa-15-ts15", name: "Leopard Africa", category: "ANIMALS", image: "leopard-africa-15-ts15.jpg", sizes: {MEDIUM:"B07B3NNL5C",LARGE:"B07B3VWWGC",XLARGE:"B07B3ND125"} },
  { slug: "paradise-palms-17-ts17", name: "Paradise Palms", category: "TROPICAL", image: "paradise-palms-17-ts17.jpg", sizes: {MEDIUM:"B07K6R3X1N",LARGE:"B07K6QHBLZ",XLARGE:"B07K6S1F8Y"} },
  { slug: "acid-cream-25-ts25", name: "Acid Cream", category: "ART", image: "acid-cream-25-ts25.jpg", sizes: {MEDIUM:"B07PF4NX5L",LARGE:"B07PG2R7FS",XLARGE:"B07PG2RH71"} },
  { slug: "color-fingerprint-26-ts26", name: "Color Fingerprint", category: "ART", image: "color-fingerprint-26-ts26.jpg", sizes: {MEDIUM:"B07S8VN31B",LARGE:"B07SD531Y3",XLARGE:"B07S8VLVYY"} },
  { slug: "white-spot-28-ts28", name: "White Spot", category: "ART", image: "white-spot-28-ts28.jpg", sizes: {MEDIUM:"B07S8T7YRW",LARGE:"B07S9X3TNQ",XLARGE:"B07S9XC6TV"} },
  { slug: "palm-vibes-33-ts33", name: "Palm Vibes", category: "TROPICAL", image: "palm-vibes-33-ts33.jpg", sizes: {MEDIUM:"B07S8V5QBS",LARGE:"B07SC29PTY",XLARGE:"B07S8W5TMK"} },
  { slug: "your-rainbow-34-ts34", name: "Your Rainbow", category: "ART", image: "your-rainbow-34-ts34.jpg", sizes: {MEDIUM:"B07S8VK1MK",LARGE:"B07S9WXXGM",XLARGE:"B07S8W3BW2"} },
  { slug: "sugar-sayings-35-ts35", name: "Sugar Sayings", category: "COSMIC", image: "sugar-sayings-35-ts35.jpg", sizes: {MEDIUM:"B07S8W3BW3",LARGE:"B07SFM8NFB",XLARGE:"B07S9XDVKR"} },
  { slug: "color-splash-36-ts36", name: "Color Splash", category: "ART", image: "color-splash-36-ts36.jpg", sizes: {MEDIUM:"B07S8TV8BD",LARGE:"B07S9XFXD1",XLARGE:"B07SD5326P"} },
  { slug: "new-reality-38-ts38", name: "New Reality", category: "ART", image: "new-reality-38-ts38.jpg", sizes: {MEDIUM:"B07S8TV8BG",LARGE:"B07S9Y7JPS",XLARGE:"B07S9X868X"} },
  { slug: "cosmic-white-39-ts39", name: "Cosmic White", category: "COSMIC", image: "cosmic-white-39-ts39.jpg", sizes: {MEDIUM:"B07S8V4W9R",LARGE:"B07S8VYWF4",XLARGE:"B07S8VKV2D"} },
  { slug: "moka-creation-40-ts40", name: "Moka Creation", category: "ART", image: "moka-creation-40-ts40.jpg", sizes: {MEDIUM:"B07S7W115C",LARGE:"B07S9WRT9C",XLARGE:"B07S8VRZ6J"} },
  { slug: "liquid-art-43-ts43", name: "Liquid Art", category: "ART", image: "liquid-art-43-ts43.jpg", sizes: {MEDIUM:"B07S9XP8PH",LARGE:"B07S8VJ98K",XLARGE:"B07SFD98CD"} },
  { slug: "green-fairy-47-tsm47", name: "Green Fairy", category: "ART", image: "green-fairy-47-tsm47.jpg", sizes: {MEDIUM:"B082ZBJB8M",LARGE:"B082ZB89KP",XLARGE:"B082ZB66MC"} },
  { slug: "paint-splatter-tsm104", name: "Paint Splatter", category: "ART", image: "paint-splatter-tsm104.jpg", sizes: {MEDIUM:"B0FLW7S9PP",LARGE:"B0FLW8NJMX",XLARGE:"B0FLW8PN9B"} },
  { slug: "psychedelic-swirl-tsm1001", name: "Psychedelic Swirl", category: "ART", image: "psychedelic-swirl-tsm1001.jpg", sizes: {MEDIUM:"B0FLW86ZJK",LARGE:"B0FLW95CB8",XLARGE:"B0FLWBB6MV"} },
  { slug: "comet-plasma-tsm1002", name: "Comet Plasma", category: "COSMIC", image: "comet-plasma-tsm1002.jpg", sizes: {MEDIUM:"B0G474KW6W",XLARGE:"B0G477T7YH"} },
  { slug: "teal-gradient-tsm1003", name: "Teal Gradient", category: "ART", image: "teal-gradient-tsm1003.jpg", sizes: {MEDIUM:"B0G46FS383",LARGE:"B0G46H4MF1",XLARGE:"B0G46D3GPH"} },
  { slug: "teal-turquoise-tsm1006", name: "Teal Turquoise", category: "ART", image: "teal-turquoise-tsm1006.jpg", sizes: {MEDIUM:"B0G46FVK4V",LARGE:"B0G46DMH7H",XLARGE:"B0G46FN5XM"} },
  { slug: "uv-splash-tsm1007", name: "UV Splash", category: "ART", image: "uv-splash-tsm1007.jpg", sizes: {MEDIUM:"B0G469SCJ1",LARGE:"B0G469F2CB",XLARGE:"B0G46G459B"} },
  { slug: "young-mama-tsm1010", name: "Young Mama", category: "ART", image: "young-mama-tsm1010.jpg", sizes: {MEDIUM:"B0G46C5MK8",LARGE:"B0G46JL4MG",XLARGE:"B0G46F3CLV"} },
  { slug: "quantum-aurora-tsm1011", name: "Quantum Aurora", category: "COSMIC", image: "quantum-aurora-tsm1011.jpg", sizes: {MEDIUM:"B0G46N36XS",LARGE:"B0G46P2Q44"} },
  { slug: "different-same-tsm1012", name: "Different Same", category: "ART", image: "different-same-tsm1012.jpg", sizes: {MEDIUM:"B0G46P7XQX",LARGE:"B0G46L4CTG",XLARGE:"B0G46KPQTT"} },
  { slug: "green-sunrise-tsm2000", name: "Green Sunrise", category: "ART", image: "green-sunrise-tsm2000.jpg", sizes: {MEDIUM:"B0G46FN5X9"} },
];

export const productSizes: ProductSize[] = ["MEDIUM","LARGE","XLARGE"];

export function amazonLink(asin: string) {
  return `https://www.amazon.com/dp/${asin}?th=1&psc=1&${attribution}`;
}
