import { ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

interface TrustScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

function getScoreColor(score: number): string {
  if (score >= 95) return "text-emerald-600";
  if (score >= 85) return "text-emerald-500";
  if (score >= 70) return "text-amber-500";
  return "text-orange-500";
}

function getScoreRing(score: number): string {
  if (score >= 95) return "stroke-emerald-500";
  if (score >= 85) return "stroke-emerald-400";
  if (score >= 70) return "stroke-amber-400";
  return "stroke-orange-400";
}

const dimensions = { sm: 36, md: 48, lg: 64 };
const strokeWidths = { sm: 3, md: 4, lg: 5 };

export function TrustScore({
  score,
  size = "md",
  showLabel = true,
  className,
}: TrustScoreProps) {
  const dim = dimensions[size];
  const stroke = strokeWidths[size];
  const radius = (dim - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} className="-rotate-90">
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            className="stroke-muted"
          />
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={cn("transition-all duration-700", getScoreRing(score))}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={cn(
              "font-bold leading-none",
              getScoreColor(score),
              size === "sm" && "text-xs",
              size === "md" && "text-sm",
              size === "lg" && "text-lg"
            )}
          >
            {score}
          </span>
        </div>
      </div>
      {showLabel && (
        <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          <ShieldCheck className="h-3 w-3 text-emerald-600" />
          Confiança
        </div>
      )}
    </div>
  );
}
