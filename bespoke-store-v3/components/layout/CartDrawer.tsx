"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cartContext";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function CartDrawer() {
  const { state, removeItem, updateQuantity, closeCart, itemCount, subtotal } =
    useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-primary/30 backdrop-blur-sm transition-opacity duration-300",
          state.isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside
        className={cn(
          "fixed top-0 right-0 h-full z-[70] w-full max-w-md bg-surface-container-lowest shadow-ambient-lg flex flex-col transition-transform duration-500 ease-in-out",
          state.isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-7 border-b border-outline-variant/20">
          <div>
            <h2 className="text-2xl font-serif tracking-tight text-primary">
              Your Selection
            </h2>
            <p className="text-xs font-label uppercase tracking-widest text-outline mt-1">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:opacity-60 transition-opacity active:scale-95"
          >
            <span className="material-symbols-outlined text-xl text-primary">
              close
            </span>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <span className="material-symbols-outlined text-5xl text-outline-variant mb-4">
                shopping_bag
              </span>
              <p className="font-serif text-xl text-primary mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-on-surface/50 mb-8">
                Discover our curated collection of personalized gifts.
              </p>
              <button
                onClick={closeCart}
                className="btn-primary text-xs"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            state.items.map((item) => (
              <div key={item.product.id} className="flex gap-5 group">
                {/* Image */}
                <div className="relative w-24 h-28 shrink-0 bg-surface-container-low rounded-xl overflow-hidden">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="96px"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base text-primary leading-tight">
                        {item.product.name}
                      </h3>
                      <p className="text-sm font-body font-medium text-primary shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                    {item.selectedColor && (
                      <p className="text-[10px] font-label uppercase tracking-widest text-secondary mt-1">
                        {item.selectedColor}
                        {item.selectedSize && ` · ${item.selectedSize}`}
                      </p>
                    )}
                    {item.personalization && (
                      <p className="text-xs text-on-surface/50 mt-1 italic">
                        "{item.personalization}"
                      </p>
                    )}
                  </div>

                  {/* Qty + Remove */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center bg-surface-container-high rounded-lg">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="p-2 hover:text-secondary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">
                          remove
                        </span>
                      </button>
                      <span className="px-3 text-sm font-medium min-w-[2rem] text-center">
                        {String(item.quantity).padStart(2, "0")}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="p-2 hover:text-secondary transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">
                          add
                        </span>
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-[10px] font-label uppercase tracking-widest text-outline hover:text-error transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">
                        close
                      </span>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="px-8 py-7 border-t border-outline-variant/20 space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-label uppercase tracking-widest text-outline">
                Subtotal
              </span>
              <span className="font-serif text-xl text-primary">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-xs text-on-surface/40 font-body">
              Shipping & taxes calculated at checkout. COD available.
            </p>

            {/* CTA buttons */}
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full text-center block"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="btn-secondary w-full text-center block"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
