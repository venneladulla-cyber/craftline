export const categories = ["Crochet", "Pottery", "Grass Weaving", "Woodwork", "Warli Art", "Home Decor"];

export function categorySlug(name) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function categoryFromSlug(slug) {
  return categories.find((c) => categorySlug(c) === slug);
}

export const categoryContent = {
  Crochet: {
    desc: "Soft, hand-looped textures — coasters, baskets, keychains, pouches, and plush animals made stitch by stitch.",
    gradient: "linear-gradient(150deg,#7C5CFC 0%,#FFC93C 100%)",
  },
  Pottery: {
    desc: "Terracotta jugs, pots, cups, and jars in natural clay, with incised patterns and the odd painted finish.",
    gradient: "linear-gradient(150deg,#4A90D9 0%,#17A34A 100%)",
  },
  "Grass Weaving": {
    desc: "Coiled grass baskets, bowls, and trays, wrapped in natural and dyed strips.",
    gradient: "linear-gradient(150deg,#17A34A 0%,#FFC93C 100%)",
  },
  Woodwork: {
    desc: "Wooden mugs, cups, and tankards with carved and engraved designs, some with brass bands and metal linings.",
    gradient: "linear-gradient(150deg,#5B3DF0 0%,#7C5CFC 100%)",
  },
  "Warli Art": {
    desc: "Warli-style paintings: people, animals, and trees built from circles, triangles, and lines, in white on earthy grounds.",
    gradient: "linear-gradient(150deg,#FFC93C 0%,#4A90D9 100%)",
  },
  "Home Decor": {
    desc: "Framed Madhubani-style paintings and accents that bring craft into everyday spaces.",
    gradient: "linear-gradient(150deg,#4A90D9 0%,#7C5CFC 100%)",
  },
};

// per-craft process detail for the "Understand the Craft" sub-pages
export const craftDetailData = {
  Crochet: {
    steps: [
      { t: "Selecting the yarn", s: "Placeholder text on material selection and why it matters for durability and texture." },
      { t: "Pattern & stitching", s: "Placeholder text describing the stitching technique and skill involved." },
      { t: "Shaping & finishing", s: "Placeholder text on finishing touches and quality checks before listing." },
    ],
    time: "10–16 hours per piece",
    materials: "cotton yarn, natural dyes",
    artisanCount: 14,
  },
  Pottery: {
    steps: [
      { t: "Preparing the clay", s: "Wedging and conditioning the clay to remove air pockets before shaping begins." },
      { t: "Wheel-throwing or hand-building", s: "Shaping the piece on the wheel or by hand, depending on the form." },
      { t: "Drying & firing", s: "Letting the piece dry slowly, then firing it in a kiln. Terracotta is often left unglazed, so the natural clay colour shows." },
    ],
    time: "2–5 days including drying and firing",
    materials: "terracotta clay",
    artisanCount: 9,
  },
  "Grass Weaving": {
    steps: [
      { t: "Preparing the grass", s: "Natural grass is dried and sorted into even bundles, and some of the wrapping strips are dyed for colour." },
      { t: "Coiling the base", s: "A bundle is coiled round and round from the centre, and each turn is stitched to the last with a wrapping strip." },
      { t: "Shaping & finishing the rim", s: "The coil is built up into a bowl, tray, or basket, then the rim is bound off and loose ends are trimmed." },
    ],
    time: "Varies by piece",
    materials: "natural grass, dyed grass strips",
    artisanCount: 1,
  },
  Woodwork: {
    steps: [
      { t: "Selecting the timber", s: "Choosing wood suited to the piece, whether a smooth light cup or a darker polished one." },
      { t: "Shaping & carving", s: "Cutting, carving, and joining the piece by hand or with hand tools." },
      { t: "Sanding & finishing", s: "Smoothing the surface, engraving the design, and adding any brass bands or metal lining." },
    ],
    time: "4–10 hours per piece",
    materials: "wood, with brass bands and metal linings on some pieces",
    artisanCount: 5,
  },
  "Warli Art": {
    steps: [
      { t: "Preparing the ground", s: "A cloth or canvas is painted a solid earthy colour (brick red, black, ochre, or green), echoing the mud walls this art was first painted on." },
      { t: "Drawing the basic shapes", s: "Warli art uses just a few shapes: the circle for the sun and moon, the triangle for mountains and trees, and the square for an enclosure. Lines join them into people and animals." },
      { t: "Telling the scene", s: "White is used for the figures and borders, filling the frame with village life: dancing in a ring, farming, carrying pots, and the tree of life." },
    ],
    time: "Varies by size and detail",
    materials: "paint on cloth or canvas",
    artisanCount: 1,
  },
  "Home Decor": {
    steps: [
      { t: "Concept & materials", s: "Planning the piece and gathering natural or mixed materials." },
      { t: "Handcrafting the piece", s: "Building the piece using techniques specific to its form." },
      { t: "Finishing & styling", s: "Final detailing so the piece is ready to style in a home." },
    ],
    time: "Varies by item",
    materials: "ink and colour on cloth, in wooden frames",
    artisanCount: 1,
  },
};

export const featuredArtisans = [
  { name: "Studio Meera", craft: "Handwoven textiles, Jaipur" },
  { name: "Clay & Co.", craft: "Pottery, Auroville" },
  { name: "Knot & Thread", craft: "Crochet, Hyderabad" },
];

export const impactStats = {
  productsSold: 1204,
  artisans: 86,
  contributed: "₹3.1L",
};

export const recentOrders = [
  { id: "#CL-10492", customer: "V. Dulla", total: 2550, status: "Shipped" },
  { id: "#CL-10488", customer: "R. Iyer", total: 950, status: "Processing" },
  { id: "#CL-10475", customer: "A. Rao", total: 1850, status: "Delivered" },
];
