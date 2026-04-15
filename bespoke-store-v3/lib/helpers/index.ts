// ============================================================
// Business Logic Helpers
// These will eventually call Supabase — currently mock-only
// ============================================================

import { Product, PRODUCTS, COLLECTIONS, Collection } from "@/lib/mockData";

/**
 * Returns products for a given collection slug.
 * Handles both tag-based real collections and virtual slugs.
 */
export function getProductsForSlug(slug: string): Product[] {
  const real = COLLECTIONS.find((c) => c.slug === slug);
  if (real) return PRODUCTS.filter((p) => p.tags.includes(real.tag));

  // Virtual slugs
  switch (slug) {
    case "new-arrivals":
      return PRODUCTS.filter((p) => p.isNew);
    case "all":
      return PRODUCTS;
    case "tumblers":
      return PRODUCTS.filter((p) => p.category === "tumbler");
    case "mugs":
      return PRODUCTS.filter((p) => p.category === "mug");
    case "water-bottles":
      return PRODUCTS.filter((p) => p.category === "water-bottle");
    case "t-shirts":
      return PRODUCTS.filter((p) => p.category === "t-shirt");
    default:
      return PRODUCTS;
  }
}

/**
 * Returns a percentage-based discount label string.
 */
export function discountLabel(original: number, sale: number): string {
  const pct = Math.round(((original - sale) / original) * 100);
  return `${pct}% OFF`;
}

/**
 * Validates a personalization string — max 40 chars, no special symbols.
 */
export function validatePersonalization(text: string): {
  valid: boolean;
  error?: string;
} {
  if (text.length === 0) return { valid: true };
  if (text.length > 40)
    return { valid: false, error: "Maximum 40 characters allowed." };
  if (/[<>{}[\]]/.test(text))
    return { valid: false, error: "Special characters are not allowed." };
  return { valid: true };
}

/**
 * Generates a human-readable order reference.
 */
export function generateOrderRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 8 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}

/**
 * Calculates shipping cost based on subtotal.
 */
export function calculateShipping(
  subtotal: number,
  method: "standard" | "express" | "overnight"
): number {
  if (subtotal >= 100 && method === "standard") return 0;
  const rates = { standard: 9.99, express: 14.99, overnight: 24.99 };
  return rates[method];
}
