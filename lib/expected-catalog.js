// What the latest supabase/schema.sql (and supabase/update-products.sql) put in the database:
// 18 Crochet products + 2 placeholder products in each of the other 5 crafts = 28.
// Used only by the local-development notice and /api/diagnose to tell you if your database is behind.
// If you add or remove products on purpose, update these numbers (or delete the notice, see README).
export const EXPECTED_CATALOG = { products: 28, crochet: 18 };
