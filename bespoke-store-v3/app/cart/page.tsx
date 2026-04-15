"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cartContext";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { state, removeItem, updateQuantity, subtotal, itemCount } = useCart();

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-16">
      <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-primary mb-12">
        Your Atelier Selection
      </h1>

      {state.items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <span className="material-symbols-outlined text-6xl text-outline-variant mb-5">
            shopping_bag
          </span>
          <h2 className="font-serif text-2xl text-primary mb-3">Your bag is empty</h2>
          <p className="text-sm text-on-surface/50 mb-8 max-w-xs">
            Discover our curated collection of premium personalized gifts.
          </p>
          <Link href="/collection/birthday-gifts" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-10">
            {state.items.map((item) => (
              <div
                key={item.product.id}
                className="flex flex-col md:flex-row gap-8 group pb-10 border-b border-outline-variant/20"
              >
                {/* Image */}
                <Link
                  href={`/product/${item.product.slug}`}
                  className="relative w-full md:w-60 aspect-[4/5] shrink-0 overflow-hidden rounded-xl bg-surface-container-low"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="240px"
                  />
                  {item.personalization && (
                    <div className="absolute bottom-3 right-3 glass-panel px-3 py-2 rounded-lg editorial-shadow">
                      <p className="text-[9px] uppercase tracking-widest text-secondary font-bold mb-0.5">
                        Personalized
                      </p>
                      <p className="text-xs text-primary font-body italic">
                        "{item.personalization}"
                      </p>
                    </div>
                  )}
                </Link>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p className="text-[9px] font-label uppercase tracking-widest text-secondary mb-1">
                          {item.product.category.replace("-", " ")}
                        </p>
                        <h3 className="font-serif text-2xl text-primary">
                          {item.product.name}
                        </h3>
                      </div>
                      <p className="font-serif text-xl text-primary shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>

                    {/* Options */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.selectedColor && (
                        <span className="text-[9px] font-label uppercase tracking-widest bg-surface-container text-on-surface/60 px-2.5 py-1 rounded-full">
                          {item.selectedColor}
                        </span>
                      )}
                      {item.selectedSize && (
                        <span className="text-[9px] font-label uppercase tracking-widest bg-surface-container text-on-surface/60 px-2.5 py-1 rounded-full">
                          Size {item.selectedSize}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Qty + Remove */}
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center bg-surface-container-high rounded-xl">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-2.5 hover:text-secondary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">remove</span>
                      </button>
                      <span className="px-5 font-body font-medium min-w-[3rem] text-center">
                        {String(item.quantity).padStart(2, "0")}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2.5 hover:text-secondary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-[10px] font-label uppercase tracking-widest text-outline hover:text-error transition-colors flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 bg-surface-container-lowest rounded-xl p-8 editorial-shadow">
              <h2 className="font-serif text-2xl text-primary mb-8">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm font-body">
                  <span className="text-on-surface/60">
                    Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
                  </span>
                  <span className="text-primary font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-on-surface/60">Shipping</span>
                  <span className="text-secondary font-medium">
                    {subtotal >= 100 ? "Free" : formatPrice(9.99)}
                  </span>
                </div>
                {subtotal < 100 && (
                  <p className="text-[10px] text-secondary font-body bg-secondary/5 px-3 py-2 rounded-lg">
                    Add {formatPrice(100 - subtotal)} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center py-5 border-t border-outline-variant/20 mb-6">
                <span className="font-serif text-lg text-primary">Total</span>
                <span className="font-serif text-2xl text-primary">
                  {formatPrice(subtotal + (subtotal >= 100 ? 0 : 9.99))}
                </span>
              </div>

              {/* COD badge */}
              <div className="flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-3 rounded-xl mb-6">
                <span className="material-symbols-outlined text-lg">payments</span>
                <p className="text-xs font-label uppercase tracking-wide">
                  Cash on Delivery Available
                </p>
              </div>

              <Link href="/checkout" className="btn-primary w-full block text-center mb-3">
                Proceed to Checkout
              </Link>
              <Link href="/collection/birthday-gifts" className="btn-secondary w-full block text-center">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
