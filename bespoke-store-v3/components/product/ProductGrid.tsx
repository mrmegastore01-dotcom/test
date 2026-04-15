import { Product } from "@/lib/mockData";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  variant?: "default" | "compact";
}

export default function ProductGrid({
  products,
  columns = 4,
  variant = "default",
}: ProductGridProps) {
  const colClass =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="material-symbols-outlined text-5xl text-outline-variant mb-4">
          inventory_2
        </span>
        <p className="font-serif text-xl text-primary">No products found</p>
        <p className="text-sm text-on-surface/50 mt-2">
          Try adjusting your filters or browse all collections.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid ${colClass} gap-6`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant={variant} />
      ))}
    </div>
  );
}
