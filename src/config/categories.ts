import type { ConditionGrade } from "@/config/data";

export interface CategoryColourway {
  id: string;
  index: number;
  name: string;
  shortLabel: string;
  stickerExtra?: string;
  tagline: string;
  sampleItem: string;
  sampleCondition: ConditionGrade;
  samplePriceInr: number;
  typicalDistanceKm: number;
  savingLabel: string;
  pickupSpot: string;
  description: string;
  marks: { phrase: string; note: string }[];
  matchNotes: {
    distanceKm: number;
    type: "Exact" | "Similar";
    text: string;
    splatColor: string;
  }[];
  colors: {
    field: string;
    ink: string;
    accent: string;
    rimCoral: string;
    kraft: string;
    hardware: string;
  };
  motif: "stitch" | "zigzag" | "circuit" | "rays" | "ruled" | "stars";
  iconType:
    | "jacket"
    | "sneakers"
    | "phone"
    | "kettle"
    | "books"
    | "kids"
    | "watch"
    | "racquet";
}

export const CATEGORY_COLOURWAYS: CategoryColourway[] = [
  {
    id: "fashion",
    index: 0,
    name: "Fashion & Clothing",
    shortLabel: "FASHION",
    stickerExtra: "Kurtas, denim & outerwear",
    tagline: "Wrong online size? Pass folded outfits and outerwear three streets away.",
    sampleItem: "Folded Denim & Knitwear · M",
    sampleCondition: "New With Tags",
    samplePriceInr: 1400,
    typicalDistanceKm: 1.4,
    savingLabel: "58% below MRP",
    pickupSpot: "Indiranagar 100ft Rd Café",
    description:
      "Ordered online, tried once at home, never returned in time. Folded clothes stay crisp and a neighbour picks them up the same evening.",
    marks: [
      { phrase: "tried once at home", note: "New With Tags: unboxed with original labels attached" },
      { phrase: "picks them up the same evening", note: "Local handover: inspect fit in person before paying" },
    ],
    matchNotes: [
      { distanceKm: 1.2, type: "Exact", text: "Size M denim jacket · Indiranagar", splatColor: "#FF4832" },
      { distanceKm: 2.5, type: "Exact", text: "Folded M knitwear under ₹1,600 · Domlur", splatColor: "#17191C" },
      { distanceKm: 4.1, type: "Similar", text: "Size M utility overshirt · Ulsoor", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#17191C",
      ink: "#FFFFFF",
      accent: "#FF4832",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#C4CCD4",
    },
    motif: "stitch",
    iconType: "jacket",
  },
  {
    id: "footwear",
    index: 1,
    name: "Footwear",
    shortLabel: "FOOTWEAR",
    stickerExtra: "Sneakers, running & sports",
    tagline: "A UK 7 shoe never matches a UK 8.",
    sampleItem: "White Court Sneakers · UK 8",
    sampleCondition: "Brand New",
    samplePriceInr: 3500,
    typicalDistanceKm: 1.2,
    savingLabel: "46% below MRP",
    pickupSpot: "Third Wave Coffee, 12th Main",
    description:
      "Smart Match locks exact UK sizes and condition grades before ranking nearby buyers, so wrong sizes never waste a meetup.",
    marks: [
      { phrase: "locks exact UK sizes", note: "Hard filter: UK 7 is excluded from UK 8 matches" },
      { phrase: "never waste a meetup", note: "Reserve hold prevents double-selling mid-trip" },
    ],
    matchNotes: [
      { distanceKm: 1.2, type: "Exact", text: "UK 8 white sneakers · Budget ₹3,800", splatColor: "#FF4832" },
      { distanceKm: 2.5, type: "Exact", text: "UK 8 court trainers · Like New or better", splatColor: "#17191C" },
      { distanceKm: 4.1, type: "Similar", text: "UK 8 lifestyle sneakers · Budget ₹3,200", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#FF4832",
      ink: "#FFFFFF",
      accent: "#17191C",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#D2D7DD",
    },
    motif: "zigzag",
    iconType: "sneakers",
  },
  {
    id: "electronics",
    index: 2,
    name: "Electronics",
    shortLabel: "TECH",
    stickerExtra: "Phones, keyboards & audio",
    tagline: "Test ports, battery health, and box serials face to face.",
    sampleItem: "iPhone 15 · 128 GB + Earbuds",
    sampleCondition: "Like New",
    samplePriceInr: 35000,
    typicalDistanceKm: 2.1,
    savingLabel: "50% below MRP",
    pickupSpot: "Indiranagar Metro Gate B",
    description:
      "Post an exact Need It request with storage, condition floor, and max budget, then inspect the device and accessories at a bright metro gate.",
    marks: [
      { phrase: "exact Need It request", note: "Buyers post model, storage, and ₹35,000 cap" },
      { phrase: "bright metro gate", note: "Home address is never shared on any listing" },
    ],
    matchNotes: [
      { distanceKm: 1.2, type: "Exact", text: "iPhone 15 128 GB · Budget ₹36,000", splatColor: "#FF4832" },
      { distanceKm: 2.5, type: "Exact", text: "Unlocked iPhone 15 + buds · Like New or better", splatColor: "#17191C" },
      { distanceKm: 4.1, type: "Similar", text: "iPhone 14 Pro 128 GB · HSR Layout", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#25292F",
      ink: "#FFFFFF",
      accent: "#FF4832",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#C4CCD4",
    },
    motif: "circuit",
    iconType: "phone",
  },
  {
    id: "home",
    index: 3,
    name: "Home & Living",
    shortLabel: "HOME",
    stickerExtra: "Kettles, lamps & cookware",
    tagline: "Upgrade your kitchen or desk without shipping fragile boxes.",
    sampleItem: "Pour Kettle & Desk Lamp",
    sampleCondition: "Brand New",
    samplePriceInr: 3900,
    typicalDistanceKm: 2.3,
    savingLabel: "35% below MRP",
    pickupSpot: "Halasuru Metro Plaza",
    description:
      "Coffee kettles, desk lamps, ceramics, and unused housewarming gifts move cleanly across gated apartments and neighbouring streets.",
    marks: [
      { phrase: "unused housewarming gifts", note: "Brand New: sealed box or untouched packaging" },
      { phrase: "gated apartments", note: "Planned tower lobby handovers inside communities" },
    ],
    matchNotes: [
      { distanceKm: 1.2, type: "Exact", text: "Gooseneck kettle · Ulsoor", splatColor: "#FF4832" },
      { distanceKm: 2.5, type: "Exact", text: "Warm desk lamp + mug · Indiranagar", splatColor: "#17191C" },
      { distanceKm: 4.1, type: "Similar", text: "Electric kettle 1L · Koramangala", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#68737E",
      ink: "#FFFFFF",
      accent: "#FF4832",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#D2D7DD",
    },
    motif: "rays",
    iconType: "kettle",
  },
  {
    id: "books",
    index: 4,
    name: "Books & Education",
    shortLabel: "BOOKS",
    stickerExtra: "Textbooks, notes & calculators",
    tagline: "Pass semester textbooks and notebooks to the next batch nearby.",
    sampleItem: "Textbooks, Notes & Calculator",
    sampleCondition: "Like New",
    samplePriceInr: 650,
    typicalDistanceKm: 1.6,
    savingLabel: "62% below MRP",
    pickupSpot: "Domlur BDA Complex",
    description:
      "From exam prep bundles to engineering textbooks, notebooks, and scientific calculators, campus clusters keep study kits local.",
    marks: [
      { phrase: "campus clusters", note: "Student circles exchange textbooks & hostel essentials" },
      { phrase: "study kits local", note: "Zero courier weight charges for heavy paperbacks" },
    ],
    matchNotes: [
      { distanceKm: 1.2, type: "Exact", text: "Class 12 study bundle · Domlur", splatColor: "#FF4832" },
      { distanceKm: 2.5, type: "Exact", text: "Engineering math textbooks · Indiranagar", splatColor: "#17191C" },
      { distanceKm: 4.1, type: "Similar", text: "Casio calculator + notes · Koramangala", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#343942",
      ink: "#FFFFFF",
      accent: "#FF4832",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#C4CCD4",
    },
    motif: "ruled",
    iconType: "books",
  },
  {
    id: "kids",
    index: 5,
    name: "Kids & Baby",
    shortLabel: "KIDS",
    stickerExtra: "Toys, strollers & baby gear",
    tagline: "Outgrown in months, ready for the family downstairs.",
    sampleItem: "Wooden Blocks & Stacking Rings",
    sampleCondition: "Good",
    samplePriceInr: 2800,
    typicalDistanceKm: 2.9,
    savingLabel: "49% below MRP",
    pickupSpot: "Koramangala 4th Block Park",
    description:
      "Wooden blocks, stacking rings, and strollers get a second childhood inside the same apartment community.",
    marks: [
      { phrase: "second childhood", note: "Good: gentle normal use, clean & inspected" },
      { phrase: "same apartment community", note: "Zero courier boxing for bulky toys & strollers" },
    ],
    matchNotes: [
      { distanceKm: 1.2, type: "Exact", text: "Wooden toy blocks & rings · Koramangala", splatColor: "#FF4832" },
      { distanceKm: 2.5, type: "Exact", text: "Foldable toddler stroller · Ejipura", splatColor: "#17191C" },
      { distanceKm: 4.1, type: "Similar", text: "Montessori ring stacker · HSR", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#D83B29",
      ink: "#FFFFFF",
      accent: "#17191C",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#D2D7DD",
    },
    motif: "stars",
    iconType: "kids",
  },
  {
    id: "accessories",
    index: 6,
    name: "Accessories",
    shortLabel: "CARRY",
    stickerExtra: "Watches, backpacks & eyewear",
    tagline: "Daily carry, watches, and sleeves checked in person before paying.",
    sampleItem: "Minimalist Watch & Laptop Sleeve",
    sampleCondition: "New With Tags",
    samplePriceInr: 1950,
    typicalDistanceKm: 1.8,
    savingLabel: "51% below MRP",
    pickupSpot: "Indiranagar 100ft Rd",
    description:
      "Unused gift watches, commuter backpacks, sunglasses, and laptop sleeves find a local buyer in minutes.",
    marks: [
      { phrase: "checked in person", note: "Inspect straps, zips, and dials before UPI/cash" },
      { phrase: "local buyer in minutes", note: "Matched within 5 km without shipping wait" },
    ],
    matchNotes: [
      { distanceKm: 1.4, type: "Exact", text: "14-inch padded laptop sleeve · Indiranagar", splatColor: "#FF4832" },
      { distanceKm: 2.2, type: "Exact", text: "Chronograph watch · New With Tags · Domlur", splatColor: "#17191C" },
      { distanceKm: 3.8, type: "Similar", text: "20L commuter backpack · Koramangala", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#1F2329",
      ink: "#FFFFFF",
      accent: "#FF4832",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#C4CCD4",
    },
    motif: "stitch",
    iconType: "watch",
  },
  {
    id: "sports",
    index: 7,
    name: "Sports & Fitness",
    shortLabel: "SPORTS",
    stickerExtra: "Racquets, weights & gear",
    tagline: "Bulky fitness and court gear swapped without courier surcharges.",
    sampleItem: "Badminton Racquet & Dumbbell",
    sampleCondition: "Good",
    samplePriceInr: 2600,
    typicalDistanceKm: 3.2,
    savingLabel: "47% below MRP",
    pickupSpot: "Koramangala Indoor Stadium",
    description:
      "Badminton racquets, dumbbells, cycling helmets, and yoga mats are heavy to courier but effortless to hand over locally.",
    marks: [
      { phrase: "heavy to courier", note: "Zero volumetric or weight shipping charges" },
      { phrase: "hand over locally", note: "Inspect grip, frame tension, or weights face to face" },
    ],
    matchNotes: [
      { distanceKm: 1.6, type: "Exact", text: "4U G5 badminton racquet · Koramangala", splatColor: "#FF4832" },
      { distanceKm: 2.9, type: "Exact", text: "Pair of 5 kg hex dumbbells · HSR Layout", splatColor: "#17191C" },
      { distanceKm: 4.3, type: "Similar", text: "Cycling helmet size M · Indiranagar", splatColor: "#929DA7" },
    ],
    colors: {
      field: "#2C323B",
      ink: "#FFFFFF",
      accent: "#FF4832",
      rimCoral: "#FF4832",
      kraft: "#C8995E",
      hardware: "#D2D7DD",
    },
    motif: "zigzag",
    iconType: "racquet",
  },
];
