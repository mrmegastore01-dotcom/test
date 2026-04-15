import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";

const INSTAGRAM_POSTS = [
  "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=400&q=80",
  "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80",
  "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80",
  "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=400&q=80",
  "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?w=400&q=80",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
];

export default function InstagramSection() {
  return (
    <section className="py-20 bg-surface-container-low px-6 md:px-10">
      <div className="max-w-screen-2xl mx-auto">
        <SectionHeader
          label="@thebespoke"
          title="Tag Us on"
          titleItalic="Instagram"
          subtitle="Share your personalized moments and get featured in our community."
          align="center"
        />

        {/* Photo grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-10">
          {INSTAGRAM_POSTS.map((src, i) => (
            <a
              key={i}
              href="#"
              className="group relative aspect-square overflow-hidden rounded-xl bg-surface-container"
              aria-label="Instagram post"
            >
              <Image
                src={src}
                alt={`Instagram post ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 33vw, 16vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl text-on-primary">
                  favorite
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Follow CTA */}
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-3 btn-secondary"
          >
            <span className="material-symbols-outlined text-base">photo_camera</span>
            Follow @thebespoke
          </a>
        </div>
      </div>
    </section>
  );
}
