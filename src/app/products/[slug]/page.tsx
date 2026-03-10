import { notFound } from "next/navigation";
import Link from "next/link";
import db from "@/lib/db";
import type { Product } from "@/types/product";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = db
    .prepare("SELECT * FROM products WHERE slug = ?")
    .get(slug) as Product | undefined;

  if (!product) {
    return { title: "Product Not Found | GlamCart" };
  }

  return {
    title: `${product.name} | GlamCart`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = db
    .prepare("SELECT * FROM products WHERE slug = ?")
    .get(slug) as Product | undefined;

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <Link
        href="/products"
        className="inline-flex items-center text-rose-400 hover:text-rose-500 mb-6 transition-colors"
      >
        <svg
          className="w-4 h-4 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Products
      </Link>

      <div className="bg-white rounded-xl border border-pink-100 shadow-sm overflow-hidden">
        <div className="bg-pink-50 flex items-center justify-center p-8">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="max-w-2xl w-full h-auto rounded-lg"
          />
        </div>

        <div className="p-8">
          <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-rose-300 mt-1 text-sm font-medium">
            {product.brand}
          </p>
          <p className="text-2xl font-semibold text-rose-400 mt-4">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            {product.description}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-pink-200 rounded-lg overflow-hidden">
              <span className="px-4 py-3 text-gray-600 bg-pink-50 font-medium cursor-not-allowed opacity-60">
                1
              </span>
            </div>
            <button
              disabled
              title="Coming soon"
              className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-3 rounded-lg font-medium cursor-not-allowed opacity-60"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
