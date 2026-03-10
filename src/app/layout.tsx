import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
      >
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-pink-600">
              GlamCart
            </Link>
            <div className="flex items-center gap-6">
              <Link
                href="/products"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Products
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
