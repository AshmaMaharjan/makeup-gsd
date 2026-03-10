"use client";

import { useState } from "react";

interface AddToCartButtonProps {
  productId: number;
  quantity?: number;
  className?: string;
}

export default function AddToCartButton({
  productId,
  quantity = 1,
  className = "",
}: AddToCartButtonProps) {
  const [status, setStatus] = useState<"idle" | "adding" | "added">("idle");

  async function handleClick() {
    setStatus("adding");

    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });

      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (!res.ok) {
        setStatus("idle");
        return;
      }

      setStatus("added");
      setTimeout(() => setStatus("idle"), 1500);
    } catch {
      setStatus("idle");
    }
  }

  const baseStyle =
    "font-medium rounded-lg text-white transition-colors duration-200";

  const statusStyle =
    status === "added"
      ? "bg-emerald-500 hover:bg-emerald-600"
      : "bg-rose-400 hover:bg-rose-500";

  const label =
    status === "idle"
      ? "Add to Cart"
      : status === "adding"
        ? "Adding..."
        : "\u2713 Added";

  return (
    <button
      onClick={handleClick}
      disabled={status === "adding"}
      className={`${baseStyle} ${statusStyle} ${className} ${
        status === "adding" ? "opacity-70 cursor-wait" : ""
      }`}
    >
      {label}
    </button>
  );
}
