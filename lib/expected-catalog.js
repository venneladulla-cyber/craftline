// What the latest supabase/schema.sql (and supabase/crochet-products.sql) put in the database.
// Used only by the local-development notice and /api/diagnose to tell you if your database is behind.
// If you add or remove products on purpose, update these numbers (or delete the notice, see README).
export const EXPECTED_CATALOG = { products: 27, crochet: 17 };
