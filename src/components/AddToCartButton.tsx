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

  return (
    <button
      onClick={handleClick}
      disabled={status === "adding"}
      className={`font-medium rounded-xl text-sm transition-all duration-200 ${
        status === "added"
          ? "bg-emerald-500 text-white shadow-sm"
          : "bg-gray-900 hover:bg-gray-800 text-white shadow-sm hover:shadow"
      } ${status === "adding" ? "opacity-70 cursor-wait" : ""} ${className}`}
    >
      {status === "idle"
        ? "Add to Cart"
        : status === "adding"
          ? "Adding..."
          : "\u2713 Added"}
    </button>
  );
}
