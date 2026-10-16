// Turns a free-text request ("pottery for a new apartment", "necklace between
// 1000 and 1500", "housewarming gift under ₹2000") into matching catalogue products.
//
// This is rule-based matching against the real product rows (name, category,
// description, materials, price) — not a language model. It understands:
//   * a craft or product type  (pottery, crochet, mug, necklace, planter ...)
//   * a budget                 (under 2000, between 1000 and 1500, around 2k ...)
//   * an occasion              (housewarming, birthday, gift ...) — nudges relevant crafts
//   * price intent             (cheap, affordable)
//   * any other word that appears in a product's name/description/materials
// It never invents products: everything it returns exists in the catalogue.

const STOP_WORDS = new Set(
  ("a an the and or for of in on at to with from by is are be it its i me my we our you your something anything " +
    "looking want need like some any good nice best new little please show find get give gift tones tone " +
    "that this these those than then under over below above between around about within upto up").split(" ")
);

function stem(w) {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

function tokenize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents so "macrame" matches "Macramé"
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

// words that point at a craft category (stemmed on load)
const CATEGORY_TERMS = {
  Crochet: ["crochet", "crocheted", "yarn", "knit", "knitted", "coaster", "tote", "bag"],
  Pottery: ["pottery", "ceramic", "stoneware", "clay", "mug", "cup", "vase", "glaze", "glazed", "kiln"],
  Weaving: ["weaving", "weave", "woven", "loom", "handloom", "textile", "runner", "basket", "jute"],
  Woodwork: ["wood", "wooden", "woodwork", "carved", "carving", "tray", "bowl", "teak", "mango", "timber"],
  Jewelry: ["jewelry", "jewellery", "necklace", "pendant", "bead", "brass", "chain", "accessory", "accessories"],
  "Home Decor": ["decor", "decoration", "wall", "hanging", "macrame", "macramé", "planter", "plant", "decorate"],
};

// occasion -> crafts that tend to suit it, with a weight (a gentle boost, not a filter).
// Specific occasions ("housewarming") weigh more than the generic word "gift".
const OCCASIONS = {
  housewarming: { weight: 4, cats: ["Home Decor", "Pottery", "Woodwork"] },
  apartment: { weight: 3, cats: ["Home Decor", "Pottery"] },
  kitchen: { weight: 4, cats: ["Pottery", "Woodwork"] },
  dining: { weight: 3, cats: ["Pottery", "Woodwork", "Weaving"] },
  birthday: { weight: 3, cats: ["Jewelry", "Crochet"] },
  anniversary: { weight: 3, cats: ["Jewelry", "Home Decor"] },
  wedding: { weight: 3, cats: ["Jewelry", "Home Decor", "Weaving"] },
  festival: { weight: 3, cats: ["Home Decor", "Jewelry"] },
  gift: { weight: 1, cats: ["Jewelry", "Crochet", "Pottery"] },
};

// Words that name a whole craft ("pottery", "wooden") rather than one kind of item
// ("mug", "tray"). Naming a specific item narrows results to that item; naming a craft doesn't.
const GENERIC_TERMS = [
  "crochet", "crocheted", "yarn", "knit", "knitted",
  "pottery", "ceramic", "stoneware", "clay", "glaze", "glazed", "kiln",
  "weaving", "weave", "woven", "loom", "handloom", "textile",
  "wood", "wooden", "woodwork", "carved", "carving", "timber",
  "jewelry", "jewellery", "accessory", "accessories",
  "decor", "decoration", "decorate",
];

const CHEAP_WORDS = new Set(["cheap", "cheaper", "cheapest", "affordable", "inexpensive", "budget-friendly"]);

const GENERIC_STEMS = new Set(GENERIC_TERMS.map((t) => stem(t)));

const CATEGORY_STEMS = Object.fromEntries(
  Object.entries(CATEGORY_TERMS).map(([cat, terms]) => [cat, new Set(terms.map((t) => stem(t.toLowerCase())))])
);

const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Finds a budget in the text. Returns { min, max, kind } or null. Amounts are in rupees. */
export function parseBudget(query) {
  const q = query.toLowerCase().replace(/,/g, "").replace(/₹|rs\.?|inr/g, " ₹ ");
  const amount = "(?:₹\\s*)?(\\d+(?:\\.\\d+)?)\\s*(k)?";
  const toNum = (n, k) => parseFloat(n) * (k ? 1000 : 1);
  const ok = (n) => n >= 100;

  let m = q.match(new RegExp(`(?:between\\s*)?${amount}\\s*(?:and|to|-|–)\\s*${amount}`));
  if (m) {
    const a = toNum(m[1], m[2]);
    const b = toNum(m[3], m[4]);
    if (ok(a) && ok(b)) return { min: Math.min(a, b), max: Math.max(a, b), kind: "between" };
  }

  m = q.match(new RegExp(`(?:under|below|less than|within|up to|upto|max(?:imum)?|not more than|at most|cheaper than|budget(?: of| is)?)\\s*${amount}`));
  if (m && ok(toNum(m[1], m[2]))) return { min: 0, max: toNum(m[1], m[2]), kind: "under" };

  m = q.match(new RegExp(`(?:over|above|more than|at least|min(?:imum)?|starting from|from)\\s*${amount}`));
  if (m && ok(toNum(m[1], m[2]))) return { min: toNum(m[1], m[2]), max: Infinity, kind: "over" };

  m = q.match(new RegExp(`(?:around|about|approximately|roughly|near)\\s*${amount}`));
  if (m && ok(toNum(m[1], m[2]))) {
    const n = toNum(m[1], m[2]);
    return { min: n * 0.75, max: n * 1.25, kind: "around", center: n };
  }

  // a bare amount with a currency sign ("for ₹2000") is treated as a ceiling
  m = q.match(/₹\s*(\d+(?:\.\d+)?)\s*(k)?/);
  if (m && ok(toNum(m[1], m[2]))) return { min: 0, max: toNum(m[1], m[2]), kind: "under" };

  return null;
}

function budgetPhrase(b) {
  if (!b) return "";
  if (b.kind === "between") return ` between ${inr(b.min)} and ${inr(b.max)}`;
  if (b.kind === "over") return ` over ${inr(b.min)}`;
  if (b.kind === "around") return ` around ${inr(b.center)}`;
  return ` under ${inr(b.max)}`;
}

function productIndex(p) {
  const name = new Set(tokenize(p.name).map(stem));
  const rest = new Set(tokenize(`${p.category} ${p.description || ""} ${p.materials || ""}`).map(stem));
  return { name, rest };
}

/**
 * @param {string} query
 * @param {Array} products  catalogue rows ({ name, category, price, description, materials, ... })
 * @param {number} [limit=4]  max products to return (the chat shows 4; a results page passes products.length)
 * @returns {{ products: Array, summary: string, matched: boolean }}
 */
export function matchProducts(query, products, limit = 4) {
  if (!products || products.length === 0) {
    return { products: [], matched: false, summary: "I'm still loading the catalogue — give it a second and ask again." };
  }

  const budget = parseBudget(query);
  const rawTokens = tokenize(query);
  const wantsCheap = rawTokens.some((t) => CHEAP_WORDS.has(t));
  const tokens = rawTokens.filter((t) => !STOP_WORDS.has(t) && !/^\d+k?$/.test(t)).map(stem);

  const categories = Object.keys(CATEGORY_STEMS).filter((cat) => tokens.some((t) => CATEGORY_STEMS[cat].has(t)));
  const occasionBoost = {}; // category -> total weight from the occasions named
  rawTokens.forEach((t) => {
    const occ = OCCASIONS[t];
    if (occ) occ.cats.forEach((c) => (occasionBoost[c] = (occasionBoost[c] || 0) + occ.weight));
  });
  const hasOccasion = Object.keys(occasionBoost).length > 0;
  const specificTokens = tokens.filter((t) => !GENERIC_STEMS.has(t));

  let note = "";
  const scored = products.map((p) => {
    const idx = productIndex(p);
    let score = 0;
    if (categories.includes(p.category)) score += 20;
    tokens.forEach((t) => {
      if (idx.name.has(t)) score += 6;
      else if (idx.rest.has(t)) score += 2;
    });
    score += occasionBoost[p.category] || 0;
    const nameHits = specificTokens.filter((t) => idx.name.has(t)).length;
    return { p, score, nameHits };
  });

  const inBudget = (p) => !budget || (p.price >= budget.min && p.price <= budget.max);
  let pool = scored;

  if (categories.length > 0) {
    pool = scored.filter((s) => categories.includes(s.p.category));
    // a specific item was named ("coasters", "planter") -> keep just those
    const named = pool.filter((s) => s.nameHits > 0);
    if (named.length > 0) pool = named;
    const withinBudget = pool.filter((s) => inBudget(s.p));
    if (budget && withinBudget.length === 0 && pool.length > 0) {
      note = `Nothing in ${categories.join(" or ")}${budgetPhrase(budget)}`;
      // keep the category pieces, nearest to the budget first
      const target = budget.max === Infinity ? budget.min : budget.center ?? budget.max;
      pool = [...pool].sort((a, b) => Math.abs(a.p.price - target) - Math.abs(b.p.price - target));
    } else {
      pool = withinBudget;
    }
  } else {
    pool = scored.filter((s) => inBudget(s.p));
    // with no craft named, only keep things the words/occasion actually point at
    const relevant = pool.filter((s) => s.score > 0);
    if (relevant.length > 0) pool = relevant;
    else if (tokens.length > 0 || hasOccasion) pool = [];
  }

  // best match first; then cheapest (or nearest to the budget) as a tie-break
  const priceBias = wantsCheap || (budget && budget.kind === "under") ? 1 : 0;
  const isRelaxed = note !== "";
  if (!isRelaxed) pool = [...pool].sort((a, b) => b.score - a.score || (priceBias ? a.p.price - b.p.price : 0));
  if (wantsCheap && !isRelaxed) pool = [...pool].sort((a, b) => a.p.price - b.p.price);

  const picks = pool.slice(0, limit).map((s) => s.p);

  if (picks.length === 0) {
    const fallback = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
    return {
      matched: false,
      products: fallback,
      summary:
        `I couldn't find anything that matches "${query}". Try naming a craft (crochet, pottery, weaving, woodwork, ` +
        `jewelry, home decor) or a budget like "under ₹2000". Here are a few of our most affordable pieces in the meantime:`,
    };
  }

  const what = categories.length ? ` in ${categories.join(" & ")}` : "";
  const noun = picks.length === 1 ? "1 piece" : `${picks.length} pieces`;
  const verb = picks.length === 1 ? "is" : "are";
  const fits = picks.length === 1 ? "fits" : "fit";
  const summary = isRelaxed
    ? `${note} — here ${verb} the ${picks.length === 1 ? "closest" : `${picks.length} closest`} by price:`
    : `Here ${verb} ${noun}${what}${budgetPhrase(budget)} that ${fits} "${query}":`;
  return { products: picks, summary, matched: true };
}
