export const categories = ["Crochet", "Pottery", "Weaving", "Woodwork", "Jewelry", "Home Decor"];

export function categorySlug(name) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function categoryFromSlug(slug) {
  return categories.find((c) => categorySlug(c) === slug);
}

export const categoryContent = {
  Crochet: {
    desc: "Soft, hand-looped textures — coasters, baskets, and wearable pieces made stitch by stitch.",
    gradient: "linear-gradient(150deg,#7C5CFC 0%,#FFC93C 100%)",
  },
  Pottery: {
    desc: "Wheel-thrown and hand-built stoneware — mugs, bowls, and vases fired in small batches.",
    gradient: "linear-gradient(150deg,#4A90D9 0%,#17A34A 100%)",
  },
  Weaving: {
    desc: "Handloom textiles, table runners, and wall hangings woven on traditional looms.",
    gradient: "linear-gradient(150deg,#17A34A 0%,#FFC93C 100%)",
  },
  Woodwork: {
    desc: "Carved trays, coasters, and small furniture shaped from reclaimed and sustainable wood.",
    gradient: "linear-gradient(150deg,#5B3DF0 0%,#7C5CFC 100%)",
  },
  Jewelry: {
    desc: "Hand-finished pieces in brass, clay beads, and natural thread.",
    gradient: "linear-gradient(150deg,#FFC93C 0%,#4A90D9 100%)",
  },
  "Home Decor": {
    desc: "Wall hangings, planters, and accents that bring craft into everyday spaces.",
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
      { t: "Glazing & firing", s: "Applying natural glazes, then kiln-firing the piece to its final finish." },
    ],
    time: "2–5 days including drying and firing",
    materials: "stoneware clay, natural glazes",
    artisanCount: 9,
  },
  Weaving: {
    steps: [
      { t: "Preparing the warp", s: "Measuring and setting up the long threads that anchor the weave." },
      { t: "Setting up the loom", s: "Threading the loom and tensioning it correctly before weaving starts." },
      { t: "Weaving & finishing", s: "Passing the weft thread row by row, then finishing the edges." },
    ],
    time: "8–20 hours depending on size",
    materials: "cotton and wool yarn, natural dyes",
    artisanCount: 6,
  },
  Woodwork: {
    steps: [
      { t: "Selecting the timber", s: "Choosing reclaimed or sustainably sourced wood suited to the piece." },
      { t: "Shaping & carving", s: "Cutting, carving, and joining the piece by hand or with hand tools." },
      { t: "Sanding & finishing", s: "Smoothing the surface and applying a natural oil or wax finish." },
    ],
    time: "4–10 hours per piece",
    materials: "reclaimed wood, natural oils",
    artisanCount: 5,
  },
  Jewelry: {
    steps: [
      { t: "Sourcing materials", s: "Selecting brass, clay beads, or natural thread for the piece." },
      { t: "Shaping & assembly", s: "Forming, cutting, and assembling each component by hand." },
      { t: "Finishing touches", s: "Polishing, knotting, or setting details before quality checks." },
    ],
    time: "2–6 hours per piece",
    materials: "brass, clay beads, natural thread",
    artisanCount: 8,
  },
  "Home Decor": {
    steps: [
      { t: "Concept & materials", s: "Planning the piece and gathering natural or mixed materials." },
      { t: "Handcrafting the piece", s: "Building the piece using techniques specific to its form." },
      { t: "Finishing & styling", s: "Final detailing so the piece is ready to style in a home." },
    ],
    time: "Varies by item",
    materials: "mixed natural materials",
    artisanCount: 7,
  },
};

// simple deterministic gradient per product card so the grid isn't flat grey
const cardGradients = [
  "linear-gradient(135deg,#BFDFF5,#C4B0FF)",
  "linear-gradient(135deg,#7EC1EC,#4ADE80)",
  "linear-gradient(135deg,#FFE58A,#7C5CFC)",
  "linear-gradient(135deg,#4ADE80,#4A90D9)",
];

export const products = Array.from({ length: 12 }).map((_, i) => {
  const n = i + 1;
  return {
    id: String(n),
    name: `Handwoven Basket ${n}`,
    artisan: `Artisan Studio ${n}`,
    artisanSlug: "knot-and-thread",
    price: 1200 + n * 150,
    category: categories[n % categories.length],
    gradient: cardGradients[n % cardGradients.length],
  };
});

export function getProduct(id) {
  return products.find((p) => p.id === id) || products[0];
}

export const artisan = {
  slug: "knot-and-thread",
  name: "Knot & Thread",
  bio: "Independent crochet studio based in Hyderabad, working with natural fibres.",
  stats: { products: 42, sold: 1150, rating: 4.8, since: 2024 },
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

export const cartItems = [
  { id: "1", name: "Handwoven Storage Basket", vendor: "Knot & Thread", variant: "Natural fibre / Medium", qty: 1, price: 1850 },
  { id: "2", name: "Crochet Coasters (Set of 4)", vendor: "Knot & Thread", variant: "Terracotta mix", qty: 2, price: 350 },
  { id: "3", name: "Stoneware Mug", vendor: "Clay & Co.", variant: "Matte glaze / Sand", qty: 1, price: 950 },
];

export const orderHistory = [
  { id: "#CL-10492", items: "3 items", total: 3775, date: "12 Sep 2026", status: "Shipped" },
  { id: "#CL-10201", items: "1 item", total: 950, date: "02 Aug 2026", status: "Delivered" },
  { id: "#CL-09950", items: "2 items", total: 2100, date: "14 Jun 2026", status: "Delivered" },
];

export const recentOrders = [
  { id: "#CL-10492", customer: "V. Dulla", total: 2550, status: "Shipped" },
  { id: "#CL-10488", customer: "R. Iyer", total: 950, status: "Processing" },
  { id: "#CL-10475", customer: "A. Rao", total: 1850, status: "Delivered" },
];
