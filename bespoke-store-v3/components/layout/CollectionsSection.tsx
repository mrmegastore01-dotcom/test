import Link from "next/link";
import Image from "next/image";
import { COLLECTIONS } from "@/lib/mockData";
import SectionHeader from "@/components/ui/SectionHeader";

export default function CollectionsSection() {
  return (
    <section className="py-24 bg-surface-container-low px-6 md:px-10">
      <div className="max-w-screen-2xl mx-auto">
        <SectionHeader
          label="Browse by Occasion"
          title="Curated"
          titleItalic="Collections"
          subtitle="Every moment deserves a gift as thoughtful as the person receiving it."
          align="center"
        />

        {/* Editorial asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {COLLECTIONS.map((collection, i) => (
            <Link
              key={collection.id}
              href={`/collection/${collection.slug}`}
              className={`group relative overflow-hidden rounded-xl bg-surface-container ${
                i === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden ${
                  i === 0 ? "h-[440px]" : "h-[200px]"
                }`}
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent group-hover:from-primary/80 transition-all duration-500" />
              </div>

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-[9px] font-label uppercase tracking-[0.3em] text-on-primary/50 mb-1">
                  {collection.productCount} products
                </p>
                <h3
                  className={`font-serif text-on-primary ${
                    i === 0 ? "text-2xl md:text-3xl" : "text-lg"
                  } leading-tight mb-2`}
                >
                  {collection.name}
                </h3>
                <p
                  className={`text-on-primary/60 font-body text-sm leading-relaxed ${
                    i === 0 ? "block max-w-sm" : "hidden"
                  }`}
                >
                  {collection.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center gap-2 mt-3 text-secondary-fixed">
                  <span className="text-xs font-label uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore
                  </span>
                  <span className="material-symbols-outlined text-base transform group-hover:translate-x-1 transition-transform duration-300">
                    arrow_forward
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
