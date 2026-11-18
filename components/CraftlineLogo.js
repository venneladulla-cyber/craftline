"use client";

import { useState } from "react";

// Uses public/products/craftline-logo.(png|svg|jpg|jpeg|webp). Tries each extension in turn.
const EXTS = ["png", "svg", "jpg", "jpeg", "webp"];

export default function CraftlineLogo() {
  const [i, setI] = useState(0);
  if (i >= EXTS.length) {
    return <div className="logo-word">CRAFTLINE</div>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/products/craftline-logo.${EXTS[i]}`}
      alt="Craftline"
      style={{ display: "block", width: "100%", height: "auto" }}
      onError={() => setI(i + 1)}
    />
  );
}
