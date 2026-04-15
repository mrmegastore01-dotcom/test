import Image from "next/image";
import { TESTIMONIALS } from "@/lib/mockData";
import SectionHeader from "@/components/ui/SectionHeader";
import StarRating from "@/components/ui/StarRating";

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-surface px-6 md:px-10">
      <div className="max-w-screen-2xl mx-auto">
        <SectionHeader
          label="What Customers Say"
          title="Stories of"
          titleItalic="Delight"
          subtitle="Real customers. Real moments. Real personalization."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className={`bg-surface-container-lowest rounded-xl p-7 editorial-shadow flex flex-col ${
                i === 1 ? "lg:mt-6" : i === 3 ? "lg:mt-10" : ""
              }`}
            >
              {/* Stars */}
              <StarRating rating={t.rating} size="sm" />

              {/* Quote */}
              <blockquote className="mt-4 text-sm text-on-surface/70 font-body leading-relaxed flex-1">
                "{t.text}"
              </blockquote>

              {/* Product tag */}
              <p className="text-[9px] font-label uppercase tracking-widest text-secondary mt-4 mb-4">
                {t.productName}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/20">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-surface-container shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="text-sm font-serif text-primary">{t.name}</p>
                  <p className="text-[10px] text-on-surface/40 font-body">
                    {t.location}
                  </p>
                </div>
                {/* Verified badge */}
                <div className="ml-auto">
                  <span className="material-symbols-outlined text-secondary text-lg">
                    verified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-outline-variant/20">
          {[
            { value: "2,400+", label: "Happy Customers" },
            { value: "4.9★", label: "Average Rating" },
            { value: "98%", label: "Satisfaction Rate" },
            { value: "COD", label: "Available Nationwide" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-serif text-primary tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs font-label uppercase tracking-widest text-secondary mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
