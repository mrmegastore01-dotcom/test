"use client";

import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-primary-container text-on-primary relative">
      <div className="max-w-screen-2xl mx-auto px-4 py-2 flex items-center justify-center gap-6">
        <p className="text-[10px] md:text-xs font-label tracking-[0.2em] uppercase text-center font-medium">
          <span className="hidden sm:inline">🎁 10% OFF first order</span>
          <span className="inline sm:hidden">10% OFF first order</span>
          <span className="mx-3 opacity-40">•</span>
          Free shipping over $100
          <span className="mx-3 opacity-40">•</span>
          <span className="text-secondary-fixed font-semibold">
            Cash on Delivery Available
          </span>
        </p>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity"
          aria-label="Close announcement"
        >
          <span className="material-symbols-outlined text-sm text-on-primary">
            close
          </span>
        </button>
      </div>
    </div>
  );
}
