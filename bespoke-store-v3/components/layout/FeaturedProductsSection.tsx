import Link from "next/link";
import { getFeaturedProducts } from "@/lib/mockData";
import ProductGrid from "@/components/product/ProductGrid";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FeaturedProductsSection() {
  const products = getFeaturedProducts();

  return (
    <section className="py-24 bg-surface-container-low px-6 md:px-10">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            label="Featured"
            title="Our Signature"
            titleItalic="Collection"
            align="left"
          />
          <Link
            href="/collection/birthday-gifts"
            className="shrink-0 text-xs font-label uppercase tracking-widest text-secondary hover:text-primary transition-colors flex items-center gap-2 self-start md:self-auto mb-6 md:mb-0"
          >
            View All
            <span className="material-symbols-outlined text-base">
              arrow_forward
            </span>
          </Link>
        </div>

        <ProductGrid products={products} columns={4} />
      </div>
    </section>
  );
}
