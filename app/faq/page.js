import SimpleHeader from "@/components/SimpleHeader";

export const metadata = { title: "FAQ — Craftline" };

const faqs = [
  {
    q: "How do I know a product is genuinely handmade?",
    a: "Every listing links to the artisan's profile and, where available, an \"Understand the Craft\" page showing the materials, process, and approximate time behind that item.",
  },
  {
    q: "Where does my impact contribution go?",
    a: "A defined share of profit from every order goes to our selected charitable cause. You can see running totals and where funds go on the Impact page.",
  },
  {
    q: "Can items ship from more than one artisan in a single order?",
    a: "Yes — your cart groups items by the artisan selling them, and each is fulfilled and shipped by that artisan separately.",
  },
  {
    q: "How long does a made-to-order item take?",
    a: "It varies by artisan and craft — typical production time is shown on the product page, alongside whether the item is ready to ship or made to order.",
  },
  {
    q: "How do I become an artisan on Craftline?",
    a: "Use \"Apply to sell\" from the About page or Login screen to start an application. Our team reviews each artisan before they're able to list products.",
  },
  {
    q: "What's your return policy?",
    a: "Because many items are made to order, return windows vary by artisan and are shown on each product page before you buy.",
  },
];

export default function FAQPage() {
  return (
    <div className="page-frame">
      <SimpleHeader rightLabel="Frequently asked questions" />

      <div style={{ padding: "30px 22px", maxWidth: 720, margin: "0 auto" }}>
        <div className="label">Support</div>
        <h1 style={{ fontSize: 22, margin: "6px 0 20px", color: "var(--indigo-dark)" }}>Frequently asked questions</h1>

        {faqs.map((item) => (
          <details
            key={item.q}
            className="box"
            style={{ padding: "14px 16px", marginBottom: 10, cursor: "pointer" }}
          >
            <summary style={{ fontSize: 12.5, fontWeight: 600, color: "var(--indigo-dark)" }}>{item.q}</summary>
            <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.7, marginTop: 10, marginBottom: 0 }}>
              {item.a}
            </p>
          </details>
        ))}

        <div
          className="box"
          style={{
            marginTop: 24,
            padding: 18,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>Still have a question?</div>
            <div className="label">Our support team can help with anything specific to your order.</div>
          </div>
          <a href="/contact" className="btn primary">
            Contact us
          </a>
        </div>
      </div>
    </div>
  );
}
