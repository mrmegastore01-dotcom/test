// app/sitemap.ts — Next.js 14 Metadata API
import type { MetadataRoute } from "next";
import { PRODUCTS, COLLECTIONS, VIRTUAL_COLLECTIONS } from "@/lib/mockData";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebespoke.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/cart`, lastModified: now, changeFrequency: "always", priority: 0.5 },
    { url: `${BASE_URL}/checkout`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE_URL}/account`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/refund-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/shipping-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Product pages
  const productPages: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${BASE_URL}/product/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Collection pages (curated)
  const collectionPages: MetadataRoute.Sitemap = COLLECTIONS.map((col) => ({
    url: `${BASE_URL}/collection/${col.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  // Virtual collections (all, new-arrivals, category pages)
  const virtualPages: MetadataRoute.Sitemap = Object.keys(VIRTUAL_COLLECTIONS).map((slug) => ({
    url: `${BASE_URL}/collection/${slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...productPages,
    ...collectionPages,
    ...virtualPages,
  ];
}
