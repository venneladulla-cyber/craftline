"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4.4 3.6-6.5 8-6.5s8 2.1 8 6.5" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.5 3h2l2.4 12.2a2 2 0 002 1.8h8.2a2 2 0 002-1.7L21 8H6" />
    </svg>
  );
}

export default function Header() {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { count: cartCount } = useCart();
  const { currentUser } = useAuth();

  function handleIconClick() {
    if (searchOpen) {
      runSearch();
    } else {
      setSearchOpen(true);
    }
  }

  function runSearch() {
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <>
      <div className="top-brand-bar">
        <Link href="/" className="brand">
          CRAFTLINE HAVEN
        </Link>
        <div className="top-icons">
          <button className="icon-btn" onClick={handleIconClick} title="Search" aria-label="Search">
            <SearchIcon />
          </button>
          <Link
            href={currentUser ? "/account" : "/login"}
            className="icon-btn"
            title={currentUser ? `Signed in as ${currentUser.firstName}` : "Account"}
            aria-label="Account"
          >
            <AccountIcon />
          </Link>
          <Link href="/cart" className="icon-btn" title="Cart" aria-label="Cart">
            <CartIcon />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
      <div className={`search-flyout${searchOpen ? " open" : ""}`}>
        <input
          className="f"
          placeholder="Search products, artisans, or occasions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") runSearch();
          }}
        />
        <button className="btn primary" onClick={runSearch}>
          Search
        </button>
      </div>
    </>
  );
}
