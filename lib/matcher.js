// Turns what someone types ("sunflower keychain", "soft toy for a kid", "something blue under 300",
// "keychian") into products from the catalogue. Powers the Ask AI chat and the header search box.
//
// It is rule-based search over the REAL product rows (name, category, description, materials, price), not a
// language model, so it never invents a product and needs no API key. What it understands:
//   * product names, in any word order ("pink ruffle coaster" finds exactly that product first)
//   * everyday words and synonyms (toy/plushie -> the plush animals, purse/wallet -> pouch, rabbit -> bunny,
//     "key ring" -> keychain, blue -> navy/teal ...)  -> edit ALIASES below to teach it more
//   * small typos ("keychian", "octupus", "crotchet")
//   * a craft (crochet, pottery ...), a budget (under 300, between 400 and 600, 2k), occasions (birthday ...)
//   * "cheap"/"affordable" (cheapest first)
// Because the words come from the catalogue itself, new products are searchable the moment they're added.

// ---------- vocabulary you can edit ----------

// Words that name a whole CRAFT. Naming one limits results to that craft.
const CATEGORY_TERMS = {
  Crochet: ["crochet", "crocheted", "crocheting", "yarn", "knit", "knitted"],
  Pottery: ["pottery", "ceramic", "ceramics", "stoneware", "clay", "terracotta", "glaze", "glazed", "kiln"],
  "Grass Weaving": ["grass", "weaving", "weave", "woven", "loom", "handloom", "textile", "weaver", "basketry"],
  Woodwork: ["wood", "wooden", "woodwork", "carved", "carving", "teak", "timber"],
  "Warli Art": ["warli", "tribal"],
  "Home Decor": ["decor", "decoration", "decorate", "hanging", "macrame"],
};

// "When someone says X, also look for Y". One direction only, so "octopus" never pulls in bunnies.
const PLAYTHINGS = ["plush", "octopus", "bunny", "squishy"];
const FLOWERY = ["flower", "rosebud", "sunflower", "tulip"];
const ALIASES = {
  // things people call a keychain
  key: ["keychain"], phone: ["keychain", "charm"], bag: ["pouch", "charm", "tote"], zip: ["charm", "keychain"],
  // pouch
  purse: ["pouch"], wallet: ["pouch"], coin: ["pouch"], earbud: ["pouch"], sachet: ["pouch"],
  // animals and toys
  rabbit: ["bunny"], bunnie: ["bunny"], ribbon: ["bow"],
  toy: PLAYTHINGS, plushie: PLAYTHINGS, stuffed: PLAYTHINGS, cuddly: PLAYTHINGS, teddy: PLAYTHINGS, doll: PLAYTHINGS,
  amigurumi: PLAYTHINGS, animal: PLAYTHINGS, kid: PLAYTHINGS, child: PLAYTHINGS, children: PLAYTHINGS, baby: PLAYTHINGS,
  toddler: PLAYTHINGS,
  // occasions and moods
  valentine: ["heart"], love: ["heart"], romantic: ["heart"],
  spring: FLOWERY, garden: FLOWERY, floral: FLOWERY, bloom: FLOWERY, blossom: FLOWERY, bouquet: ["rosebud"], rose: ["rosebud"],
  // where it goes
  desk: ["coaster", "mat"], table: ["coaster", "mat"], tabletop: ["coaster", "mat"],
  placemat: ["mat"],
  // drinks and kitchen: the mugs, cups, tankards, jugs and pots
  drink: ["mug", "cup", "tankard", "jug"], tea: ["mug", "cup", "tankard"], chai: ["mug", "cup", "tankard", "kulhad"],
  beer: ["tankard", "mug"], pitcher: ["jug"], water: ["jug", "pot"], surahi: ["jug"], kulhad: ["cup"],
  matka: ["pot"], handi: ["pot"], planter: ["pot"],
  steel: ["lining"], stainless: ["lining"], liner: ["lining"], lined: ["lining"],
  // colours: whole families, not just the exact word
  blue: ["navy", "teal", "aqua", "mint"], aqua: ["teal", "mint"], turquoise: ["teal", "mint"],
  violet: ["purple", "lilac"], lilac: ["purple", "violet"], lavender: ["purple", "lilac"], purple: ["violet", "lilac"],
  red: ["crimson"], crimson: ["red"], maroon: ["red", "crimson", "burgundy"], burgundy: ["red", "crimson"], wine: ["red", "burgundy"],
  pink: ["bubblegum", "raspberry"], green: ["lime", "apple"], lime: ["green"], apple: ["green"],
  yellow: ["golden", "gold"], gold: ["golden", "yellow"], golden: ["yellow"],
  white: ["cream", "ivory"], cream: ["white"], brown: ["beige"], tan: ["beige"],
  // paintings and wall art
  wall: ["painting", "framed"], art: ["painting"], artwork: ["painting"], canvas: ["painting"], picture: ["painting"],
  frame: ["framed"], paint: ["painting"], painted: ["painting"], mithila: ["madhubani"], folk: ["warli", "madhubani"],
  bird: ["peacock"], village: ["warli"], deity: ["krishna"], god: ["krishna"], flute: ["krishna"],
  // grass baskets
  straw: ["grass"], reed: ["grass"], sabai: ["grass"], kauna: ["grass"], munj: ["grass"], wicker: ["grass"], storage: ["basket", "bowl", "tray"],
};

