import { BadgeCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface VerifiedBadgeProps {
  label?: string;
  className?: string;
  compact?: boolean;
}

export function VerifiedBadge({
  label = "Verificado",
  className,
  compact = false,
}: VerifiedBadgeProps) {
  return (
    <Badge
      variant="verified"
      className={cn(
        "gap-1 font-medium",
        compact && "px-1.5 py-0 text-[10px]",
        className
      )}
    >
      <BadgeCheck className={cn("h-3 w-3", compact && "h-2.5 w-2.5")} />
      {label}
    </Badge>
  );
}
