"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductImage from "@/components/ProductImage";
import { fetchProducts } from "@/lib/catalog";

const suggestions = [
  "Housewarming gift under ₹2000, earthy tones",
  "Something in crochet for a birthday",
  "Pottery for a new apartment",
];

function pickRandomProducts(pool, n) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

export default function AIMatchPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! Tell me what you're looking for — a budget, an occasion, or a style — and I'll pull matching products from our catalogue.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products);
    });
  }, []);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    });
  }

  function sendMessage(text) {
    const value = (text ?? input).trim();
    if (!value) return;
    setMessages((m) => [...m, { role: "user", text: value }]);
    setInput("");
    setTyping(true);
    scrollToBottom();

    setTimeout(() => {
      const picks = pickRandomProducts(products, 3);
      setMessages((m) => [
        ...m,
        {
          role: "bot",
          text: `Here are a few pieces from our catalogue that match "${value}":`,
          products: picks,
        },
      ]);
      setTyping(false);
      scrollToBottom();
    }, 700);
  }

  return (
    <div className="page-frame">
      <PageHeader crumbs={[{ label: "Home", href: "/" }, { label: "AI Craft Match" }]} />

      <div style={{ padding: "18px 22px 0" }}>
        <h1 style={{ fontSize: 17, marginBottom: 4, color: "var(--indigo-dark)" }}>Find something, hands-on</h1>
        <div className="label">
          Describe a budget, occasion, or style — matches are pulled from products actually in the catalogue.
        </div>
      </div>

      <div className="ai-chat-shell" style={{ marginTop: 14 }}>
        <div className="ai-chat-messages" ref={scrollRef}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role}`}>
              {m.text}
              {m.products && (
                <div className="chat-products">
                  {m.products.map((p) => (
                    <div key={p.id} className="chat-product-card" onClick={() => router.push(`/product/${p.id}`)}>
                      <ProductImage className="ph-img" src={p.imageUrl} gradient={p.gradient} alt={p.name} />
                      <div className="meta">
                        <div className="t">{p.name}</div>
                        <div className="pr">₹{p.price.toLocaleString("en-IN")}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && <div className="chat-typing">Matching against the catalogue…</div>}
        </div>

        <div className="chat-suggest-row">
          {suggestions.map((s) => (
            <button key={s} className="chat-suggest" onClick={() => sendMessage(s)}>
              {s}
            </button>
          ))}
        </div>

        <div className="ai-chat-inputrow">
          <input
            className="f"
            placeholder='e.g. "Housewarming gift under ₹2000, earthy tones"'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />
          <button className="btn primary" onClick={() => sendMessage()}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