// Phrases that mean one thing, joined up before the words are split
const PHRASES = [
  [/\bkey\s*chains?\b/g, "keychain"], [/\bkey\s*rings?\b/g, "keychain"], [/\bkeyrings?\b/g, "keychain"],
  [/\bsoft\s+toys?\b/g, "toy"], [/\bstuffed\s+(animals?|toys?)\b/g, "toy"],
  [/\bhome\s*decor(ations?)?\b/g, "decor"], [/\bwall\s+(art|decor|hanging)s?\b/g, "wall painting"], [/\bgrass\s+weaving\b/g, "grass"], [/\bwarli\s+art\b/g, "warli"], [/\bbag\s+charms?\b/g, "charm"],
  [/\bplace\s*mats?\b/g, "mat"], [/\btable\s+mats?\b/g, "mat"], [/\bhand\s*made\b/g, " "],
];

// Occasions/styles nudge certain crafts (a gentle boost, not a filter)
const OCCASIONS = {
  housewarming: { weight: 4, cats: ["Home Decor", "Warli Art", "Pottery", "Woodwork", "Grass Weaving"] },
  apartment: { weight: 3, cats: ["Home Decor", "Warli Art", "Pottery"] },
  kitchen: { weight: 4, cats: ["Pottery", "Woodwork", "Grass Weaving"] },
  dining: { weight: 3, cats: ["Pottery", "Woodwork", "Grass Weaving"] },
  birthday: { weight: 3, cats: ["Crochet", "Woodwork"] },
  anniversary: { weight: 3, cats: ["Home Decor", "Warli Art"] },
  wedding: { weight: 3, cats: ["Home Decor", "Warli Art", "Grass Weaving"] },
  festival: { weight: 3, cats: ["Home Decor", "Warli Art", "Pottery"] },
  earthy: { weight: 2, cats: ["Woodwork", "Pottery", "Grass Weaving"] },
  colourful: { weight: 2, cats: ["Crochet", "Home Decor"] },
  colorful: { weight: 2, cats: ["Crochet", "Home Decor"] },
  gift: { weight: 1, cats: ["Crochet", "Home Decor", "Warli Art"] },
};

// Filler that carries no meaning, and compliments that shouldn't count as "unknown words"
const STOP_WORDS = new Set(
  ("a an the and or for of in on at to with from by is are be it its i me my we our you your something anything everything " +
    "looking want need like some any one ones show find get give got have has buy order purchase search please can could would " +
    "that this these those than then under over below above between around about within upto up max maximum min minimum budget " +
    "rs inr tones tone thing things piece pieces item items product products available there here what which who how do does " +
    "new good nice best").split(" ")
);
const FLUFF = new Set("cute pretty beautiful lovely amazing awesome cool unique special little small big large adorable sweet".split(" "));
const CHEAP_WORDS = new Set(["cheap", "cheaper", "cheapest", "affordable", "inexpensive"]);

// ---------- text helpers ----------

