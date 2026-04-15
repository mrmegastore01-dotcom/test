import { renderStars } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  count?: number;
}

export default function StarRating({
  rating,
  size = "md",
  showCount = false,
  count,
}: StarRatingProps) {
  const stars = renderStars(rating);
  const fontSize = size === "sm" ? "12px" : size === "md" ? "16px" : "20px";

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {stars.map((s, i) => (
          <span
            key={i}
            className="material-symbols-outlined text-secondary"
            style={{ fontSize }}
          >
            {s}
          </span>
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-on-surface/50 font-body">
          {rating.toFixed(1)} ({count})
        </span>
      )}
    </div>
  );
}
