import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { PRODUCTS, getProductBySlug, getFeaturedProducts } from "@/lib/mockData";
import ProductPageClient from "@/components/product/ProductPageClient";
import ProductGrid from "@/components/product/ProductGrid";
import SectionHeader from "@/components/ui/SectionHeader";

export const revalidate = 60;

interface Props { params: { slug: string } }

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebespoke.com";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found" };
  const productUrl = `${BASE_URL}/product/${product.slug}`;
  return {
    title: product.name,
    description: `${product.tagline} — ${product.description.slice(0, 140)}`,
    keywords: [product.name, "personalized gift", product.category, ...product.tags.map((t) => t.replace(/-/g, " ")), "The Bespoke Editorial", "COD available"],
    openGraph: {
      title: `${product.name} | The Bespoke Editorial`,
      description: product.tagline,
      type: "website",
      url: productUrl,
      siteName: "The Bespoke Editorial",
      images: product.images[0] ? [{ url: product.images[0], width: 800, height: 1000, alt: product.name }] : [],
    },
    twitter: { card: "summary_large_image", title: product.name, description: product.tagline, images: product.images[0] ? [product.images[0]] : [] },
    alternates: { canonical: productUrl },
  };
}

function ProductStructuredData({ product }: { product: NonNullable<ReturnType<typeof getProductBySlug>> }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { "@type": "Brand", name: "The Bespoke Editorial" },
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "USD",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${BASE_URL}/product/${product.slug}`,
      seller: { "@type": "Organization", name: "The Bespoke Editorial" },
    },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount, bestRating: 5, worstRating: 1 },
    category: product.category,
    sku: `BSP-${product.id.toUpperCase()}-001`,
  };
  return (
    <Script id={`product-schema-${product.slug}`} type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  );
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  const related = getFeaturedProducts()
    .filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)
    .concat(getFeaturedProducts().filter((p) => p.id !== product.id && p.category !== product.category).slice(0, 4))
    .slice(0, 4);
  return (
    <>
      <ProductStructuredData product={product} />
      <ProductPageClient product={product} relatedProducts={related} />
      {related.length > 0 && (
        <section className="py-20 bg-surface-container-low px-6 md:px-10">
          <div className="max-w-screen-2xl mx-auto">
            <SectionHeader label="You May Also Like" title="Complete" titleItalic="the Set" align="center" />
            <div className="mt-10"><ProductGrid products={related} columns={4} /></div>
          </div>
        </section>
      )}
    </>
  );
}
