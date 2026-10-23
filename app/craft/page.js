import PageHeader from "@/components/PageHeader";
import CraftCards from "./CraftCards";

export const metadata = { title: "Understand the Craft — Craftline" };

export default function CraftHubPage() {
  return (
    <div className="page-frame">
      <PageHeader active="/craft" crumbs={[{ label: "Home", href: "/" }, { label: "Understand the Craft" }]} />

      <div style={{ padding: "26px 22px 6px" }}>
        <div className="label">Understand the Craft</div>
        <h1 style={{ fontSize: 22, margin: "6px 0 6px", color: "var(--indigo-dark)" }}>
          Every piece has a process behind it
        </h1>
        <p style={{ fontSize: 12.5, color: "var(--muted)", maxWidth: "60ch", lineHeight: 1.6 }}>
          Pick a craft to see the materials, steps, and time that go into it — so you know exactly what you&apos;re
          buying before you shop.
        </p>
      </div>

      <CraftCards />
    </div>
  );
}
