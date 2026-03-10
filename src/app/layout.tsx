import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import SearchBar from "@/components/SearchBar";
import UserMenu from "@/components/UserMenu";
import { getSession } from "@/lib/auth";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GlamCart - Discover Your Perfect Look",
  description:
    "Browse and shop premium makeup products. Explore curated collections of lip, eye, and face essentials.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased bg-[#fefcfd]`}>
        {/* Nav */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 hidden sm:block">
                GlamCart
              </span>
            </Link>

            <div className="flex-1 max-w-md mx-4">
              <Suspense
                fallback={
                  <div className="bg-gray-50 border border-gray-200 rounded-full w-full h-10" />
                }
              >
                <SearchBar />
              </Suspense>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/products"
                className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all"
              >
                Shop
              </Link>
              <Link
                href="/cart"
                className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all flex items-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="hidden sm:inline">Cart</span>
              </Link>
              <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block" />
              {session ? (
                <UserMenu
                  user={{ name: session.name, email: session.email }}
                />
              ) : (
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 rounded-full transition-all shadow-sm hover:shadow"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </nav>
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 mt-16">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-gradient-to-br from-rose-400 to-pink-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs">G</span>
                  </div>
                  <span className="font-semibold text-gray-900">GlamCart</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Your destination for premium makeup essentials. Discover beauty products curated for every look.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Shop</h4>
                <div className="space-y-2">
                  <Link href="/products?category=lips" className="block text-sm text-gray-500 hover:text-rose-500 transition-colors">Lips</Link>
                  <Link href="/products?category=eyes" className="block text-sm text-gray-500 hover:text-rose-500 transition-colors">Eyes</Link>
                  <Link href="/products?category=face" className="block text-sm text-gray-500 hover:text-rose-500 transition-colors">Face</Link>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Account</h4>
                <div className="space-y-2">
                  <Link href="/cart" className="block text-sm text-gray-500 hover:text-rose-500 transition-colors">My Cart</Link>
                  <Link href="/login" className="block text-sm text-gray-500 hover:text-rose-500 transition-colors">Sign In</Link>
                  <Link href="/register" className="block text-sm text-gray-500 hover:text-rose-500 transition-colors">Create Account</Link>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-100 mt-8 pt-6 text-center">
              <p className="text-xs text-gray-400">&copy; 2026 GlamCart. All rights reserved. This is a demo project.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