function stem(w) {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && /(uses|sses|xes|zes|ches|shes)$/.test(w)) w = w.slice(0, -2); // octopuses -> octopus, boxes -> box (but roses -> rose)
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) w = w.slice(0, -1);
  return w;
}

function normalize(text) {
  let t = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // macramé -> macrame
  for (const [re, to] of PHRASES) t = t.replace(re, ` ${to} `);
  return t;
}

function tokenize(text) {
  return normalize(text).replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
}

// optimal-string-alignment distance: a swapped pair of letters ("keychian") counts as ONE mistake
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

const ALIAS_STEMS = Object.fromEntries(Object.entries(ALIASES).map(([k, v]) => [stem(k), v.map(stem)]));
const CATEGORY_STEMS = Object.fromEntries(
  Object.entries(CATEGORY_TERMS).map(([cat, terms]) => [cat, new Set(terms.map(stem))])
);

const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// ---------- budgets ----------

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

// ---------- small talk ----------

/** Friendly replies for messages that aren't product searches ("hi", "thanks", "what can you do"). Otherwise null. */
export function smallTalk(query) {
  const q = query.toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  if (/^(hi+|hello+|hey+|hiya|hola|namaste|good (morning|afternoon|evening))( there| craftline)?$/.test(q))
    return "Hi! Tell me what you're looking for, like \"a keychain under ₹300\", \"a soft toy\" or \"something blue\", and I'll find it in the shop.";
  if (/^(thanks|thank you|thx|ty|thanks a lot|thank you so much|great|awesome|perfect|ok|okay|cool)$/.test(q))
    return "You're welcome! Ask me for anything else, or tap a product to see it.";
  if (/^(bye|goodbye|see you|cya)$/.test(q)) return "Bye! Come back any time.";
  if (/^(help|what can you do|how does this work|how do i use this|what do you do)$/.test(q))
    return "I search the shop for you. Try a product (keychain, pouch, octopus), a colour (red, blue), a craft (crochet, pottery, Warli art), a budget (\"under ₹300\") or an idea (\"a gift for a kid\"). I'll show the matching pieces with their photos.";
  return null;
}

const BROWSE_ALL = /^(show|see|list|browse|display)?\s*(me\s*)?(all|everything|every product|all products|all items|the catalogue|the catalog|your products|the shop|what do you (have|sell))\s*$/;

// ---------- the matcher ----------

function indexProduct(p) {
  const nameWords = tokenize(p.name).filter((w) => !STOP_WORDS.has(w)).map(stem);
  const restWords = tokenize(`${p.category} ${p.description || ""} ${p.materials || ""}`).map(stem);
  return { nameWords, name: new Set(nameWords), restWords, rest: new Set(restWords) };
}

// every word the shop knows about (stem -> display word + importance), used to fix typos
function buildVocabulary(products) {
  const vocab = new Map();
  const add = (word, weight) => {
    const s = stem(word);
    if (!vocab.has(s) || vocab.get(s).weight < weight) vocab.set(s, { word, weight });
  };
  products.forEach((p) => {
    tokenize(p.name).forEach((w) => !STOP_WORDS.has(w) && add(w, 3));
    tokenize(`${p.category} ${p.description || ""}`).forEach((w) => !STOP_WORDS.has(w) && w.length > 2 && add(w, 1));
  });
  Object.values(CATEGORY_TERMS).flat().forEach((w) => add(w, 2));
  Object.keys(ALIASES).forEach((w) => add(w, 2));
  Object.keys(OCCASIONS).forEach((w) => add(w, 2));
  return vocab;
}

// how well one search term fits one product: craft 20, name 6, start-of-name-word 4, description 2, start-of-description-word 1
function strength(term, p, idx) {
  let best = term.categories.has(p.category) ? 20 : 0;
  const prefixHit = (alt, list) => alt.length >= 4 && list.some((w) => w.length > alt.length && w.startsWith(alt));
  for (const alt of term.alts) {
    if (idx.name.has(alt)) best = Math.max(best, 6);
    else if (prefixHit(alt, idx.nameWords)) best = Math.max(best, 4);
    else if (idx.rest.has(alt)) best = Math.max(best, 2);
    else if (prefixHit(alt, idx.restWords)) best = Math.max(best, 1);
  }
  return best;
}

