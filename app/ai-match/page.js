"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductImage from "@/components/ProductImage";
import { fetchProducts } from "@/lib/catalog";
import { matchProducts, smallTalk } from "@/lib/matcher";

// Starter ideas, written for what the shop actually sells. Edit freely.
const suggestions = [
  "A keychain under ₹300",
  "Cute soft toy for a gift",
  "A wooden coffee mug",
  "A Warli painting",
  "A grass basket under ₹450",
];

const SHOWN = 6; // product cards per answer; if more match, a "See all" link appears

export default function AIMatchPage() {
  const [products, setProducts] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! Tell me what you're looking for, like a product (keychain, pouch, octopus), a colour, a budget or an idea (\"a gift for a kid\"), and I'll find it in the shop.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetchProducts().then((result) => {
      if (result.success) setProducts(result.products);
      else setLoadError(result.error);
    });
  }, []);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    });
  }

  function answer(value) {
    if (loadError) {
      return { text: `I couldn't reach the shop's catalogue just now (${loadError}). Please try again in a moment.` };
    }
    const match = matchProducts(value, products, SHOWN);
    // products win: "good morning" finds the Good Morning mugs. Small talk only answers when nothing matched.
    if (!match.matched) {
      const chat = smallTalk(value);
      if (chat) return { text: chat };
    }
    const more = match.matched && match.total > match.products.length;
    return {
      text: match.summary,
      products: match.products,
      seeAll: more ? { href: `/search?q=${encodeURIComponent(value)}`, total: match.total } : null,
    };
  }

  function sendMessage(text) {
    const value = (text ?? input).trim();
    if (!value) return;
    setMessages((m) => [...m, { role: "user", text: value }]);
    setInput("");
    setTyping(true);
    scrollToBottom();

    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", ...answer(value) }]);
      setTyping(false);
      scrollToBottom();
    }, 600);
  }

  return (
    <div className="page-frame">
      <PageHeader crumbs={[{ label: "Home", href: "/" }, { label: "AI Craft Match" }]} />

      <div style={{ padding: "18px 22px 0" }}>
        <h1 style={{ fontSize: 17, marginBottom: 4, color: "var(--indigo-dark)" }}>Find something, hands-on</h1>
        <div className="label">
          Type what you&apos;re after. Everything I show comes from products actually in the shop.
        </div>
      </div>

      <div className="ai-chat-shell" style={{ marginTop: 14 }}>
        <div className="ai-chat-messages" ref={scrollRef} aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role}`}>
              {m.text}
              {m.products && (
                <div className="chat-products">
                  {m.products.map((p) => (
                    <Link key={p.id} href={`/product/${p.id}`} className="chat-product-card">
                      <ProductImage className="ph-img" src={p.imageUrl} gradient={p.gradient} alt={p.name} />
                      <div className="meta">
                        <div className="t">{p.name}</div>
                        <div className="pr">₹{p.price.toLocaleString("en-IN")}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
              {m.seeAll && (
                <Link href={m.seeAll.href} className="chat-see-all">
                  See all {m.seeAll.total} results →
                </Link>
              )}
            </div>
          ))}
          {typing && <div className="chat-typing">Searching the shop…</div>}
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
            placeholder='e.g. "a keychain under ₹300" or "soft toy"'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            aria-label="What are you looking for?"
          />
          <button className="btn primary" onClick={() => sendMessage()}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
