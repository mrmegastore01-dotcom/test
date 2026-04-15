export default function ProductCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden bg-surface-container-lowest animate-pulse">
      {/* Image placeholder */}
      <div className="aspect-[4/5] bg-surface-container-high" />
      {/* Text placeholders */}
      <div className="p-4 space-y-2">
        <div className="h-2 w-16 bg-surface-container-high rounded-full" />
        <div className="h-4 w-3/4 bg-surface-container-high rounded-full" />
        <div className="h-3 w-1/2 bg-surface-container-high rounded-full" />
        <div className="h-4 w-1/4 bg-surface-container-high rounded-full mt-3" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
