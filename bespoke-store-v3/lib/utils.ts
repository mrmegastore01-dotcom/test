import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}

export function getDiscountPercent(
  original: number,
  sale: number
): number {
  return Math.round(((original - sale) / original) * 100);
}

export function renderStars(rating: number): string[] {
  return Array.from({ length: 5 }, (_, i) =>
    i < Math.floor(rating) ? "star" : i < rating ? "star_half" : "star_border"
  );
}
