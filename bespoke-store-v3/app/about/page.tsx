import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Our Story" };

export default function AboutPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-20">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28">
        <div>
          <p className="section-label">Our Story</p>
          <h1 className="text-5xl md:text-6xl font-serif text-primary tracking-tight leading-tight mb-6">
            Crafted with <span className="italic text-secondary">Purpose</span>
          </h1>
          <p className="text-on-surface/65 font-body leading-relaxed mb-6">
            The Bespoke Editorial was born from a simple belief: every gift should feel like it was made for that one person, in that one moment. We started in a small studio with a laser engraver and a commitment to craft.
          </p>
          <p className="text-on-surface/65 font-body leading-relaxed mb-10">
            Today, we ship hundreds of personalized tumblers, mugs, and bottles every week — each one carrying a name, a date, or a phrase that turns an everyday object into a lasting memory.
          </p>
          <Link href="/collection/birthday-gifts" className="btn-primary inline-block">
            Shop the Collection
          </Link>
        </div>
        <div className="relative h-96 md:h-[540px] rounded-xl overflow-hidden bg-surface-container-low">
          <Image
            src="https://images.unsplash.com/photo-1530099486328-e021101a494a?w=900&q=85"
            alt="Our studio"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>

      {/* Values */}
      <div className="py-20 border-t border-outline-variant/20">
        <p className="section-label text-center">What We Stand For</p>
        <h2 className="text-4xl font-serif text-primary text-center mb-14">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: "verified", title: "Uncompromising Quality", desc: "Every product is inspected before it leaves our studio. We use only premium materials that last." },
            { icon: "favorite", title: "Made with Intention", desc: "We believe personalization is about emotion first. Every engraving carries a story." },
            { icon: "handshake", title: "Customer First, Always", desc: "From COD to easy returns, we design our policies around your comfort and confidence." },
          ].map((v) => (
            <div key={v.title} className="text-center p-8 bg-surface-container-lowest rounded-xl editorial-shadow">
              <span className="material-symbols-outlined text-4xl text-secondary mb-4 block">{v.icon}</span>
              <h3 className="font-serif text-xl text-primary mb-3">{v.title}</h3>
              <p className="text-sm text-on-surface/60 font-body leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
