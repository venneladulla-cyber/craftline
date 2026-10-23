// Picks the products to show under "You may also like" on a product page.
//  1. other products from the SAME craft, nearest in price first (so related pieces feel like peers)
//  2. only if that craft has fewer than `limit` others, fill with closely related crafts
//     (e.g. a pottery piece falls back to home decor and woodwork), again nearest in price first
// Never includes the product itself. Pure function: same input, same output.

const RELATED_CRAFTS = {
  Pottery: ["Home Decor", "Woodwork", "Grass Weaving"],
  "Grass Weaving": ["Home Decor", "Crochet", "Woodwork"],
  Woodwork: ["Pottery", "Home Decor", "Grass Weaving"],
  "Warli Art": ["Home Decor", "Grass Weaving", "Pottery"],
  "Home Decor": ["Warli Art", "Pottery", "Woodwork", "Grass Weaving"],
  Crochet: ["Grass Weaving", "Home Decor", "Warli Art"],
};

export function relatedProducts(product, allProducts, limit = 4) {
  const priceGap = (p) => Math.abs(p.price - product.price);
  // Array.sort is stable, so equal gaps keep the catalogue's own order
  const nearestPrice = (a, b) => priceGap(a) - priceGap(b);

  const others = allProducts.filter((p) => p.id !== product.id);
  const picked = others.filter((p) => p.category === product.category).sort(nearestPrice);

  if (picked.length < limit) {
    const order = RELATED_CRAFTS[product.category] || [];
    const rank = (p) => {
      const i = order.indexOf(p.category);
      return i === -1 ? order.length : i;
    };
    const fill = others
      .filter((p) => p.category !== product.category)
      .sort((a, b) => rank(a) - rank(b) || nearestPrice(a, b));
    picked.push(...fill);
  }
  return picked.slice(0, limit);
}
