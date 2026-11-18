import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer" style={{ gridTemplateColumns: "1fr auto" }}>
      <div>
        <b>Craftline Haven</b>
        <br />
        AI-assisted, socially driven marketplace for handmade goods.
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        <Link href="/contact">Contact Us</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/feedback">Leave Feedback</Link>
      </div>
    </footer>
  );
}
