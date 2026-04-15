import Link from "next/link";

const FOOTER_LINKS = {
  Shop: [
    { label: "All Products", href: "/collection/all" },
    { label: "Tumblers", href: "/collection/tumblers" },
    { label: "Mugs", href: "/collection/mugs" },
    { label: "Water Bottles", href: "/collection/water-bottles" },
    { label: "T-Shirts", href: "/collection/t-shirts" },
    { label: "New Arrivals", href: "/collection/new-arrivals" },
  ],
  Collections: [
    { label: "Birthday Gifts", href: "/collection/birthday-gifts" },
    { label: "Christmas Gifts", href: "/collection/christmas-gifts" },
    { label: "Couple Gifts", href: "/collection/couple-gifts" },
    { label: "Corporate Gifts", href: "/collection/corporate-gifts" },
  ],
  Help: [
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Track Order", href: "/account" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};

const SOCIAL_LINKS = [
  { label: "Instagram", icon: "photo_camera", href: "#" },
  { label: "Facebook", icon: "thumb_up", href: "#" },
  { label: "Pinterest", icon: "interests", href: "#" },
  { label: "TikTok", icon: "music_note", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-container-high mt-24">
      {/* Main footer grid */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-2xl font-serif italic tracking-tighter text-primary hover:text-secondary transition-colors"
            >
              The Bespoke
            </Link>
            <p className="mt-4 text-sm text-on-surface/60 font-body leading-relaxed max-w-xs">
              Handcrafted personalized gifts for moments that deserve to be remembered. Premium quality, delivered with care.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-surface-container-lowest rounded-xl flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all duration-300 editorial-shadow"
                >
                  <span className="material-symbols-outlined text-sm text-primary group-hover:text-on-secondary">
                    {s.icon}
                  </span>
                </a>
              ))}
            </div>
            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              {["COD Available", "Free Returns", "Secure Checkout"].map((b) => (
                <span
                  key={b}
                  className="text-[10px] font-label uppercase tracking-widest bg-surface-container text-on-surface/60 px-3 py-1.5 rounded-full"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-label uppercase tracking-[0.2em] text-secondary mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-on-surface/60 hover:text-secondary transition-colors duration-200 font-body"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-on-surface/40 font-label tracking-wide">
            © {new Date().getFullYear()} The Bespoke Editorial. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/terms"
              className="text-xs text-on-surface/40 hover:text-secondary transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/privacy-policy"
              className="text-xs text-on-surface/40 hover:text-secondary transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/shipping-policy"
              className="text-xs text-on-surface/40 hover:text-secondary transition-colors"
            >
              Shipping
            </Link>
          </div>
          {/* Payment icons placeholder */}
          <div className="flex items-center gap-2 opacity-50">
            {["Visa", "MC", "COD", "JazzCash"].map((p) => (
              <span
                key={p}
                className="text-[9px] font-label uppercase tracking-widest bg-surface-container px-2 py-1 rounded"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
