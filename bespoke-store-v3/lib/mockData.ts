// ============================================================
// MOCK DATA — Replace with Supabase queries when integrating
// ============================================================

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: "tumbler" | "mug" | "water-bottle" | "t-shirt";
  tags: string[];
  isPersonalizable: boolean;
  isNew: boolean;
  isSale: boolean;
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  colors: { name: string; hex: string }[];
  sizes?: string[];
  stock: number;
};

export type Collection = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  tag: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  productName: string;
  avatar: string;
};

// ─── Products ────────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "monogram-matte-tumbler",
    name: "Monogram Matte Tumbler",
    tagline: "Carry your story in every sip",
    description:
      "A double-wall insulated tumbler finished in premium matte. Personalize with your monogram, a date, or a phrase that matters.",
    price: 34.99,
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80",
    ],
    category: "tumbler",
    tags: ["birthday-gifts", "couple-gifts", "personalized"],
    isPersonalizable: true,
    isNew: false,
    isSale: false,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 247,
    colors: [
      { name: "Obsidian", hex: "#171819" },
      { name: "Sand", hex: "#c4a882" },
      { name: "Sage", hex: "#8aab8e" },
      { name: "Blush", hex: "#e8b4b0" },
    ],
    stock: 48,
  },
  {
    id: "p2",
    slug: "artisan-ceramic-mug",
    name: "Artisan Ceramic Mug",
    tagline: "Mornings worth waking up for",
    description:
      "Handcrafted ceramic mug with a textured glaze. Add a custom message to the inside rim — your secret for every morning.",
    price: 28.99,
    originalPrice: 38.99,
    images: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
      "https://images.unsplash.com/photo-1577741314755-048d8525d31e?w=800&q=80",
    ],
    category: "mug",
    tags: ["birthday-gifts", "christmas-gifts", "personalized"],
    isPersonalizable: true,
    isNew: false,
    isSale: true,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 183,
    colors: [
      { name: "Cream", hex: "#f5f0e8" },
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Terra", hex: "#b05a3a" },
    ],
    stock: 62,
  },
  {
    id: "p3",
    slug: "alpine-water-bottle",
    name: "Alpine Water Bottle",
    tagline: "Hydrate with intention",
    description:
      "Triple-insulated stainless steel bottle that keeps drinks cold 48h or hot 24h. Laser-engraved personalization never fades.",
    price: 44.99,
    images: [
      "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=800&q=80",
      "https://images.unsplash.com/photo-1553531580-a9b9f58a6571?w=800&q=80",
    ],
    category: "water-bottle",
    tags: ["corporate-gifts", "personalized", "new-arrivals"],
    isPersonalizable: true,
    isNew: true,
    isSale: false,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 91,
    colors: [
      { name: "Midnight", hex: "#0d1117" },
      { name: "Glacier", hex: "#d4e5f0" },
      { name: "Forest", hex: "#2d4a35" },
    ],
    stock: 35,
  },
  {
    id: "p4",
    slug: "signature-graphic-tee",
    name: "Signature Graphic Tee",
    tagline: "Wear what you believe in",
    description:
      "100% combed cotton tee with a custom print on chest or back. Upload your design or choose from our editorial library.",
    price: 32.99,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&q=80",
    ],
    category: "t-shirt",
    tags: ["couple-gifts", "birthday-gifts", "personalized"],
    isPersonalizable: true,
    isNew: true,
    isSale: false,
    isFeatured: true,
    rating: 4.6,
    reviewCount: 154,
    colors: [
      { name: "White", hex: "#f9f9f9" },
      { name: "Black", hex: "#171819" },
      { name: "Oat", hex: "#e8ddd0" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    stock: 120,
  },
  {
    id: "p5",
    slug: "heritage-travel-mug",
    name: "Heritage Travel Mug",
    tagline: "The ritual of the journey",
    description:
      "A leakproof, lid-sealed travel mug with a premium textured grip. Engrave coordinates, a name, or a symbol.",
    price: 39.99,
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    ],
    category: "mug",
    tags: ["corporate-gifts", "christmas-gifts"],
    isPersonalizable: true,
    isNew: false,
    isSale: false,
    isFeatured: false,
    rating: 4.5,
    reviewCount: 76,
    colors: [
      { name: "Copper", hex: "#b87333" },
      { name: "Steel", hex: "#a0a0a0" },
      { name: "Bronze", hex: "#8c7853" },
    ],
    stock: 27,
  },
  {
    id: "p6",
    slug: "slimline-sport-bottle",
    name: "Slimline Sport Bottle",
    tagline: "Built for the relentless",
    description:
      "Lightweight yet durable, this sport bottle fits any bag side pocket. Custom text engraving available.",
    price: 26.99,
    originalPrice: 34.99,
    images: [
      "https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=800&q=80",
    ],
    category: "water-bottle",
    tags: ["birthday-gifts", "new-arrivals"],
    isPersonalizable: true,
    isNew: true,
    isSale: true,
    isFeatured: false,
    rating: 4.4,
    reviewCount: 48,
    colors: [
      { name: "Cobalt", hex: "#0047ab" },
      { name: "Coral", hex: "#ff7f7f" },
      { name: "Slate", hex: "#708090" },
    ],
    stock: 55,
  },
  {
    id: "p7",
    slug: "couples-mug-set",
    name: "Couple's Mug Set",
    tagline: "Two mugs, one story",
    description:
      "A matched pair of ceramic mugs, each personalized. Perfect for anniversaries, weddings, and new beginnings.",
    price: 54.99,
    images: [
      "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?w=800&q=80",
    ],
    category: "mug",
    tags: ["couple-gifts", "birthday-gifts"],
    isPersonalizable: true,
    isNew: false,
    isSale: false,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 312,
    colors: [
      { name: "Ivory & Slate", hex: "#f5f0e8" },
      { name: "Black & White", hex: "#171819" },
    ],
    stock: 40,
  },
  {
    id: "p8",
    slug: "executive-branded-tumbler",
    name: "Executive Branded Tumbler",
    tagline: "Your brand, elevated",
    description:
      "Bulk-order ready. Premium matte finish with laser engraving for logos or custom messaging. MOQ 10 units.",
    price: 49.99,
    images: [
      "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800&q=80",
    ],
    category: "tumbler",
    tags: ["corporate-gifts"],
    isPersonalizable: true,
    isNew: false,
    isSale: false,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 67,
    colors: [
      { name: "Obsidian", hex: "#171819" },
      { name: "Silver", hex: "#c0c0c0" },
      { name: "Gold", hex: "#b8860b" },
    ],
    stock: 200,
  },
];

