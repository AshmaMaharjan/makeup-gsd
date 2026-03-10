export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Link from "next/link";
import sql from "@/lib/db";
import type { Product } from "@/types/product";
import type { Metadata } from "next";
import ProductDetailActions from "@/components/ProductDetailActions";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const rows = await sql`SELECT * FROM products WHERE slug = ${slug}` as Product[];
  const product = rows[0];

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
  const rows = await sql`SELECT * FROM products WHERE slug = ${slug}` as Product[];
  const product = rows[0];

  if (!product) {
    notFound();
  }

  // Get related products from same category
  const related = await sql`
    SELECT * FROM products WHERE category = ${product.category} AND id != ${product.id} ORDER BY RANDOM() LIMIT 4
  ` as Product[];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-gray-600 transition-colors">Home</Link>
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/products" className="hover:text-gray-600 transition-colors">Products</Link>
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-gray-600 capitalize">{product.category}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image */}
        <div className="bg-gray-50 rounded-3xl overflow-hidden aspect-square flex items-center justify-center">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-6">
            <p className="text-sm font-medium text-rose-500 tracking-wide uppercase mb-2">
              {product.brand}
            </p>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>
          </div>

          <p className="text-3xl font-bold text-gray-900 mb-6">
            ${Number(product.price).toFixed(2)}
          </p>

          <p className="text-gray-500 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex items-center gap-3 mb-6 text-sm text-gray-400">
            <span className="capitalize px-3 py-1 bg-gray-50 rounded-full">{product.category}</span>
            <span className="px-3 py-1 bg-gray-50 rounded-full">{product.subcategory}</span>
          </div>

          <ProductDetailActions productId={product.id} />

          <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
            <div>
              <svg className="w-5 h-5 text-gray-400 mx-auto mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <p className="text-xs text-gray-500">Free Shipping</p>
            </div>
            <div>
              <svg className="w-5 h-5 text-gray-400 mx-auto mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <p className="text-xs text-gray-500">Easy Returns</p>
            </div>
            <div>
              <svg className="w-5 h-5 text-gray-400 mx-auto mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <p className="text-xs text-gray-500">Authentic</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            You might also like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {related.map((p) => (
              <div key={p.id} className="group">
                <Link href={`/products/${p.slug}`}>
                  <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-3">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-xs text-rose-400 font-medium">{p.brand}</p>
                  <p className="text-sm text-gray-900 font-medium line-clamp-1">{p.name}</p>
                  <p className="text-sm font-semibold text-gray-900 mt-0.5">${Number(p.price).toFixed(2)}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
