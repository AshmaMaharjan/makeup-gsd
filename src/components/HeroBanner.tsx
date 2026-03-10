import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="w-full bg-gradient-to-r from-pink-50 via-rose-100 to-pink-100 py-24 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-rose-400 mb-4">
        Discover Your Perfect Look
      </h1>
      <p className="text-lg text-rose-300 mb-8 max-w-xl mx-auto">
        Explore our curated collection of premium makeup essentials for every occasion.
      </p>
      <Link
        href="/products"
        className="inline-block bg-rose-300 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:bg-rose-400 transition-all duration-200"
      >
        Shop Now
      </Link>
    </section>
  );
}
