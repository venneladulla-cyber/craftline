import { NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase-client";
import { EXPECTED_CATALOG as EXPECTED } from "@/lib/expected-catalog";

export const dynamic = "force-dynamic";


// the host of the Supabase project this app is reading (public info, it's in .env.local) so you can
// compare it with the project you ran the SQL in: the address bar there shows /project/<this-first-part>
function connectedTo() {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).host;
  } catch {
    return "(NEXT_PUBLIC_SUPABASE_URL is not a valid URL)";
  }
}

export async function GET() {
  if (!isSupabaseConfigured) {
    return NextResponse.json(
      {
        ok: false,
        problem:
          "Supabase isn't configured. .env.local is missing NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY, " +
          "or the dev server wasn't restarted after you added them.",
      },
      { status: 500 }
    );
  }

  const { data, error } = await supabase.from("products").select("id,name,category,image_url,sort_order");
  if (error) {
    return NextResponse.json(
      {
        ok: false,
        connectedTo: connectedTo(),
        problem: `Couldn't read the products table: ${error.message}`,
        fix: "Run supabase/schema.sql in your Supabase SQL Editor, and check .env.local points at the right project.",
      },
      { status: 502 }
    );
  }

  const crochet = data.filter((p) => p.category === "Crochet");
  const crochetPhotos = crochet.filter((p) => (p.image_url || "").toLowerCase().endsWith(".jpg"));
  const upToDate =
    data.length >= EXPECTED.products && crochet.length >= EXPECTED.crochet && crochetPhotos.length >= EXPECTED.crochet;

  return NextResponse.json({
    ok: upToDate,
    connectedTo: connectedTo(),
    summary: upToDate
      ? "Your database is up to date with the latest schema.sql."
      : `Your database is OUT OF DATE: it has ${data.length} products (${crochet.length} Crochet, ${crochetPhotos.length} with photos), ` +
        `but the latest schema.sql creates ${EXPECTED.products} (${EXPECTED.crochet} Crochet with photos). ` +
        "Fix: in the Supabase SQL Editor, run supabase/crochet-products.sql (quickest; only touches the Crochet products) or the full supabase/schema.sql, then hard-refresh the shop.",
    database: { products: data.length, crochet: crochet.length, crochetWithPhotos: crochetPhotos.length },
    expectedAfterLatestSchema: EXPECTED,
    crochetProducts: crochet
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((p) => ({ id: p.id, name: p.name, image: p.image_url })),
  });
}
