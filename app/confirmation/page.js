import { Suspense } from "react";
import ConfirmationClient from "./ConfirmationClient";

export const metadata = { title: "Order Confirmed — Craftline" };

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="page-frame" style={{ padding: 22 }}>Loading…</div>}>
      <ConfirmationClient />
    </Suspense>
  );
}
