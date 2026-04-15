"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/mockData";
import {
  Template,
  PersonalizationState,
  DEFAULT_PERSONALIZATION,
  getTemplatesForCategory,
} from "@/lib/personalization";
import { formatPrice, getDiscountPercent, renderStars } from "@/lib/utils";
import { useCart } from "@/lib/cartContext";
import StarRating from "@/components/ui/StarRating";
import LivePreview from "@/components/product/LivePreview";
import PersonalizationPanel from "@/components/product/PersonalizationPanel";

const MOCK_REVIEWS = [
  { id: "r1", name: "Amara O.", rating: 5, date: "March 2025", text: "Absolutely stunning quality. The engraving is crisp and the finish feels premium.", verified: true },
  { id: "r2", name: "James W.", rating: 5, date: "February 2025", text: "COD was seamless and the product arrived in perfect condition. Third order, consistent quality.", verified: true },
  { id: "r3", name: "Priya S.", rating: 4, date: "January 2025", text: "Great product, very solid build. The personalized text came out exactly as previewed.", verified: true },
];

const TABS = ["Description", "Care & Materials", "Personalization Guide", "Reviews"] as const;
type Tab = (typeof TABS)[number];

function ProductTabs({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState<Tab>("Description");
  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-16 border-t border-outline-variant/20">
      <div className="flex gap-0 border-b border-outline-variant/20 overflow-x-auto">
        {TABS.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-6 py-4 text-xs font-label uppercase tracking-widest whitespace-nowrap transition-all duration-200 ${activeTab === tab ? "border-b-2 border-secondary text-secondary" : "text-on-surface/50 hover:text-primary"}`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="py-10">
        {activeTab === "Description" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl text-primary mb-5">Product Details</h3>
              <p className="text-sm text-on-surface/65 font-body leading-relaxed mb-6">{product.description}</p>
              <ul className="space-y-3">
                {["Double-wall insulation for superior temperature retention","Precision laser engraving — never fades or peels","Food-grade stainless steel or premium ceramic","BPA-free and dishwasher safe (non-engraved surfaces)","Available in multiple premium colorways"].map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-on-surface/65 font-body">
                    <span className="material-symbols-outlined text-secondary text-base shrink-0 mt-0.5">check_circle</span>{feat}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-primary mb-5">Specifications</h3>
              <div className="space-y-0">
                {[
                  { label: "Category", value: product.category.replace("-", " ") },
                  { label: "Personalization", value: product.isPersonalizable ? "Available" : "Not available" },
                  { label: "Color Options", value: `${product.colors.length} colorways` },
                  { label: "Stock", value: product.stock > 10 ? "In Stock" : `Only ${product.stock} left` },
                  { label: "SKU", value: `BSP-${product.id.toUpperCase()}-001` },
                  { label: "Rating", value: `${product.rating} / 5 (${product.reviewCount} reviews)` },
                ].map((spec) => (
                  <div key={spec.label} className="flex justify-between items-center py-3 border-b border-outline-variant/15">
                    <span className="text-xs font-label uppercase tracking-widest text-on-surface/50">{spec.label}</span>
                    <span className="text-sm font-body text-primary font-medium capitalize">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeTab === "Care & Materials" && (
          <div className="max-w-2xl space-y-8">
            <div>
              <h3 className="font-serif text-xl text-primary mb-4">Materials</h3>
              <p className="text-sm text-on-surface/65 font-body leading-relaxed">Our products are crafted from food-grade 18/8 stainless steel or high-fire glazed ceramic. All materials meet international food-safety standards.</p>
            </div>
            <div>
              <h3 className="font-serif text-xl text-primary mb-4">Care Instructions</h3>
              <ul className="space-y-3">
                {["Hand wash recommended for engraved surfaces","Top-rack dishwasher safe for non-personalized areas","Do not microwave stainless steel products","Avoid abrasive scouring pads on printed areas","Store with lid off to prevent moisture buildup"].map((care) => (
                  <li key={care} className="flex items-start gap-3 text-sm text-on-surface/65 font-body">
                    <span className="material-symbols-outlined text-secondary text-base shrink-0 mt-0.5">info</span>{care}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {activeTab === "Personalization Guide" && (
          <div className="max-w-2xl space-y-8">
            <div>
              <h3 className="font-serif text-xl text-primary mb-4">What Can Be Personalized</h3>
              <div className="grid grid-cols-2 gap-3">
                {["Name or Initials","Special Date","Short Message (up to 40 chars)","Monogram (1–3 letters)","Coordinates","Custom Phrase"].map((opt) => (
                  <div key={opt} className="flex items-center gap-2 text-sm text-on-surface/65 font-body bg-surface-container-low rounded-lg px-4 py-3">
                    <span className="material-symbols-outlined text-secondary text-sm">edit_note</span>{opt}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-secondary/5 border border-secondary/20 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-xl shrink-0">tips_and_updates</span>
                <div>
                  <p className="text-sm font-label uppercase tracking-wide text-secondary mb-1">Pro Tip</p>
                  <p className="text-sm text-on-surface/65 font-body leading-relaxed">For couple gifts, try combining two names with an ampersand — e.g. "Alex & Morgan" — for a timeless look that works on any product.</p>
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === "Reviews" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-10 items-start pb-10 border-b border-outline-variant/20">
              <div className="text-center md:text-left shrink-0">
                <p className="text-6xl font-serif text-primary leading-none">{product.rating}</p>
                <StarRating rating={product.rating} size="md" />
                <p className="text-xs text-on-surface/50 font-body mt-2">Based on {product.reviewCount} reviews</p>
              </div>
              <div className="flex-1 space-y-2 w-full">
                {[5,4,3,2,1].map((stars) => {
                  const pct = stars === 5 ? 72 : stars === 4 ? 18 : stars === 3 ? 7 : stars === 2 ? 2 : 1;
                  return (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="text-xs text-on-surface/50 font-body w-4 text-right">{stars}</span>
                      <span className="material-symbols-outlined text-secondary text-sm">star</span>
                      <div className="flex-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                        <div className="h-full bg-secondary rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-on-surface/40 font-body w-8">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="space-y-8">
              {MOCK_REVIEWS.map((review) => (
                <div key={review.id} className="flex flex-col gap-3 pb-8 border-b border-outline-variant/15 last:border-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-secondary font-serif font-bold text-sm">{review.name[0]}</span>
                      </div>
                      <div>
                        <p className="text-sm font-body font-medium text-primary">{review.name}</p>
                        <p className="text-[10px] text-on-surface/40">{review.date}</p>
                      </div>
                    </div>
                    {review.verified && (
                      <span className="flex items-center gap-1 text-[9px] font-label uppercase tracking-widest text-secondary">
                        <span className="material-symbols-outlined text-sm">verified</span>Verified Purchase
                      </span>
                    )}
                  </div>
                  <StarRating rating={review.rating} size="sm" />
                  <p className="text-sm text-on-surface/65 font-body leading-relaxed">{review.text}</p>
                </div>
              ))}
            </div>
            <button className="btn-secondary">Write a Review</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductPageClient({ product, relatedProducts }: { product: Product; relatedProducts: Product[] }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [personalization, setPersonalization] = useState<PersonalizationState>(DEFAULT_PERSONALIZATION);
  const [previewActive, setPreviewActive] = useState(false);

  const { addItem, toggleCart } = useCart();
  const stars = renderStars(product.rating);
  const availableTemplates = getTemplatesForCategory(product.category);

  const updatePersonalization = useCallback((updates: Partial<PersonalizationState>) => {
    setPersonalization((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleModeToggle = (mode: "none" | "custom") => {
    if (mode === "custom" && !personalization.selectedTemplate) {
      const first = availableTemplates[0];
      setPersonalization((prev) => ({
        ...prev,
        mode,
        selectedTemplate: first ?? null,
        textPosition: first?.defaultTextPosition ?? { x: 50, y: 65 },
        logoPosition: first?.defaultLogoPosition ?? { x: 50, y: 30 },
      }));
    } else {
      updatePersonalization({ mode });
    }
    if (mode === "none") setPreviewActive(false);
  };

  const handleTemplateSelect = (template: Template) => {
    updatePersonalization({
      selectedTemplate: template,
      textPosition: template.defaultTextPosition,
      logoPosition: template.defaultLogoPosition,
    });
  };

  const handleAddToCart = () => {
    addItem({ product, quantity, selectedColor: selectedColor.name, selectedSize, personalization: personalization.mode === "custom" ? personalization.text : "" });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
    toggleCart();
  };

  const isPersonalized = personalization.mode === "custom";

  return (
    <>
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-on-surface/40 font-body mb-10">
          <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <Link href={`/collection/${product.tags[0]}`} className="hover:text-secondary transition-colors capitalize">{product.tags[0].replace(/-/g, " ")}</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-on-surface/70 truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-20">
          {/* LEFT: Gallery / Live Preview */}
          <div className="flex flex-col gap-4">
            {product.isPersonalizable && (
              <div className="flex items-center justify-between min-h-[28px]">
                <span className="text-xs font-label uppercase tracking-widest text-on-surface/40">
                  {previewActive ? "Live Personalization Preview" : "Product Gallery"}
                </span>
                {isPersonalized && (
                  <button
                    onClick={() => setPreviewActive(!previewActive)}
                    className={`flex items-center gap-2 text-xs font-label uppercase tracking-widest px-4 py-2 rounded-lg transition-all duration-200 ${previewActive ? "bg-secondary text-on-secondary" : "bg-secondary/10 text-secondary hover:bg-secondary/20"}`}
                  >
                    <span className="material-symbols-outlined text-sm">{previewActive ? "photo_library" : "visibility"}</span>
                    {previewActive ? "Gallery" : "Preview"}
                  </button>
                )}
              </div>
            )}

            {previewActive && isPersonalized ? (
              <LivePreview product={product} selectedImage={selectedImage} personalization={personalization} selectedColor={selectedColor} />
            ) : (
              <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden group">
                <Image src={product.images[selectedImage] ?? product.images[0]} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(max-width: 1024px) 100vw, 50vw" priority />
                <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                  {product.isNew && <span className="text-[9px] font-label uppercase tracking-[0.2em] bg-secondary text-on-secondary px-3 py-1.5 rounded-full">New Arrival</span>}
                  {product.isSale && product.originalPrice && <span className="text-[9px] font-label uppercase tracking-[0.2em] bg-error text-on-error px-3 py-1.5 rounded-full">-{getDiscountPercent(product.originalPrice, product.price)}% Off</span>}
                  {product.isPersonalizable && <span className="text-[9px] font-label uppercase tracking-[0.2em] bg-surface-container-lowest/85 backdrop-blur-sm text-secondary px-3 py-1.5 rounded-full">Personalizable</span>}
                </div>
                <button onClick={() => setWishlist(!wishlist)} className="absolute top-4 right-4 z-10 w-9 h-9 bg-surface-container-lowest/80 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-surface-container-lowest transition-colors" aria-label="Add to wishlist">
                  <span className={`material-symbols-outlined text-lg transition-colors ${wishlist ? "text-error" : "text-on-surface/50"}`} style={{ fontVariationSettings: wishlist ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                </button>
              </div>
            )}

            {product.images.length > 1 && !previewActive && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`relative w-20 h-24 rounded-xl overflow-hidden bg-surface-container-low shrink-0 transition-all duration-200 ${selectedImage === i ? "ring-2 ring-offset-1 ring-secondary" : "opacity-55 hover:opacity-100"}`}>
                    <Image src={img} alt={`view ${i + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}

            {isPersonalized && !previewActive && (
              <button onClick={() => setPreviewActive(true)} className="flex items-center justify-center gap-2 py-3 text-xs font-label uppercase tracking-widest text-secondary border border-secondary/20 rounded-xl bg-secondary/5 hover:bg-secondary/10 transition-colors">
                <span className="material-symbols-outlined text-base">auto_awesome</span>
                See your personalization live →
              </button>
            )}
          </div>

          {/* RIGHT: Product Info */}
          <div className="flex flex-col">
            <span className="section-label">{product.category.replace("-", " ")}</span>
            <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight leading-[1.05] mt-1 mb-2">{product.name}</h1>
            <p className="text-base text-secondary font-serif italic mb-4">{product.tagline}</p>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-0.5">
                {stars.map((s, i) => <span key={i} className="material-symbols-outlined text-secondary" style={{ fontSize: "16px" }}>{s}</span>)}
              </div>
              <span className="text-sm text-on-surface/50 font-body">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-serif font-bold text-primary">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-outline line-through font-body">{formatPrice(product.originalPrice)}</span>
                  <span className="text-xs font-label uppercase tracking-widest bg-error/10 text-error px-2 py-1 rounded-full">Save {formatPrice(product.originalPrice - product.price)}</span>
                </>
              )}
            </div>

            <p className="text-sm text-on-surface/65 font-body leading-relaxed mb-7">{product.description}</p>

            {/* Color */}
            <div className="mb-6">
              <p className="text-xs font-label uppercase tracking-widest text-on-surface/50 mb-3">Color — <span className="text-primary font-medium">{selectedColor.name}</span></p>
              <div className="flex items-center gap-3 flex-wrap">
                {product.colors.map((color) => (
                  <button key={color.name} title={color.name} onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full transition-all duration-200 ${selectedColor.name === color.name ? "ring-2 ring-offset-2 ring-secondary scale-110" : "hover:scale-110"}`}
                    style={{ backgroundColor: color.hex }} />
                ))}
              </div>
            </div>

            {/* Size */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-label uppercase tracking-widest text-on-surface/50 mb-3">Size — <span className="text-primary font-medium">{selectedSize}</span></p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs font-label uppercase tracking-widest rounded-lg border transition-all duration-200 ${selectedSize === size ? "border-secondary bg-secondary/10 text-secondary" : "border-outline-variant/30 text-on-surface/60 hover:border-secondary/50"}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ─── PERSONALIZATION SYSTEM ─── */}
            {product.isPersonalizable && (
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-xs font-label uppercase tracking-widest text-on-surface/50">Personalization</p>
                  <div className="flex items-center bg-surface-container-high rounded-xl p-1 gap-1">
                    <button onClick={() => handleModeToggle("none")}
                      className={`px-4 py-2 text-xs font-label uppercase tracking-wider rounded-lg transition-all duration-200 ${personalization.mode === "none" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface/50 hover:text-primary"}`}>
                      Standard
                    </button>
                    <button onClick={() => handleModeToggle("custom")}
                      className={`px-4 py-2 text-xs font-label uppercase tracking-wider rounded-lg transition-all duration-200 flex items-center gap-1.5 ${personalization.mode === "custom" ? "bg-secondary text-on-secondary shadow-sm" : "text-on-surface/50 hover:text-primary"}`}>
                      <span className="material-symbols-outlined text-xs">auto_awesome</span>
                      Personalize
                    </button>
                  </div>
                </div>

                {personalization.mode === "custom" && (
                  <PersonalizationPanel
                    product={product}
                    personalization={personalization}
                    templates={availableTemplates}
                    onUpdate={updatePersonalization}
                    onTemplateSelect={handleTemplateSelect}
                    onOpenPreview={() => setPreviewActive(true)}
                  />
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-xs font-label uppercase tracking-widest text-on-surface/50">Qty</p>
              <div className="flex items-center bg-surface-container-high rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:text-secondary transition-colors"><span className="material-symbols-outlined text-sm">remove</span></button>
                <span className="px-5 font-body font-medium min-w-[3rem] text-center">{String(quantity).padStart(2, "0")}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-3 hover:text-secondary transition-colors"><span className="material-symbols-outlined text-sm">add</span></button>
              </div>
              <span className="text-xs text-on-surface/40 font-body">{product.stock > 10 ? "In stock" : `Only ${product.stock} left`}</span>
            </div>

            {/* Personalization summary */}
            {isPersonalized && (
              <div className="flex items-center gap-2 px-4 py-3 mb-4 bg-secondary/5 border border-secondary/20 rounded-xl">
                <span className="material-symbols-outlined text-secondary text-base">auto_awesome</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-label uppercase tracking-widest text-secondary">Personalized</p>
                  <p className="text-xs text-on-surface/70 font-body truncate">
                    {personalization.text ? `"${personalization.text}"` : "No text yet"}
                    {personalization.selectedTemplate ? ` · ${personalization.selectedTemplate.name}` : ""}
                    {personalization.logoUrl ? " · Logo attached" : ""}
                  </p>
                </div>
                <button onClick={() => setPreviewActive(true)} className="text-[10px] font-label uppercase tracking-widest text-secondary shrink-0 hover:underline">Preview</button>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button onClick={handleAddToCart} className={`btn-primary flex-1 gap-2 ${addedToCart ? "from-green-900 to-green-800" : ""}`}>
                <span className="material-symbols-outlined text-base">{addedToCart ? "check" : "shopping_bag"}</span>
                {addedToCart ? "Added to Cart!" : "Add to Cart"}
              </button>
              <Link href="/checkout" className="btn-secondary flex-1 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-base">bolt</span>Buy Now
              </Link>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-outline-variant/20">
              {[{ icon: "local_shipping", label: "Fast Delivery", sub: "2–5 days" },{ icon: "payments", label: "COD Available", sub: "Pay on delivery" },{ icon: "autorenew", label: "Easy Returns", sub: "7-day policy" }].map((trust) => (
                <div key={trust.label} className="text-center">
                  <span className="material-symbols-outlined text-secondary text-xl mb-1 block">{trust.icon}</span>
                  <p className="text-[10px] font-label uppercase tracking-wide text-primary leading-tight">{trust.label}</p>
                  <p className="text-[9px] text-on-surface/40 mt-0.5">{trust.sub}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-4">
              <p className="text-[10px] font-label uppercase tracking-widest text-on-surface/40">Share</p>
              {[{ icon: "link", label: "Copy link" },{ icon: "share", label: "Share" },{ icon: "mail", label: "Email" }].map((s) => (
                <button key={s.icon} aria-label={s.label} className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center hover:bg-secondary/10 hover:text-secondary transition-colors">
                  <span className="material-symbols-outlined text-sm">{s.icon}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProductTabs product={product} />
    </>
  );
}
