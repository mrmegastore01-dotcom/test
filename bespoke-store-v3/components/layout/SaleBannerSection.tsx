import Link from "next/link";
import { getSaleProducts } from "@/lib/mockData";
import ProductCard from "@/components/product/ProductCard";

export default function SaleBannerSection() {
  const saleProducts = getSaleProducts();

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-container rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10">
        {/* Headline */}
        <div className="text-center mb-14">
          <p className="text-[10px] font-label uppercase tracking-[0.3em] text-secondary mb-4">
            Limited Time
          </p>
          <h2 className="text-4xl md:text-6xl font-serif text-on-primary leading-tight tracking-tight">
            The Grand{" "}
            <span className="italic text-secondary-fixed">Sale Event</span>
          </h2>
          <p className="mt-4 text-on-primary/50 font-body text-sm max-w-md mx-auto">
            Up to 30% off on selected personalized items. Offer valid while
            stocks last.
          </p>

          {/* Countdown */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {[
              { label: "Hours", value: "18" },
              { label: "Minutes", value: "42" },
              { label: "Seconds", value: "07" },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="text-center">
                  <div className="bg-primary-container text-on-primary text-2xl font-serif font-bold px-5 py-3 rounded-xl min-w-[72px]">
                    {t.value}
                  </div>
                  <p className="text-[9px] font-label uppercase tracking-widest text-on-primary/40 mt-2">
                    {t.label}
                  </p>
                </div>
                {i < 2 && (
                  <span className="text-2xl font-serif text-on-primary/30 mb-4">:</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sale products grid */}
        {saleProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {saleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/collection/birthday-gifts"
            className="inline-block border border-on-primary/20 text-on-primary px-10 py-4 rounded-xl text-xs font-label uppercase tracking-widest transition-all duration-300 hover:bg-white/10 active:scale-95"
          >
            View All Sale Items
          </Link>
        </div>
      </div>
    </section>
  );
}
