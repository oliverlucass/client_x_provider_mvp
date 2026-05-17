import { Star } from "lucide-react";

import { cn, formatRating } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function RatingStars({
  rating,
  max = 5,
  size = "md",
  showValue = false,
  className,
}: RatingStarsProps) {
  const iconSize = sizeMap[size];

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      aria-label={`Avaliação ${formatRating(rating)} de ${max}`}
    >
      <div className="flex items-center">
        {Array.from({ length: max }).map((_, index) => {
          const filled = rating >= index + 1;
          const partial = !filled && rating > index && rating < index + 1;

          return (
            <Star
              key={index}
              className={cn(
                iconSize,
                filled
                  ? "fill-amber-400 text-amber-400"
                  : partial
                    ? "fill-amber-200 text-amber-400"
                    : "fill-muted text-muted-foreground/30"
              )}
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-foreground">
          {formatRating(rating)}
        </span>
      )}
    </div>
  );
}
