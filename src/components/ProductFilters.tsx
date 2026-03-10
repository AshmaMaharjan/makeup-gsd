"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback } from "react";

interface ProductFiltersProps {
  brands: string[];
  categories: string[];
  minPrice: number;
  maxPrice: number;
}

export default function ProductFilters({
  brands,
  categories,
  minPrice,
  maxPrice,
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "";
  const activeBrand = searchParams.get("brand") || "";
  const activeMinPrice = Number(searchParams.get("minPrice")) || minPrice;
  const activeMaxPrice = Number(searchParams.get("maxPrice")) || maxPrice;
  const activeSort = searchParams.get("sort") || "";

  const [priceRange, setPriceRange] = useState<[number, number]>([
    activeMinPrice,
    activeMaxPrice,
  ]);

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });
      router.push("/products?" + params.toString());
    },
    [router, searchParams]
  );

  function handlePriceCommit() {
    const updates: Record<string, string> = {};
    if (priceRange[0] > minPrice) {
      updates.minPrice = String(priceRange[0]);
    } else {
      updates.minPrice = "";
    }
    if (priceRange[1] < maxPrice) {
      updates.maxPrice = String(priceRange[1]);
    } else {
      updates.maxPrice = "";
    }
    updateParams(updates);
  }

  function clearAll() {
    router.push("/products");
    setPriceRange([minPrice, maxPrice]);
  }

  const hasActiveFilters =
    activeCategory || activeBrand || activeMinPrice > minPrice || activeMaxPrice < maxPrice || activeSort;

  return (
    <div className="space-y-6">
      {/* Sort */}
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Sort By
        </h3>
        <select
          value={activeSort}
          onChange={(e) => updateParams({ sort: e.target.value })}
          className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-100 focus:border-rose-300 cursor-pointer"
        >
          <option value="">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Category
        </h3>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                updateParams({ category: activeCategory === cat ? "" : cat })
              }
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-rose-50 text-rose-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <span className="capitalize">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Brand
        </h3>
        <div className="space-y-1">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() =>
                updateParams({ brand: activeBrand === brand ? "" : brand })
              }
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeBrand === brand
                  ? "bg-rose-50 text-rose-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Price Range
        </h3>
        <div className="px-1">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>${priceRange[0].toFixed(0)}</span>
            <span>${priceRange[1].toFixed(0)}</span>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-400">Min</label>
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                step={1}
                value={priceRange[0]}
                onChange={(e) =>
                  setPriceRange([
                    Math.min(Number(e.target.value), priceRange[1] - 1),
                    priceRange[1],
                  ])
                }
                onMouseUp={handlePriceCommit}
                onTouchEnd={handlePriceCommit}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400">Max</label>
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                step={1}
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([
                    priceRange[0],
                    Math.max(Number(e.target.value), priceRange[0] + 1),
                  ])
                }
                onMouseUp={handlePriceCommit}
                onTouchEnd={handlePriceCommit}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={clearAll}
          className="w-full py-2.5 text-sm font-medium text-rose-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
