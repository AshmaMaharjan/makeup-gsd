import { neon } from "@neondatabase/serverless";
import "dotenv/config";

const sql = neon(process.env.DATABASE_URL!);

interface SeedProduct {
  name: string;
  slug: string;
  description: string;
  price: number;
  category: "lips" | "eyes" | "face";
  subcategory: string;
  brand: string;
  imageUrl: string;
}

const products: SeedProduct[] = [
  // LIPS (8 products)
  {
    name: "Velvet Matte Lipstick",
    slug: "velvet-matte-lipstick",
    description: "A rich, full-coverage matte lipstick that glides on smoothly and lasts all day. Available in a stunning deep rose shade.",
    price: 24.99,
    category: "lips",
    subcategory: "lipstick",
    brand: "VelvetLux",
    imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
  },
  {
    name: "Satin Kiss Lip Gloss",
    slug: "satin-kiss-lip-gloss",
    description: "A high-shine, non-sticky lip gloss that delivers mirror-like brilliance with a hint of berry tint.",
    price: 18.99,
    category: "lips",
    subcategory: "lip gloss",
    brand: "BloomBeauty",
    imageUrl: "https://images.unsplash.com/photo-1695634504014-494a9a07eaf0?w=400&h=400&fit=crop",
  },
  {
    name: "Perfect Line Lip Liner",
    slug: "perfect-line-lip-liner",
    description: "A creamy, long-wearing lip liner that defines and shapes lips with precision. Pairs perfectly with any lipstick.",
    price: 15.99,
    category: "lips",
    subcategory: "lip liner",
    brand: "PetalSoft",
    imageUrl: "https://images.unsplash.com/photo-1619373159913-668d80399b63?w=400&h=400&fit=crop",
  },
  {
    name: "Bloom Rose Lipstick",
    slug: "bloom-rose-lipstick",
    description: "A nourishing, buildable lipstick infused with rose extract. Delivers a beautiful satin finish in a classic red tone.",
    price: 28.99,
    category: "lips",
    subcategory: "lipstick",
    brand: "BloomBeauty",
    imageUrl: "https://images.unsplash.com/photo-1612218798572-dfb779591d56?w=400&h=400&fit=crop",
  },
  {
    name: "Crystal Plump Gloss",
    slug: "crystal-plump-gloss",
    description: "A volumizing lip gloss with light-reflecting particles that make lips look fuller and more luminous.",
    price: 21.99,
    category: "lips",
    subcategory: "lip gloss",
    brand: "GlamGlow",
    imageUrl: "https://images.unsplash.com/photo-1695634504291-d39c8dc8b9e6?w=400&h=400&fit=crop",
  },
  {
    name: "Luxe Cream Lipstick",
    slug: "luxe-cream-lipstick",
    description: "A weightless cream lipstick that delivers bold color payoff with a comfortable, hydrating formula.",
    price: 32.99,
    category: "lips",
    subcategory: "lipstick",
    brand: "LuxeFinish",
    imageUrl: "https://images.unsplash.com/photo-1606158436222-1896b18c5d25?w=400&h=400&fit=crop",
  },
  {
    name: "Nude Bliss Lip Liner",
    slug: "nude-bliss-lip-liner",
    description: "A smooth-glide lip liner in a universally flattering nude shade. Prevents feathering and extends lipstick wear.",
    price: 16.99,
    category: "lips",
    subcategory: "lip liner",
    brand: "PetalSoft",
    imageUrl: "https://images.unsplash.com/photo-1616592079624-575de673daff?w=400&h=400&fit=crop",
  },
  {
    name: "Berry Burst Lip Tint",
    slug: "berry-burst-lip-tint",
    description: "A lightweight, water-based lip tint that gives a natural flush of berry color that lasts through meals.",
    price: 19.99,
    category: "lips",
    subcategory: "lip gloss",
    brand: "BloomBeauty",
    imageUrl: "https://images.unsplash.com/photo-1695634504082-ac030c2612f7?w=400&h=400&fit=crop",
  },

  // EYES (7 products)
  {
    name: "Smoky Nights Palette",
    slug: "smoky-nights-palette",
    description: "A 12-shade eyeshadow palette with velvety mattes and shimmering metallics, perfect for creating dramatic smoky eyes.",
    price: 38.99,
    category: "eyes",
    subcategory: "eyeshadow palette",
    brand: "GlamGlow",
    imageUrl: "https://images.unsplash.com/photo-1583012279653-1575246476c0?w=400&h=400&fit=crop",
  },
  {
    name: "Precision Gel Eyeliner",
    slug: "precision-gel-eyeliner",
    description: "A waterproof gel eyeliner that delivers intense color with a single stroke. Stays smudge-free for up to 16 hours.",
    price: 22.99,
    category: "eyes",
    subcategory: "eyeliner",
    brand: "LuxeFinish",
    imageUrl: "https://images.unsplash.com/photo-1615049657550-334347486f23?w=400&h=400&fit=crop",
  },
  {
    name: "Volume Max Mascara",
    slug: "volume-max-mascara",
    description: "A volumizing mascara with a curved brush that lifts, separates, and adds dramatic volume to every lash.",
    price: 26.99,
    category: "eyes",
    subcategory: "mascara",
    brand: "VelvetLux",
    imageUrl: "https://images.unsplash.com/photo-1631237535242-b6ef156c91b3?w=400&h=400&fit=crop",
  },
  {
    name: "Petal Shimmer Palette",
    slug: "petal-shimmer-palette",
    description: "A romantic 9-shade palette featuring soft pinks, golds, and mauves with buttery-smooth pigmentation.",
    price: 34.99,
    category: "eyes",
    subcategory: "eyeshadow palette",
    brand: "PetalSoft",
    imageUrl: "https://images.unsplash.com/photo-1594903696739-2551e8c2d0f1?w=400&h=400&fit=crop",
  },
  {
    name: "Cat Eye Liquid Liner",
    slug: "cat-eye-liquid-liner",
    description: "A felt-tip liquid liner with a flexible brush for effortless winged liner looks. Jet-black and ultra-precise.",
    price: 20.99,
    category: "eyes",
    subcategory: "eyeliner",
    brand: "GlamGlow",
    imageUrl: "https://images.unsplash.com/photo-1604225580396-961d344f222c?w=400&h=400&fit=crop",
  },
  {
    name: "Lash Drama Mascara",
    slug: "lash-drama-mascara",
    description: "A lengthening mascara that adds stunning length without clumping. The slim wand reaches every corner lash.",
    price: 24.99,
    category: "eyes",
    subcategory: "mascara",
    brand: "BloomBeauty",
    imageUrl: "https://images.unsplash.com/photo-1631237534292-e3028161e6d1?w=400&h=400&fit=crop",
  },
  {
    name: "Sunset Glow Palette",
    slug: "sunset-glow-palette",
    description: "A warm-toned palette with 10 shades ranging from golden peach to deep burgundy. Perfect for everyday to evening looks.",
    price: 42.99,
    category: "eyes",
    subcategory: "eyeshadow palette",
    brand: "LuxeFinish",
    imageUrl: "https://images.unsplash.com/photo-1625094640367-05f84293fe42?w=400&h=400&fit=crop",
  },

  // FACE (7 products)
  {
    name: "Flawless Silk Foundation",
    slug: "flawless-silk-foundation",
    description: "A medium-to-full coverage liquid foundation with a natural satin finish. Blends seamlessly for an airbrushed look.",
    price: 36.99,
    category: "face",
    subcategory: "foundation",
    brand: "VelvetLux",
    imageUrl: "https://images.unsplash.com/photo-1643185450492-6ba77dea00f6?w=400&h=400&fit=crop",
  },
  {
    name: "Bright Eyes Concealer",
    slug: "bright-eyes-concealer",
    description: "A hydrating, crease-proof concealer that instantly brightens under-eyes and covers blemishes with a radiant finish.",
    price: 22.99,
    category: "face",
    subcategory: "concealer",
    brand: "PetalSoft",
    imageUrl: "https://images.unsplash.com/photo-1616703386292-a1e346b976d7?w=400&h=400&fit=crop",
  },
  {
    name: "Rose Petal Blush",
    slug: "rose-petal-blush",
    description: "A silky powder blush that adds a natural flush of color to cheeks. Buildable formula with a soft matte finish.",
    price: 25.99,
    category: "face",
    subcategory: "blush",
    brand: "BloomBeauty",
    imageUrl: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&h=400&fit=crop",
  },
  {
    name: "Sun-Kissed Bronzer",
    slug: "sun-kissed-bronzer",
    description: "A matte bronzer that warms up the complexion and adds natural-looking dimension. Perfect for contouring and all-over glow.",
    price: 29.99,
    category: "face",
    subcategory: "bronzer",
    brand: "GlamGlow",
    imageUrl: "https://images.unsplash.com/photo-1605474082506-21d31d9d95e8?w=400&h=400&fit=crop",
  },
  {
    name: "Glass Skin Primer",
    slug: "glass-skin-primer",
    description: "A smoothing primer that minimizes pores and creates a dewy, glass-like base for makeup. Extends foundation wear up to 12 hours.",
    price: 28.99,
    category: "face",
    subcategory: "primer",
    brand: "LuxeFinish",
    imageUrl: "https://images.unsplash.com/photo-1623882150544-6e55b195a115?w=400&h=400&fit=crop",
  },
  {
    name: "Matte Perfection Foundation",
    slug: "matte-perfection-foundation",
    description: "A lightweight, oil-free foundation that controls shine and blurs imperfections for a flawless matte finish all day.",
    price: 34.99,
    category: "face",
    subcategory: "foundation",
    brand: "GlamGlow",
    imageUrl: "https://images.unsplash.com/photo-1612817289860-7e7f8f84d759?w=400&h=400&fit=crop",
  },
  {
    name: "Dewy Glow Highlighter",
    slug: "dewy-glow-highlighter",
    description: "A luminous powder highlighter that catches the light for a stunning, lit-from-within radiance on cheekbones and brow bones.",
    price: 27.99,
    category: "face",
    subcategory: "highlighter",
    brand: "VelvetLux",
    imageUrl: "https://images.unsplash.com/photo-1575618898071-e4d15edad418?w=400&h=400&fit=crop",
  },
];

async function seed() {
  console.log("Seeding GlamCart database...\n");

  // Clear existing data (respect FK order)
  await sql`DELETE FROM order_items`;
  await sql`DELETE FROM orders`;
  await sql`DELETE FROM cart_items`;
  await sql`DELETE FROM products`;

  // Insert products
  for (const item of products) {
    await sql`
      INSERT INTO products (name, slug, description, price, category, subcategory, brand, "imageUrl")
      VALUES (${item.name}, ${item.slug}, ${item.description}, ${item.price}, ${item.category}, ${item.subcategory}, ${item.brand}, ${item.imageUrl})
    `;
    console.log(`  Inserted: ${item.name} (${item.brand}) - $${item.price}`);
  }

  const count = await sql`SELECT COUNT(*) as count FROM products`;
  console.log(`\nDone! ${count[0].count} products inserted.`);

  const categories = await sql`
    SELECT category, COUNT(*) as count FROM products GROUP BY category
  `;

  console.log("\nCategory breakdown:");
  for (const cat of categories) {
    console.log(`  ${cat.category}: ${cat.count} products`);
  }
}

seed().catch(console.error);
