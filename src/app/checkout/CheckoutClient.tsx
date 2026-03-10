"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  name: string;
  price: number;
  imageUrl: string;
  slug: string;
}

interface CheckoutClientProps {
  items: CartItem[];
}

export default function CheckoutClient({ items }: CheckoutClientProps) {
  const router = useRouter();
  const [shippingName, setShippingName] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [shippingZip, setShippingZip] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const total = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");

    // Validate fields
    const newErrors: Record<string, string> = {};
    if (!shippingName.trim()) newErrors.shippingName = "Full name is required";
    if (!shippingAddress.trim())
      newErrors.shippingAddress = "Address is required";
    if (!shippingCity.trim()) newErrors.shippingCity = "City is required";
    if (!shippingZip.trim()) newErrors.shippingZip = "ZIP code is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingName,
          shippingAddress,
          shippingCity,
          shippingZip,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setServerError(data.error || "Failed to place order");
        setSubmitting(false);
        return;
      }

      const data = await res.json();
      router.push(`/order-confirmation/${data.orderId}`);
    } catch {
      setServerError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left column: Shipping form */}
        <div className="bg-white rounded-xl border border-pink-100 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Shipping Information
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={shippingName}
                onChange={(e) => setShippingName(e.target.value)}
                className="w-full border border-pink-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                placeholder="Jane Doe"
              />
              {errors.shippingName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.shippingName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Address
              </label>
              <input
                type="text"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="w-full border border-pink-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                placeholder="123 Main St"
              />
              {errors.shippingAddress && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.shippingAddress}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                City
              </label>
              <input
                type="text"
                value={shippingCity}
                onChange={(e) => setShippingCity(e.target.value)}
                className="w-full border border-pink-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                placeholder="New York"
              />
              {errors.shippingCity && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.shippingCity}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                ZIP Code
              </label>
              <input
                type="text"
                value={shippingZip}
                onChange={(e) => setShippingZip(e.target.value)}
                className="w-full border border-pink-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent"
                placeholder="10001"
              />
              {errors.shippingZip && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.shippingZip}
                </p>
              )}
            </div>
          </div>

          {serverError && (
            <p className="text-red-500 text-sm mt-4">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-rose-400 hover:bg-rose-500 text-white py-3 rounded-lg font-medium mt-6 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </button>
        </div>

        {/* Right column: Order summary */}
        <div className="bg-white rounded-xl border border-pink-100 p-6 h-fit">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Order Summary
          </h2>

          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {item.name}{" "}
                  <span className="text-gray-400">x{item.quantity}</span>
                </span>
                <span className="text-gray-800 font-medium">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-pink-100 my-4" />

          <div className="flex justify-between">
            <span className="font-bold text-gray-800">Total</span>
            <span className="font-bold text-rose-400">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </form>
  );
}
