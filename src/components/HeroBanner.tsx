import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden min-h-[480px] sm:min-h-[520px] flex items-center">
      {/* Background image with blur */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1400&h=600&fit=crop&q=80"
          alt=""
          fill
          className="object-cover scale-110 blur-sm"
          priority
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30" />
        {/* Rose tint overlay */}
        <div className="absolute inset-0 bg-rose-950/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 sm:py-28 flex flex-col items-center text-center w-full">
        <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold tracking-wider uppercase rounded-full mb-6 border border-white/20">
          New Collection 2026
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight tracking-tight drop-shadow-lg">
          Discover Your
          <span className="block bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent">
            Perfect Look
          </span>
        </h1>
        <p className="text-lg text-gray-200 mb-10 max-w-lg leading-relaxed drop-shadow">
          Explore our curated collection of premium makeup essentials crafted for every occasion and every you.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-rose-500/30 hover:shadow-xl hover:shadow-rose-500/40 hover:scale-[1.02] transition-all duration-200"
          >
            Shop Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/products?category=lips"
            className="inline-flex items-center px-6 py-3.5 border border-white/30 bg-white/10 backdrop-blur-sm text-white font-medium rounded-full hover:bg-white/20 hover:border-white/50 transition-all"
          >
            Browse Categories
          </Link>
        </div>
      </div>
    </section>
  );
}
