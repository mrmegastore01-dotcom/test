import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[88vh] min-h-[620px] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1800&q=85"
          alt="Premium personalized tumblers and mugs on a marble surface"
          fill
          className="object-cover object-center brightness-[0.88]"
          priority
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-surface/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-10">
        <div className="max-w-xl">
          {/* Label */}
          <p
            className="section-label opacity-0 animate-fade-in-up anim-delay-100"
            style={{ animationFillMode: "forwards" }}
          >
            Premium Personalized Gifts
          </p>

          {/* Headline */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.05] tracking-tight mb-6 opacity-0 animate-fade-in-up anim-delay-200"
            style={{ animationFillMode: "forwards" }}
          >
            Customize Your{" "}
            <span className="italic text-secondary">Perfect Gifts</span>{" "}
            in Seconds
          </h1>

          {/* Sub-copy */}
          <p
            className="text-base md:text-lg text-on-surface/70 font-body mb-10 max-w-md leading-relaxed opacity-0 animate-fade-in-up anim-delay-300"
            style={{ animationFillMode: "forwards" }}
          >
            Personalized Tumblers, Mugs, Bottles &amp; More. Crafted for those
            who appreciate the finer details. COD available nationwide.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up anim-delay-400"
            style={{ animationFillMode: "forwards" }}
          >
            <Link href="/collection/birthday-gifts" className="btn-primary">
              Start Customizing
            </Link>
            <Link href="/collection/birthday-gifts" className="btn-secondary">
              Shop Collections
            </Link>
          </div>

          {/* Social proof */}
          <div
            className="flex items-center gap-4 mt-8 opacity-0 animate-fade-in-up anim-delay-500"
            style={{ animationFillMode: "forwards" }}
          >
            <div className="flex -space-x-2">
              {[
                "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=60&q=80",
                "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=60&q=80",
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80",
              ].map((src, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-surface-container-lowest overflow-hidden relative"
                >
                  <Image
                    src={src}
                    alt="customer"
                    fill
                    className="object-cover"
                    sizes="32px"
                  />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-secondary"
                    style={{ fontSize: "14px" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-xs text-on-surface/60 font-body mt-0.5">
                Loved by{" "}
                <span className="text-primary font-medium">2,400+</span>{" "}
                customers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating product highlights */}
      <div className="hidden xl:flex absolute right-16 top-1/2 -translate-y-1/2 z-10 flex-col gap-4">
        {[
          { icon: "verified", label: "Premium Quality", sub: "Handpicked materials" },
          { icon: "local_shipping", label: "Fast Delivery", sub: "2–5 business days" },
          { icon: "payments", label: "COD Available", sub: "Pay on delivery" },
        ].map((item) => (
          <div
            key={item.icon}
            className="glass-panel px-5 py-4 rounded-xl editorial-shadow flex items-center gap-4 min-w-[220px]"
          >
            <span className="material-symbols-outlined text-2xl text-secondary">
              {item.icon}
            </span>
            <div>
              <p className="text-xs font-label uppercase tracking-wide text-primary font-medium">
                {item.label}
              </p>
              <p className="text-[10px] text-on-surface/50 mt-0.5">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