/**
 * @param {string} query
 * @param {Array} products  catalogue rows ({ name, category, price, description, materials, ... })
 * @param {number} [limit=6]  max products to return (a results page passes products.length)
 * @returns {{ products: Array, total: number, summary: string, matched: boolean }}
 *   total = how many matched in all (can be more than were returned)
 */
export function matchProducts(query, products, limit = 6) {
  if (!products || products.length === 0) {
    return { products: [], total: 0, matched: false, summary: "I'm still loading the catalogue. Give it a second and ask again." };
  }

  if (BROWSE_ALL.test(query.toLowerCase().trim())) {
    const shown = products.slice(0, limit);
    return {
      products: shown, total: products.length, matched: true,
      summary: `We have ${products.length} pieces in the shop. Here ${shown.length === 1 ? "is the first one" : `are the first ${shown.length}`}:`,
    };
  }

  const budget = parseBudget(query);
  const indexes = products.map(indexProduct);
  const vocab = buildVocabulary(products);
  const rawTokens = tokenize(query);
  const wantsCheap = rawTokens.some((t) => CHEAP_WORDS.has(t));

  // occasions nudge crafts; they are never searched for as words
  const occasionBoost = {};
  rawTokens.forEach((t) => {
    // (crafts listed first in an occasion are the better fit: a tiny bonus lets them win ties)
    if (OCCASIONS[t]) OCCASIONS[t].cats.forEach((c, i, all) => (occasionBoost[c] = (occasionBoost[c] || 0) + OCCASIONS[t].weight + (all.length - i) * 0.1));
  });
  const hasOccasion = Object.keys(occasionBoost).length > 0;

  // ---- turn the words into search terms ----
  const terms = [];
  const corrected = []; // [{ from, to }]
  rawTokens.forEach((t) => {
    if (OCCASIONS[t] || STOP_WORDS.has(t) || FLUFF.has(t) || CHEAP_WORDS.has(t) || /^\d+k?$/.test(t)) return;
    let s = stem(t);
    if (!vocab.has(s)) {
      // plurals are ambiguous ("houses" is house+s, "octopuses" is octopus+es): try the other readings against the shop's words
      const reading = [t.replace(/s$/, ""), t.replace(/es$/, "")].map(stem).find((x) => vocab.has(x));
      if (reading) s = reading;
    }
    if (!vocab.has(s) && t.length >= 6) {
      // a typo? (6+ letters only, so short real words like "chair" aren't "fixed" into "chain")
      // take the closest product/craft/synonym word within 1 slip (2 for long words)
      const maxSlips = t.length >= 10 ? 2 : 1; // and the first letter must match: "earrings" must never become "farming"
      let best = null;
      for (const [word, info] of vocab) {
        if (info.weight < 2 || word[0] !== s[0] || Math.abs(word.length - s.length) > maxSlips) continue; // never "fix" toward a stray description word
        const dist = distance(s, word);
        if (dist <= maxSlips && (!best || dist < best.dist || (dist === best.dist && info.weight > best.weight))) {
          best = { stem: word, shown: info.word, dist, weight: info.weight };
        }
      }
      if (best) {
        corrected.push({ from: t, to: best.shown });
        s = best.stem;
      }
    }
    const alts = new Set([s, ...(ALIAS_STEMS[s] || [])]);
    const categories = new Set(Object.keys(CATEGORY_STEMS).filter((cat) => CATEGORY_STEMS[cat].has(s)));
    terms.push({ word: t, stem: s, alts, categories });
  });

  // a word that matches nothing in the shop is dropped (and mentioned), never allowed to veto the rest
  const matchesSomething = (term) => products.some((p, i) => strength(term, p, indexes[i]) > 0);
  const active = terms.filter(matchesSomething);
  const ignored = terms.filter((t) => !matchesSomething(t)).map((t) => t.word).filter((w) => w.length >= 4);
  const namedCrafts = [...new Set(active.flatMap((t) => [...t.categories]))];
  const itemTerms = active.filter((t) => t.categories.size === 0);
  // (numbers count too, so "Barrel Mug – Style 2" finds Style 2 and not Style 1)
  const typedStems = new Set([...terms.map((t) => t.stem), ...rawTokens.filter((t) => /^\d+$/.test(t))]);

  const scored = products.map((p, i) => {
    const idx = indexes[i];
    const strengths = itemTerms.map((t) => strength(t, p, idx));
    // typing (nearly) a product's whole name puts that product first
    // (if two names are both fully typed, the longer, more specific one wins)
    const exactName = idx.nameWords.length > 0 && idx.nameWords.every((w) => typedStems.has(w)) ? 40 + idx.nameWords.length : 0;
    const craft = namedCrafts.includes(p.category) ? 20 : 0;
    return { p, strengths, score: strengths.reduce((a, b) => a + b, 0) + craft + exactName + (occasionBoost[p.category] || 0) };
  });

  // ---- choose the pool ----
  let pool;
  if (namedCrafts.length > 0) {
    pool = scored.filter((s) => namedCrafts.includes(s.p.category));
    if (itemTerms.length > 0) {
      const all = pool.filter((s) => s.strengths.every((x) => x > 0));
      const some = pool.filter((s) => s.strengths.some((x) => x > 0));
      pool = all.length ? all : some.length ? some : pool;
    }
  } else if (active.length > 0) {
    const all = scored.filter((s) => s.strengths.every((x) => x > 0)); // matches every word asked for
    pool = all.length ? all : scored.filter((s) => s.strengths.some((x) => x > 0));
  } else if (hasOccasion) {
    pool = scored.filter((s) => (occasionBoost[s.p.category] || 0) > 0);
  } else if (terms.length === 0 && (budget || wantsCheap)) {
    pool = scored; // only a budget / "cheap" was asked for: browse by price
  } else {
    pool = [];
  }

  // ---- budget ----
  const inBudget = (p) => !budget || (p.price >= budget.min && p.price <= budget.max);
  const priceBias = wantsCheap || (budget && budget.kind === "under");
  const order = (list) =>
    [...list].sort((a, b) => (wantsCheap ? a.p.price - b.p.price : b.score - a.score || (priceBias ? a.p.price - b.p.price : 0)));
  let ranked = order(pool);
  let note = "";
  if (budget) {
    const within = ranked.filter((s) => inBudget(s.p));
    if (within.length === 0 && ranked.length > 0) {
      const subject = namedCrafts.length ? `in ${namedCrafts.join(" or ")}` : "matching that";
      note = `Nothing ${subject}${budgetPhrase(budget)}`;
      const target = budget.max === Infinity ? budget.min : budget.center ?? budget.max;
      ranked = [...ranked].sort((a, b) => Math.abs(a.p.price - target) - Math.abs(b.p.price - target));
    } else {
      ranked = within;
    }
  }

  const picks = ranked.slice(0, limit).map((s) => s.p);

  if (picks.length === 0) {
    const fallback = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
    return {
      matched: false, total: 0, products: fallback,
      summary:
        `I couldn't find anything that matches "${query}". Try a product (keychain, pouch, octopus), a colour, a craft ` +
        `(crochet, pottery, grass weaving, woodwork, Warli art, home decor) or a budget like "under ₹500". Here are a few of our most affordable pieces in the meantime:`,
    };
  }

  const total = ranked.length;
  const what = namedCrafts.length ? ` in ${namedCrafts.join(" & ")}` : "";
  const howMany = total > picks.length ? `the top ${picks.length} of ${total} pieces` : picks.length === 1 ? "1 piece" : `${picks.length} pieces`;
  const verb = picks.length === 1 ? "is" : "are";
  const fits = total === 1 ? "fits" : "fit";
  let summary = note
    ? `${note}. Here ${verb} the ${picks.length === 1 ? "closest" : `${picks.length} closest`} by price:`
    : `Here ${verb} ${howMany}${what}${budgetPhrase(budget)} that ${fits} "${query}":`;
  if (corrected.length) {
    summary = `Showing results for ${corrected.map((c) => `“${c.to}”`).join(" and ")} (you typed ${corrected.map((c) => `“${c.from}”`).join(" and ")}). ` + summary;
  }
  if (ignored.length) {
    summary = `I couldn't find anything for ${ignored.map((w) => `“${w}”`).join(" or ")}, so I searched for the rest. ` + summary;
  }
  return { products: picks, total, summary, matched: true };
}
