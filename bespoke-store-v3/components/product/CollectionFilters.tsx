"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type FilterState = {
  categories: string[];
  priceRange: [number, number];
  personalizable: boolean | null;
  sortBy: string;
};

interface CollectionFiltersProps {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const CATEGORIES = [
  { value: "tumbler", label: "Tumblers" },
  { value: "mug", label: "Mugs" },
  { value: "water-bottle", label: "Water Bottles" },
  { value: "t-shirt", label: "T-Shirts" },
];

const PRICE_RANGES: { label: string; min: number; max: number }[] = [
  { label: "Under $30", min: 0, max: 30 },
  { label: "$30 – $50", min: 30, max: 50 },
  { label: "$50 – $100", min: 50, max: 100 },
  { label: "Over $100", min: 100, max: Infinity },
];

export default function CollectionFilters({
  filters,
  onChange,
  mobileOpen,
  onMobileClose,
}: CollectionFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    personalization: true,
  });

  const toggleSection = (key: keyof typeof expandedSections) =>
    setExpandedSections((s) => ({ ...s, [key]: !s[key] }));

  const toggleCategory = (value: string) => {
    const cats = filters.categories.includes(value)
      ? filters.categories.filter((c) => c !== value)
      : [...filters.categories, value];
    onChange({ ...filters, categories: cats });
  };

  const setPriceRange = (min: number, max: number) =>
    onChange({ ...filters, priceRange: [min, max] });

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Clear all */}
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-label uppercase tracking-[0.2em] text-secondary">
          Filters
        </h3>
        <button
          onClick={() =>
            onChange({
              categories: [],
              priceRange: [0, Infinity],
              personalizable: null,
              sortBy: filters.sortBy,
            })
          }
          className="text-[10px] font-label uppercase tracking-widest text-outline hover:text-secondary transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Category */}
      <div>
        <button
          onClick={() => toggleSection("category")}
          className="flex items-center justify-between w-full mb-4"
        >
          <span className="text-xs font-label uppercase tracking-widest text-on-surface/60">
            Category
          </span>
          <span className="material-symbols-outlined text-sm text-outline">
            {expandedSections.category ? "expand_less" : "expand_more"}
          </span>
        </button>
        {expandedSections.category && (
          <div className="space-y-3">
            {CATEGORIES.map((cat) => (
              <label
                key={cat.value}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  onClick={() => toggleCategory(cat.value)}
                  className={cn(
                    "w-4 h-4 rounded border-2 flex items-center justify-center transition-all",
                    filters.categories.includes(cat.value)
                      ? "bg-secondary border-secondary"
                      : "border-outline-variant/50 group-hover:border-secondary/50"
                  )}
                >
                  {filters.categories.includes(cat.value) && (
                    <span
                      className="material-symbols-outlined text-on-secondary"
                      style={{ fontSize: "10px" }}
                    >
                      check
                    </span>
                  )}
                </div>
                <span className="text-sm font-body text-on-surface/70 group-hover:text-primary transition-colors">
                  {cat.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-outline-variant/20" />

      {/* Price range */}
      <div>
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full mb-4"
        >
          <span className="text-xs font-label uppercase tracking-widest text-on-surface/60">
            Price Range
          </span>
          <span className="material-symbols-outlined text-sm text-outline">
            {expandedSections.price ? "expand_less" : "expand_more"}
          </span>
        </button>
        {expandedSections.price && (
          <div className="space-y-3">
            {PRICE_RANGES.map((range) => {
              const isActive =
                filters.priceRange[0] === range.min &&
                filters.priceRange[1] === range.max;
              return (
                <button
                  key={range.label}
                  onClick={() => setPriceRange(range.min, range.max)}
                  className={cn(
                    "w-full text-left text-sm font-body px-3 py-2 rounded-lg transition-all",
                    isActive
                      ? "bg-secondary/10 text-secondary font-medium"
                      : "text-on-surface/70 hover:bg-surface-container hover:text-primary"
                  )}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-outline-variant/20" />

      {/* Personalization */}
      <div>
        <button
          onClick={() => toggleSection("personalization")}
          className="flex items-center justify-between w-full mb-4"
        >
          <span className="text-xs font-label uppercase tracking-widest text-on-surface/60">
            Personalization
          </span>
          <span className="material-symbols-outlined text-sm text-outline">
            {expandedSections.personalization ? "expand_less" : "expand_more"}
          </span>
        </button>
        {expandedSections.personalization && (
          <div className="space-y-3">
            {[
              { label: "All Products", value: null },
              { label: "Personalizable Only", value: true },
              { label: "Ready to Ship", value: false },
            ].map((opt) => (
              <label
                key={String(opt.label)}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  onClick={() =>
                    onChange({ ...filters, personalizable: opt.value })
                  }
                  className={cn(
                    "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all",
                    filters.personalizable === opt.value
                      ? "border-secondary"
                      : "border-outline-variant/50 group-hover:border-secondary/50"
                  )}
                >
                  {filters.personalizable === opt.value && (
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                  )}
                </div>
                <span className="text-sm font-body text-on-surface/70 group-hover:text-primary transition-colors">
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-60 xl:w-72 shrink-0">
        <div className="sticky top-32 bg-surface-container-lowest rounded-xl p-6 editorial-shadow">
          <FilterContent />
        </div>
      </aside>

      {/* Mobile filter drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden transition-opacity duration-300",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-primary/30 backdrop-blur-sm"
          onClick={onMobileClose}
        />
        <aside
          className={cn(
            "absolute left-0 top-0 h-full w-80 bg-surface-container-lowest shadow-ambient-lg p-6 overflow-y-auto transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl text-primary">Filters</h2>
            <button
              onClick={onMobileClose}
              className="p-1 hover:opacity-60 transition-opacity"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
          <FilterContent />
        </aside>
      </div>
    </>
  );
}
