"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PRODUCTS,
  VIRTUAL_COLLECTIONS,
  getCollectionBySlug,
  getCollectionMeta,
} from "@/lib/mockData";
import { FilterState } from "@/components/product/CollectionFilters";
import CollectionFilters from "@/components/product/CollectionFilters";
import ProductGrid from "@/components/product/ProductGrid";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" },
  { value: "newest", label: "Newest First" },
];

interface CollectionPageClientProps {
  slug: string;
}

export default function CollectionPageClient({ slug }: CollectionPageClientProps) {
  const realCollection = getCollectionBySlug(slug);
  const virtualCollection = VIRTUAL_COLLECTIONS[slug];
  const collectionMeta = getCollectionMeta(slug);

  const [filters, setFilters] = useState<FilterState>({
    categories: virtualCollection?.category ? [virtualCollection.category] : [],
    priceRange: [0, Infinity],
    personalizable: null,
    sortBy: "featured",
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProducts = useMemo(() => {
    let products = PRODUCTS;

    if (realCollection) {
      products = PRODUCTS.filter((p) => p.tags.includes(realCollection.tag));
    } else if (virtualCollection) {
      if (virtualCollection.tag) {
        products = PRODUCTS.filter((p) => p.tags.includes(virtualCollection.tag!));
      } else if (virtualCollection.category) {
        products = PRODUCTS.filter((p) => p.category === virtualCollection.category);
      }
    }

    if (filters.categories.length > 0) {
      products = products.filter((p) => filters.categories.includes(p.category));
    }
    if (filters.priceRange[1] !== Infinity) {
      products = products.filter(
        (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      );
    }
    if (filters.personalizable !== null) {
      products = products.filter(
        (p) => p.isPersonalizable === filters.personalizable
      );
    }

    const sorted = [...products];
    switch (filters.sortBy) {
      case "price-asc": sorted.sort((a, b) => a.price - b.price); break;
      case "price-desc": sorted.sort((a, b) => b.price - a.price); break;
      case "rating": sorted.sort((a, b) => b.rating - a.rating); break;
      case "newest": sorted.sort((a) => (a.isNew ? -1 : 1)); break;
    }
    return sorted;
  }, [filters, slug, realCollection, virtualCollection]);

  const displayName =
    collectionMeta?.name ??
    slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  const displayDescription = collectionMeta?.description ?? "";
  const heroImage = realCollection?.image ?? "";

  const activeFilterCount =
    filters.categories.length +
    (filters.personalizable !== null ? 1 : 0) +
    (filters.priceRange[1] !== Infinity ? 1 : 0);

  return (
    <div>
      {/* Hero banner */}
      <div className="relative h-56 md:h-72 overflow-hidden bg-surface-container">
        {heroImage ? (
          <Image
            src={heroImage}
            alt={displayName}
            fill
            className="object-cover brightness-[0.75]"
            sizes="100vw"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-primary/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-[10px] font-label uppercase tracking-[0.3em] text-secondary mb-3">
            {filteredProducts.length} Products
          </p>
          <h1 className="text-3xl md:text-5xl font-serif text-on-primary tracking-tight">
            {displayName}
          </h1>
          {displayDescription && (
            <p className="mt-3 text-on-primary/55 font-body text-sm max-w-md">
              {displayDescription}
            </p>
          )}
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-4">
        <nav className="flex items-center gap-2 text-xs text-on-surface/40 font-body">
          <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-on-surface/70">{displayName}</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 pb-28">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8 py-4 border-b border-outline-variant/20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 text-xs font-label uppercase tracking-widest text-on-surface/60 hover:text-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-base">tune</span>
              Filters
              {activeFilterCount > 0 && (
                <span className="w-4 h-4 bg-secondary text-on-secondary text-[9px] font-bold rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <p className="hidden lg:block text-sm text-on-surface/50 font-body">
              {filteredProducts.length} {filteredProducts.length === 1 ? "result" : "results"}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1 bg-surface-container-high rounded-lg p-1">
              {(["grid", "list"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={cn(
                    "p-1.5 rounded-md transition-colors",
                    viewMode === mode
                      ? "bg-surface-container-lowest text-primary shadow-ambient"
                      : "text-outline hover:text-primary"
                  )}
                  aria-label={`${mode} view`}
                >
                  <span className="material-symbols-outlined text-base">
                    {mode === "grid" ? "grid_view" : "view_list"}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-label uppercase tracking-widest text-on-surface/50 hidden sm:block">
                Sort
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                className="bg-surface-container-lowest border border-outline-variant/20 text-sm font-body text-primary rounded-xl px-4 py-2 focus:outline-none focus:border-secondary transition-colors cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.categories.map((cat) => (
              <button
                key={cat}
                onClick={() =>
                  setFilters({ ...filters, categories: filters.categories.filter((c) => c !== cat) })
                }
                className="flex items-center gap-1.5 text-[10px] font-label uppercase tracking-widest bg-secondary/10 text-secondary px-3 py-1.5 rounded-full hover:bg-secondary/20 transition-colors"
              >
                {cat.replace("-", " ")}
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            ))}
            {filters.personalizable !== null && (
              <button
                onClick={() => setFilters({ ...filters, personalizable: null })}
                className="flex items-center gap-1.5 text-[10px] font-label uppercase tracking-widest bg-secondary/10 text-secondary px-3 py-1.5 rounded-full hover:bg-secondary/20 transition-colors"
              >
                {filters.personalizable ? "Personalizable" : "Ready to Ship"}
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
            {filters.priceRange[1] !== Infinity && (
              <button
                onClick={() => setFilters({ ...filters, priceRange: [0, Infinity] })}
                className="flex items-center gap-1.5 text-[10px] font-label uppercase tracking-widest bg-secondary/10 text-secondary px-3 py-1.5 rounded-full hover:bg-secondary/20 transition-colors"
              >
                Price filter
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
            <button
              onClick={() =>
                setFilters({ categories: [], priceRange: [0, Infinity], personalizable: null, sortBy: filters.sortBy })
              }
              className="text-[10px] font-label uppercase tracking-widest text-outline hover:text-secondary transition-colors px-2"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Filters + Products layout */}
        <div className="flex gap-10">
          <CollectionFilters
            filters={filters}
            onChange={setFilters}
            mobileOpen={mobileFiltersOpen}
            onMobileClose={() => setMobileFiltersOpen(false)}
          />
          <div className="flex-1 min-w-0">
            <ProductGrid products={filteredProducts} columns={viewMode === "list" ? 2 : 3} />
          </div>
        </div>
      </div>
    </div>
  );
}
