// What the latest supabase/schema.sql (and supabase/update-products.sql) put in the database:
// 18 Crochet + 7 Pottery + 7 Woodwork + 6 Grass Weaving + 6 Warli Art + 6 Home Decor = 50.
// Used only by the local-development notice and /api/diagnose to tell you if your database is behind.
// If you add or remove products on purpose, update these numbers (or delete the notice, see README).
export const EXPECTED_CATALOG = { products: 50, crochet: 18 };
