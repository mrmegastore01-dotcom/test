"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cartContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Collections", href: "/collection/birthday-gifts" },
  { label: "New Arrivals", href: "/collection/new-arrivals" },
  { label: "Personalized", href: "/collection/birthday-gifts" },
  { label: "Gifts", href: "/collection/couple-gifts" },
  { label: "Our Story", href: "/about" },
];

export default function Header() {
  const { itemCount, toggleCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-surface/70 backdrop-blur-xl">
        <nav className="flex justify-between items-center w-full px-6 md:px-10 py-5 max-w-screen-2xl mx-auto">
          {/* Left: Logo + Nav */}
          <div className="flex items-center gap-10">
            {/* Logo */}
            <Link
              href="/"
              className="text-xl md:text-2xl font-serif italic tracking-tighter text-primary hover:text-secondary transition-colors duration-300 shrink-0"
            >
              The Bespoke
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-serif text-xs tracking-widest uppercase text-on-surface/70 hover:opacity-100 hover:text-secondary transition-all duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 hover:opacity-70 transition-opacity active:scale-95 duration-200"
              aria-label="Search"
            >
              <span className="material-symbols-outlined text-xl text-primary">
                search
              </span>
            </button>

            {/* Account */}
            <Link
              href="/account"
              className="hidden md:flex p-2 hover:opacity-70 transition-opacity active:scale-95 duration-200"
              aria-label="Account"
            >
              <span className="material-symbols-outlined text-xl text-primary">
                person
              </span>
            </Link>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2 hover:opacity-70 transition-opacity active:scale-95 duration-200"
              aria-label="Shopping cart"
            >
              <span className="material-symbols-outlined text-xl text-primary">
                shopping_bag
              </span>
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-secondary text-on-secondary text-[9px] font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 hover:opacity-70 transition-opacity"
              aria-label="Menu"
            >
              <span className="material-symbols-outlined text-xl text-primary">
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Nav Drawer */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 bg-surface-container-lowest border-t border-outline-variant/10",
            mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="px-6 py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block font-serif text-sm tracking-widest uppercase text-on-surface/70 hover:text-secondary transition-colors py-2"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="block font-serif text-sm tracking-widest uppercase text-on-surface/70 hover:text-secondary transition-colors py-2"
            >
              Account
            </Link>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] bg-surface/80 backdrop-blur-md flex items-start justify-center pt-32 px-4">
          <div className="w-full max-w-2xl">
            <div className="flex items-center gap-4 border-b-2 border-primary pb-4">
              <span className="material-symbols-outlined text-2xl text-secondary">
                search
              </span>
              <input
                autoFocus
                type="text"
                placeholder="Search tumblers, mugs, personalized gifts…"
                className="flex-1 bg-transparent font-body text-lg text-primary placeholder:text-outline focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1 hover:opacity-70 transition-opacity"
              >
                <span className="material-symbols-outlined text-xl text-primary">
                  close
                </span>
              </button>
            </div>
            <p className="mt-4 text-xs font-label uppercase tracking-widest text-outline">
              Popular: Monogram Tumbler · Couple's Mugs · Corporate Gifts
            </p>
          </div>
        </div>
      )}
    </>
  );
}
