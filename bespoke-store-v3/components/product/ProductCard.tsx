"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/mockData";
import { formatPrice, getDiscountPercent, renderStars } from "@/lib/utils";
import { useCart } from "@/lib/cartContext";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "featured";
}

export default function ProductCard({
  product,
  variant = "default",
}: ProductCardProps) {
  const { addItem, toggleCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ product, quantity: 1 });
    toggleCart();
  };

  const stars = renderStars(product.rating);

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <article className="product-card relative">
        {/* Image container */}
        <div
          className={`relative overflow-hidden bg-surface-container-low ${
            variant === "compact" ? "aspect-square" : "aspect-[4/5]"
          }`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="text-[9px] font-label uppercase tracking-[0.2em] bg-secondary text-on-secondary px-2.5 py-1 rounded-full">
                New
              </span>
            )}
            {product.isSale && product.originalPrice && (
              <span className="text-[9px] font-label uppercase tracking-[0.2em] bg-error text-on-error px-2.5 py-1 rounded-full">
                -{getDiscountPercent(product.originalPrice, product.price)}%
              </span>
            )}
            {product.isPersonalizable && (
              <span className="text-[9px] font-label uppercase tracking-[0.2em] bg-surface-container-lowest/80 backdrop-blur-sm text-secondary px-2.5 py-1 rounded-full">
                Personalizable
              </span>
            )}
          </div>

          {/* Quick add hover overlay */}
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleQuickAdd}
              className="w-full bg-primary/90 backdrop-blur-sm text-on-primary text-[10px] font-label uppercase tracking-widest py-3 rounded-xl hover:bg-primary transition-colors active:scale-95"
            >
              Quick Add
            </button>
          </div>
        </div>

        {/* Text content */}
        <div className="p-4">
          <p className="text-[9px] font-label uppercase tracking-[0.2em] text-secondary mb-1">
            {product.category.replace("-", " ")}
          </p>
          <h3 className="font-serif text-base text-primary leading-snug mb-1 group-hover:text-secondary transition-colors duration-300">
            {product.name}
          </h3>

          {/* Stars */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-0.5">
              {stars.map((s, i) => (
                <span
                  key={i}
                  className="material-symbols-outlined text-secondary"
                  style={{ fontSize: "12px" }}
                >
                  {s}
                </span>
              ))}
            </div>
            <span className="text-[10px] text-on-surface/50 font-body ml-1">
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-body font-semibold text-primary">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-body text-sm text-outline line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Color swatches */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-3">
              {product.colors.slice(0, 4).map((color) => (
                <button
                  key={color.name}
                  title={color.name}
                  onClick={(e) => e.preventDefault()}
                  className="w-4 h-4 rounded-full border-2 border-transparent hover:border-secondary/50 transition-all duration-200"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-[10px] text-outline">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
