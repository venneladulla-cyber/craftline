"use client";

import { EXPECTED_CATALOG } from "@/lib/expected-catalog";

/**
 * Shows a yellow note ONLY while running locally (npm run dev), and only when the database has fewer
 * products than the code expects, which almost always means supabase/crochet-products.sql (or schema.sql)
 * hasn't been run in the Supabase project this app reads. It never appears in a production build.
 */
export default function DevCatalogNotice({ products, loading }) {
  if (process.env.NODE_ENV === "production" || loading || products.length === 0) return null;

  const crochet = products.filter((p) => p.category === "Crochet").length;
  if (products.length >= EXPECTED_CATALOG.products && crochet >= EXPECTED_CATALOG.crochet) return null;

  return (
    <div
      role="status"
      style={{
        background: "#FFF6D6",
        border: "1px solid #F0C95A",
        color: "#5C4300",
        borderRadius: 10,
        padding: "12px 14px",
        margin: "0 0 16px",
        fontSize: 12,
        lineHeight: 1.6,
      }}
    >
      <b>Developer note (only shown on localhost):</b> your database has {products.length} products ({crochet} Crochet), but
      this version of the site expects {EXPECTED_CATALOG.products} ({EXPECTED_CATALOG.crochet} Crochet). Open Supabase → SQL Editor, paste
      the whole of <code>supabase/crochet-products.sql</code>, click Run, then hard-refresh this page (Ctrl+Shift+R). Make sure
      you do it in the Supabase project this app reads (see <code>/api/diagnose</code> → connectedTo).
    </div>
  );
}
