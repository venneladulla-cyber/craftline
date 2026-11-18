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
  "Crochet": {
    intro: "Crochet transforms simple strands of yarn into functional and decorative creations through carefully crafted stitches, patience, and creativity.",
    steps: [
      { t: "Selecting the Yarn", s: "Artisans carefully choose yarn based on its material, thickness, colour, and texture. These choices influence the finished product's softness, durability, appearance, and suitability for its intended purpose." },
      { t: "Designing the Pattern", s: "A pattern is selected or created to determine the product's shape, dimensions, stitch techniques, and colour combinations. Complex designs require careful planning to ensure the finished piece maintains the intended proportions." },
      { t: "Stitching & Building the Structure", s: "Using a crochet hook, artisans interlock loops of yarn to create different stitches. The product gradually takes shape through rows or rounds of stitching, with consistent tension essential for a neat and even finish." },
      { t: "Assembling & Adding Details", s: "For products with multiple components, individual sections are carefully joined together. Decorative elements, straps, handles, embroidered details, or stuffing may be added depending on the design." },
      { t: "Shaping & Finishing", s: "Loose yarn ends are secured, and the finished product may be blocked or shaped to achieve its intended dimensions. Each piece is inspected for consistent stitching, secure joins, and overall quality." },
    ],
    time: "1–12 hours per piece, depending on size and complexity",
    materials: "Cotton yarn, acrylic yarn, crochet hooks, stitch markers, stuffing, sewing needles",
  },
  "Pottery": {
    intro: "Pottery is the art of transforming natural clay into functional and decorative objects through skilled shaping, careful drying, and controlled firing.",
    steps: [
      { t: "Preparing the Clay", s: "Natural clay is cleaned and mixed with water to achieve the desired consistency. It is then kneaded thoroughly to remove trapped air and distribute moisture evenly, making the material suitable for shaping." },
      { t: "Shaping the Form", s: "The prepared clay is shaped by hand, using moulds, or on a potter's wheel. Artisans carefully form the base, walls, and opening, ensuring the piece maintains the desired proportions and thickness." },
      { t: "Trimming & Adding Details", s: "Once the clay has partially dried to a firm, workable consistency, excess material is trimmed away. Handles, carved patterns, textured surfaces, and decorative features may be added to enhance the design." },
      { t: "Drying the Pottery", s: "The shaped pieces are left to dry gradually until sufficient moisture has evaporated. Careful drying is essential to reduce the risk of cracking, warping, or damage during firing." },
      { t: "Firing in the Kiln", s: "The dried pottery is heated to high temperatures in a kiln, permanently hardening the clay. The firing temperature and duration depend on the type of clay and the desired finish." },
      { t: "Finishing & Quality Inspection", s: "Depending on the product, additional decoration, glazing, or a second firing may be required. Each completed piece is inspected for cracks, stability, structural integrity, and finishing quality." },
    ],
    time: "1–3 hours of hands-on work, plus several days for drying and firing",
    materials: "Natural clay, water, pottery wheel, shaping tools, carving tools, mineral pigments, optional glazes",
  },
  "Grass Weaving": {
    intro: "Grass weaving transforms natural plant fibres into beautifully patterned baskets, bowls, and trays through traditional techniques that combine precision, creativity, and patience.",
    steps: [
      { t: "Selecting Natural Fibres", s: "Artisans select suitable grasses and plant fibres based on their length, flexibility, strength, and texture. The quality of these materials influences the durability and appearance of the finished product." },
      { t: "Cleaning & Preparing the Fibres", s: "The selected fibres are cleaned, dried, and sorted according to their size and quality. Some may be lightly moistened to improve flexibility, while others are dyed to create decorative patterns." },
      { t: "Creating the Base", s: "The weaving begins with a tightly formed central base, made by coiling or interlacing bundles of grass. This foundation establishes the shape and provides structural support for the rest of the piece." },
      { t: "Coiling & Building the Structure", s: "Additional fibres are gradually woven or stitched around the base. Artisans carefully control the tension and positioning of each layer to create flat trays, curved bowls, or deeper baskets." },
      { t: "Incorporating Decorative Patterns", s: "Coloured fibres are introduced during weaving to create geometric patterns, contrasting bands, or spiral designs. The placement of each colour requires careful coordination to maintain the intended pattern." },
      { t: "Securing & Finishing", s: "The edges are reinforced, loose fibres are carefully tucked away, and the finished piece is shaped as needed. Each item is inspected for strength, symmetry, and overall craftsmanship." },
    ],
    time: "4–12 hours per piece, depending on size and complexity",
    materials: "Dried grasses, natural plant fibres, cotton thread, natural or synthetic dyes, weaving needles",
  },
  "Woodwork": {
    intro: "Woodwork combines careful material selection, precise carving, and skilled finishing to transform natural timber into functional and decorative handmade creations.",
    steps: [
      { t: "Selecting & Preparing the Wood", s: "Artisans choose wood based on its strength, grain, texture, and suitability for the intended product. Properly seasoned wood is selected to minimise moisture-related changes and improve durability." },
      { t: "Planning & Measuring", s: "The product's dimensions, structure, and decorative features are carefully planned. Measurements and markings guide the cutting and shaping process, helping maintain proportion and accuracy." },
      { t: "Cutting & Shaping", s: "Using saws, chisels, carving tools, or a woodturning lathe, artisans gradually shape the wood into the desired form. Excess material is carefully removed while preserving the product's structural integrity." },
      { t: "Carving & Engraving", s: "Decorative patterns, lettering, or intricate designs may be carved or engraved into the wooden surface. These details reflect the artisan's creativity and add individual character to the finished piece." },
      { t: "Sanding & Smoothing", s: "The wood is sanded using progressively finer abrasives to remove rough edges and refine the surface. This process enhances the natural grain and prepares the product for finishing." },
      { t: "Polishing & Finishing", s: "A suitable protective finish is applied to enhance the wood's appearance and resistance to wear. The completed piece is inspected for smoothness, stability, and overall quality." },
    ],
    time: "3–10 hours per piece, depending on size and detailing",
    materials: "Seasoned wood, chisels, carving tools, sandpaper, wood oils, protective finishes",
    note: "Wooden drinkware intended for food or beverages requires appropriate food-contact-safe materials, construction, and finishes.",
  },
  "Warli Art": {
    intro: "Originating from the Warli communities of Maharashtra, Warli art uses simple geometric shapes and expressive compositions to depict nature, everyday life, cultural traditions, and community celebrations.",
    steps: [
      { t: "Preparing the Surface", s: "Traditionally, Warli paintings are created on earthen walls prepared with natural coatings that produce a reddish-brown background. Contemporary artists may use paper, fabric, or canvas prepared with similar earthy tones." },
      { t: "Planning the Composition", s: "The artist selects a theme inspired by village life, farming, nature, festivals, or traditional celebrations. Figures and symbols are arranged to create a balanced composition that communicates a story." },
      { t: "Creating Geometric Figures", s: "Basic shapes such as circles, triangles, squares, and lines are combined to represent people, animals, trees, houses, and everyday activities. These geometric forms create the distinctive visual language of Warli art." },
      { t: "Painting the Designs", s: "Traditionally, white pigment prepared from rice paste is applied using handmade brushes. Contemporary artists may use white paint and fine brushes to create detailed figures against the contrasting background." },
      { t: "Adding Patterns & Fine Details", s: "Additional elements such as dancing figures, musical instruments, trees, birds, and decorative borders are incorporated into the composition. Repeated shapes and fine lines create a sense of rhythm, movement, and storytelling." },
      { t: "Drying & Finishing", s: "The completed painting is allowed to dry before being carefully inspected for consistency and detail. Depending on its intended use, the artwork may be mounted, framed, or prepared for display." },
    ],
    time: "3–12 hours per painting, depending on size and detail",
    materials: "Paper, canvas, earthy pigments, rice paste or white paint, fine brushes",
  },
  "Home Decor": {
    intro: "Rooted in the Mithila region of Bihar, Madhubani painting is known for its intricate patterns, expressive figures, vibrant colours, and symbolic depictions of nature, mythology, and cultural traditions.",
    steps: [
      { t: "Preparing the Surface", s: "Artisans prepare a suitable painting surface, such as handmade paper, canvas, or fabric. Traditionally, Madhubani paintings were created on prepared walls, while contemporary artworks use a wider variety of materials." },
      { t: "Planning & Sketching the Design", s: "The artist selects a theme inspired by nature, mythology, festivals, or everyday life. Motifs such as flowers, birds, fish, trees, and human figures are arranged into a balanced composition." },
      { t: "Creating Detailed Outlines", s: "The main figures are defined using precise lines and intricate borders, sometimes incorporating double outlines. These details establish the structure of the artwork and distinguish its individual elements." },
      { t: "Applying Colours", s: "The outlined figures are filled with carefully selected colours. Traditionally, artists used natural pigments, while contemporary painters may also use acrylic or fabric paints to achieve vibrant, lasting finishes." },
      { t: "Adding Intricate Patterns", s: "Fine lines, dots, cross-hatching, floral designs, and geometric motifs are added throughout the composition. These detailed patterns fill the spaces between figures and contribute to the artwork's distinctive visual richness." },
      { t: "Finishing & Framing", s: "Once the painting is complete, it is allowed to dry and inspected for detail, colour consistency, and overall quality. The finished artwork may then be mounted, framed, or incorporated into decorative home accessories." },
    ],
    time: "4–15 hours per artwork, depending on size and complexity",
    materials: "Handmade paper, canvas, natural or acrylic pigments, fine brushes, ink, wooden frames",
  },
};

