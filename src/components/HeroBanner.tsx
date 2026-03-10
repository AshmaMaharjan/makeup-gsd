import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="w-full bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 py-20 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
        Discover Your Perfect Look
      </h1>
      <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto">
        Explore our curated collection of premium makeup essentials for every occasion.
      </p>
      <Link
        href="/products"
        className="inline-block bg-white text-pink-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all duration-200"
      >
        Shop Now
      </Link>
    </section>
  );
}
