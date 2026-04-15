import Link from "next/link";
import Image from "next/image";
import { getNewArrivals } from "@/lib/mockData";
import { formatPrice } from "@/lib/utils";
import SectionHeader from "@/components/ui/SectionHeader";

export default function NewArrivalsSection() {
  const products = getNewArrivals();

  return (
    <section className="py-24 bg-surface px-6 md:px-10">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            label="Just In"
            title="New"
            titleItalic="Arrivals"
            align="left"
          />
          <Link
            href="/collection/new-arrivals"
            className="shrink-0 text-xs font-label uppercase tracking-widest text-secondary hover:text-primary transition-colors flex items-center gap-2 self-start mb-6 md:mb-0"
          >
            View All New
            <span className="material-symbols-outlined text-base">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 3).map((product, i) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className={`group relative overflow-hidden rounded-xl bg-surface-container-low ${
                i === 0 ? "md:row-span-2 md:col-span-1" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden ${
                  i === 0 ? "h-[540px]" : "h-[260px]"
                }`}
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

                {/* "New" badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-[9px] font-label uppercase tracking-[0.2em] bg-secondary text-on-secondary px-3 py-1.5 rounded-full">
                    New Arrival
                  </span>
                </div>
              </div>

              {/* Overlay text */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-[9px] font-label uppercase tracking-widest text-on-primary/60 mb-1">
                  {product.category.replace("-", " ")}
                </p>
                <h3 className="font-serif text-lg text-on-primary leading-tight mb-1">
                  {product.name}
                </h3>
                <p className="font-body font-semibold text-on-primary/90">
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
