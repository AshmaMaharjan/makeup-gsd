import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import SearchBar from "@/components/SearchBar";
import UserMenu from "@/components/UserMenu";
import { getSession } from "@/lib/auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-pink-50/30`}
      >
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-pink-100">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-rose-400">
              GlamCart
            </Link>
            <Suspense
              fallback={
                <div className="bg-pink-50 border border-pink-200 rounded-lg w-full sm:w-64 h-[38px]" />
              }
            >
              <SearchBar />
            </Suspense>
            <div className="flex items-center gap-6">
              <Link
                href="/products"
                className="text-rose-300 hover:text-rose-400 font-medium transition-colors"
              >
                Products
              </Link>
              <Link
                href="/cart"
                className="text-rose-300 hover:text-rose-400 font-medium transition-colors"
              >
                Cart
              </Link>
              {session ? (
                <UserMenu
                  user={{ name: session.name, email: session.email }}
                />
              ) : (
                <Link
                  href="/login"
                  className="text-rose-400 hover:text-rose-500 font-medium transition-colors"
                >
                  Log in
                </Link>
              )}
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