export const getFeaturedProducts = () => PRODUCTS.filter((p) => p.isFeatured);
export const getNewArrivals = () => PRODUCTS.filter((p) => p.isNew);
export const getSaleProducts = () => PRODUCTS.filter((p) => p.isSale);
export const getProductBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);
export const getProductsByTag = (tag: string) =>
  PRODUCTS.filter((p) => p.tags.includes(tag));
export const getProductsByCategory = (category: string) =>
  PRODUCTS.filter((p) => p.category === category);

// ─── Collections ─────────────────────────────────────────────

export const COLLECTIONS: Collection[] = [
  {
    id: "c1",
    slug: "birthday-gifts",
    name: "Birthday Gifts",
    description: "Curated picks that make birthdays unforgettable.",
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80",
    productCount: 14,
    tag: "birthday-gifts",
  },
  {
    id: "c2",
    slug: "christmas-gifts",
    name: "Christmas Gifts",
    description: "Wrap warmth into every gift this festive season.",
    image:
      "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=800&q=80",
    productCount: 10,
    tag: "christmas-gifts",
  },
  {
    id: "c3",
    slug: "couple-gifts",
    name: "Couple Gifts",
    description: "Two of a kind, personalized with your shared story.",
    image:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
    productCount: 8,
    tag: "couple-gifts",
  },
  {
    id: "c4",
    slug: "corporate-gifts",
    name: "Corporate Gifts",
    description: "Premium branded gifting that reflects your company values.",
    image:
      "https://images.unsplash.com/photo-1530099486328-e021101a494a?w=800&q=80",
    productCount: 12,
    tag: "corporate-gifts",
  },
];

export const getCollectionBySlug = (slug: string) =>
  COLLECTIONS.find((c) => c.slug === slug);

// ─── Testimonials ─────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Amara Osei",
    location: "London, UK",
    rating: 5,
    text: "I ordered the Monogram Tumbler for my partner's birthday and she cried happy tears. The quality is extraordinary — it feels like it cost three times what I paid.",
    productName: "Monogram Matte Tumbler",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80",
  },
  {
    id: "t2",
    name: "Marco Ferretti",
    location: "Milan, IT",
    rating: 5,
    text: "Ordered 50 executive tumblers for our client gifts. The engraving is precise, delivery was on time, and every single person who received one has asked where we got them.",
    productName: "Executive Branded Tumbler",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&q=80",
  },
  {
    id: "t3",
    name: "Priya Sharma",
    location: "Mumbai, IN",
    rating: 5,
    text: "The couple's mug set was everything I imagined and more. The packaging alone felt like a luxury unboxing experience. This is my go-to gift shop now.",
    productName: "Couple's Mug Set",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: "t4",
    name: "James Whitfield",
    location: "New York, US",
    rating: 5,
    text: "COD was a lifesaver — I was skeptical at first but the product completely justified the trust. Alpine bottle is now my daily carry. The engraving still looks perfect after 6 months.",
    productName: "Alpine Water Bottle",
    avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&q=80",
  },
];

// ─── Marquee Messages ─────────────────────────────────────────

export const MARQUEE_ITEMS = [
  "Personalized Gifts",
  "Fast Delivery",
  "COD Available",
  "Premium Quality",
  "Laser Engraving",
  "Custom Packaging",
  "Bulk Orders Welcome",
  "100% Satisfaction Guarantee",
];

// ─── Virtual / Nav Collections (not in COLLECTIONS array) ─────

export type VirtualCollection = {
  name: string;
  description: string;
  tag: string | null;
  category?: string;
};

export const VIRTUAL_COLLECTIONS: Record<string, VirtualCollection> = {
  "new-arrivals": {
    name: "New Arrivals",
    description: "The latest additions to our curated collection.",
    tag: "new-arrivals",
  },
  all: {
    name: "All Products",
    description: "Browse our complete range of personalized gifts.",
    tag: null,
  },
  tumblers: {
    name: "Tumblers",
    description: "Premium personalized tumblers for every occasion.",
    tag: null,
    category: "tumbler",
  },
  mugs: {
    name: "Mugs",
    description: "Handcrafted mugs with custom engraving.",
    tag: null,
    category: "mug",
  },
  "water-bottles": {
    name: "Water Bottles",
    description: "Stay hydrated in style with personalized bottles.",
    tag: null,
    category: "water-bottle",
  },
  "t-shirts": {
    name: "T-Shirts",
    description: "Custom print tees crafted from premium cotton.",
    tag: null,
    category: "t-shirt",
  },
};

export const getCollectionMeta = (slug: string) =>
  COLLECTIONS.find((c) => c.slug === slug) ??
  (VIRTUAL_COLLECTIONS[slug]
    ? { ...VIRTUAL_COLLECTIONS[slug], slug, id: slug, image: "", productCount: 0 }
    : null);