export const featuredArtisans = [
  { name: "Studio Meera", craft: "Handwoven textiles, Jaipur" },
  { name: "Clay & Co.", craft: "Pottery, Auroville" },
  { name: "Knot & Thread", craft: "Crochet, Hyderabad" },
];

// Hard-coded display figures. 15% of every sale goes to the cause.
// units x avg price = sales; contribution = 15% of sales (rounded per craft, so the total is the exact sum).
export const IMPACT_RATE = 0.15;
export const impactByCraft = [
  { craft: "Crochet", units: 30, sales: 13920, contributed: 2088 },
  { craft: "Pottery", units: 12, sales: 6432, contributed: 965 },
  { craft: "Grass Weaving", units: 11, sales: 5225, contributed: 784 },
  { craft: "Woodwork", units: 10, sales: 8640, contributed: 1296 },
  { craft: "Warli Art", units: 9, sales: 7803, contributed: 1170 },
  { craft: "Home Decor", units: 10, sales: 10830, contributed: 1625 },
];
export const impactStats = {
  productsSold: impactByCraft.reduce((n, c) => n + c.units, 0),
  totalSales: impactByCraft.reduce((n, c) => n + c.sales, 0),
  contributedAmount: impactByCraft.reduce((n, c) => n + c.contributed, 0),
  contributed: "₹" + impactByCraft.reduce((n, c) => n + c.contributed, 0).toLocaleString("en-IN"),
};

export const recentOrders = [
  { id: "#CL-10492", customer: "V. Dulla", total: 2550, status: "Shipped" },
  { id: "#CL-10488", customer: "R. Iyer", total: 950, status: "Processing" },
  { id: "#CL-10475", customer: "A. Rao", total: 1850, status: "Delivered" },
];
