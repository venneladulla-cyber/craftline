import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata = { title: "Search — Craftline" };

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="page-frame" style={{ padding: 22 }}>Loading…</div>}>
      <SearchResults />
    </Suspense>
  );
}
