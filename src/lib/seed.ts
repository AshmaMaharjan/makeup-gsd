import db from "./db";

interface SeedProduct {
  name: string;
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
    description: "A rich, full-coverage matte lipstick that glides on smoothly and lasts all day. Available in a stunning deep rose shade.",
    price: 24.99,
    category: "lips",
    subcategory: "lipstick",
    brand: "VelvetLux",
    imageUrl: "https://placehold.co/400x400/E91E63/white?text=Velvet+Matte",
  },
  {
    name: "Satin Kiss Lip Gloss",
    description: "A high-shine, non-sticky lip gloss that delivers mirror-like brilliance with a hint of berry tint.",
    price: 18.99,
    category: "lips",
    subcategory: "lip gloss",
    brand: "BloomBeauty",
    imageUrl: "https://placehold.co/400x400/F06292/white?text=Satin+Kiss",
  },
  {
    name: "Perfect Line Lip Liner",
    description: "A creamy, long-wearing lip liner that defines and shapes lips with precision. Pairs perfectly with any lipstick.",
    price: 15.99,
    category: "lips",
    subcategory: "lip liner",
    brand: "PetalSoft",
    imageUrl: "https://placehold.co/400x400/EC407A/white?text=Perfect+Line",
  },
  {
    name: "Bloom Rose Lipstick",
    description: "A nourishing, buildable lipstick infused with rose extract. Delivers a beautiful satin finish in a classic red tone.",
    price: 28.99,
    category: "lips",
    subcategory: "lipstick",
    brand: "BloomBeauty",
    imageUrl: "https://placehold.co/400x400/D81B60/white?text=Bloom+Rose",
  },
  {
    name: "Crystal Plump Gloss",
    description: "A volumizing lip gloss with light-reflecting particles that make lips look fuller and more luminous.",
    price: 21.99,
    category: "lips",
    subcategory: "lip gloss",
    brand: "GlamGlow",
    imageUrl: "https://placehold.co/400x400/F48FB1/white?text=Crystal+Plump",
  },
  {
    name: "Luxe Cream Lipstick",
    description: "A weightless cream lipstick that delivers bold color payoff with a comfortable, hydrating formula.",
    price: 32.99,
    category: "lips",
    subcategory: "lipstick",
    brand: "LuxeFinish",
    imageUrl: "https://placehold.co/400x400/C2185B/white?text=Luxe+Cream",
  },
  {
    name: "Nude Bliss Lip Liner",
    description: "A smooth-glide lip liner in a universally flattering nude shade. Prevents feathering and extends lipstick wear.",
    price: 16.99,
    category: "lips",
    subcategory: "lip liner",
    brand: "PetalSoft",
    imageUrl: "https://placehold.co/400x400/AD1457/white?text=Nude+Bliss",
  },
  {
    name: "Berry Burst Lip Tint",
    description: "A lightweight, water-based lip tint that gives a natural flush of berry color that lasts through meals.",
    price: 19.99,
    category: "lips",
    subcategory: "lip gloss",
    brand: "BloomBeauty",
    imageUrl: "https://placehold.co/400x400/E91E63/white?text=Berry+Burst",
  },

  // EYES (7 products)
  {
    name: "Smoky Nights Palette",
    description: "A 12-shade eyeshadow palette with velvety mattes and shimmering metallics, perfect for creating dramatic smoky eyes.",
    price: 38.99,
    category: "eyes",
    subcategory: "eyeshadow palette",
    brand: "GlamGlow",
    imageUrl: "https://placehold.co/400x400/7B1FA2/white?text=Smoky+Nights",
  },
  {
    name: "Precision Gel Eyeliner",
    description: "A waterproof gel eyeliner that delivers intense color with a single stroke. Stays smudge-free for up to 16 hours.",
    price: 22.99,
    category: "eyes",
    subcategory: "eyeliner",
    brand: "LuxeFinish",
    imageUrl: "https://placehold.co/400x400/6A1B9A/white?text=Precision+Gel",
  },
  {
    name: "Volume Max Mascara",
    description: "A volumizing mascara with a curved brush that lifts, separates, and adds dramatic volume to every lash.",
    price: 26.99,
    category: "eyes",
    subcategory: "mascara",
    brand: "VelvetLux",
    imageUrl: "https://placehold.co/400x400/8E24AA/white?text=Volume+Max",
  },
  {
    name: "Petal Shimmer Palette",
    description: "A romantic 9-shade palette featuring soft pinks, golds, and mauves with buttery-smooth pigmentation.",
    price: 34.99,
    category: "eyes",
    subcategory: "eyeshadow palette",
    brand: "PetalSoft",
    imageUrl: "https://placehold.co/400x400/9C27B0/white?text=Petal+Shimmer",
  },
  {
    name: "Cat Eye Liquid Liner",
    description: "A felt-tip liquid liner with a flexible brush for effortless winged liner looks. Jet-black and ultra-precise.",
    price: 20.99,
    category: "eyes",
    subcategory: "eyeliner",
    brand: "GlamGlow",
    imageUrl: "https://placehold.co/400x400/4A148C/white?text=Cat+Eye",
  },
  {
    name: "Lash Drama Mascara",
    description: "A lengthening mascara that adds stunning length without clumping. The slim wand reaches every corner lash.",
    price: 24.99,
    category: "eyes",
    subcategory: "mascara",
    brand: "BloomBeauty",
    imageUrl: "https://placehold.co/400x400/7C4DFF/white?text=Lash+Drama",
  },
  {
    name: "Sunset Glow Palette",
    description: "A warm-toned palette with 10 shades ranging from golden peach to deep burgundy. Perfect for everyday to evening looks.",
    price: 42.99,
    category: "eyes",
    subcategory: "eyeshadow palette",
    brand: "LuxeFinish",
    imageUrl: "https://placehold.co/400x400/6200EA/white?text=Sunset+Glow",
  },

  // FACE (7 products)
  {
    name: "Flawless Silk Foundation",
    description: "A medium-to-full coverage liquid foundation with a natural satin finish. Blends seamlessly for an airbrushed look.",
    price: 36.99,
    category: "face",
    subcategory: "foundation",
    brand: "VelvetLux",
    imageUrl: "https://placehold.co/400x400/FF7043/white?text=Flawless+Silk",
  },
  {
    name: "Bright Eyes Concealer",
    description: "A hydrating, crease-proof concealer that instantly brightens under-eyes and covers blemishes with a radiant finish.",
    price: 22.99,
    category: "face",
    subcategory: "concealer",
    brand: "PetalSoft",
    imageUrl: "https://placehold.co/400x400/FF8A65/white?text=Bright+Eyes",
  },
  {
    name: "Rose Petal Blush",
    description: "A silky powder blush that adds a natural flush of color to cheeks. Buildable formula with a soft matte finish.",
    price: 25.99,
    category: "face",
    subcategory: "blush",
    brand: "BloomBeauty",
    imageUrl: "https://placehold.co/400x400/FFAB91/white?text=Rose+Petal",
  },
  {
    name: "Sun-Kissed Bronzer",
    description: "A matte bronzer that warms up the complexion and adds natural-looking dimension. Perfect for contouring and all-over glow.",
    price: 29.99,
    category: "face",
    subcategory: "bronzer",
    brand: "GlamGlow",
    imageUrl: "https://placehold.co/400x400/FF5722/white?text=Sun+Kissed",
  },
  {
    name: "Glass Skin Primer",
    description: "A smoothing primer that minimizes pores and creates a dewy, glass-like base for makeup. Extends foundation wear up to 12 hours.",
    price: 28.99,
    category: "face",
    subcategory: "primer",
    brand: "LuxeFinish",
    imageUrl: "https://placehold.co/400x400/FFCCBC/333?text=Glass+Skin",
  },
  {
    name: "Matte Perfection Foundation",
    description: "A lightweight, oil-free foundation that controls shine and blurs imperfections for a flawless matte finish all day.",
    price: 34.99,
    category: "face",
    subcategory: "foundation",
    brand: "GlamGlow",
    imageUrl: "https://placehold.co/400x400/FF7043/white?text=Matte+Perfect",
  },
  {
    name: "Dewy Glow Highlighter",
    description: "A luminous powder highlighter that catches the light for a stunning, lit-from-within radiance on cheekbones and brow bones.",
    price: 27.99,
    category: "face",
    subcategory: "highlighter",
    brand: "VelvetLux",
    imageUrl: "https://placehold.co/400x400/FFAB91/white?text=Dewy+Glow",
  },
];

// Clear existing products
db.prepare("DELETE FROM products").run();

// Insert products
const insert = db.prepare(
  `INSERT INTO products (name, description, price, category, subcategory, brand, imageUrl)
   VALUES (@name, @description, @price, @category, @subcategory, @brand, @imageUrl)`
);

const insertAll = db.transaction((items: SeedProduct[]) => {
  for (const item of items) {
    insert.run(item);
    console.log(`  Inserted: ${item.name} (${item.brand}) - $${item.price}`);
  }
});

console.log("Seeding GlamCart database...\n");
insertAll(products);

const count = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
console.log(`\nDone! ${count.count} products inserted.`);

// Show category breakdown
const categories = db.prepare(
  "SELECT category, COUNT(*) as count FROM products GROUP BY category"
).all() as { category: string; count: number }[];

console.log("\nCategory breakdown:");
for (const cat of categories) {
  console.log(`  ${cat.category}: ${cat.count} products`);
}
