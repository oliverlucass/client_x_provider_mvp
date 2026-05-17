import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, BadgeCheck } from "lucide-react";

import { RatingStars } from "@/components/reviews/rating-stars";
import { TrustScore } from "@/components/reviews/trust-score";
import { VerifiedBadge } from "@/components/reviews/verified-badge";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Professional } from "@/types/professional";
import { cn, formatCount } from "@/lib/utils";

interface ProfessionalCardProps {
  professional: Professional;
  className?: string;
  variant?: "default" | "compact";
}

export function ProfessionalCard({
  professional,
  className,
  variant = "default",
}: ProfessionalCardProps) {
  const href = `/profissionais/${professional.slug}`;

  return (
    <Link href={href} className={cn("group block", className)}>
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-premium-lg hover:-translate-y-0.5">
        {professional.coverUrl && variant === "default" && (
          <div className="relative h-28 w-full overflow-hidden bg-muted">
            <Image
              src={professional.coverUrl}
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 320px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            {professional.isTopPro && (
              <Badge
                variant="trust"
                className="absolute left-3 top-3 border-0 bg-emerald-500 text-white"
              >
                Top Pro
              </Badge>
            )}
          </div>
        )}

        <div className={cn("p-4", variant === "compact" && "flex gap-3")}>
          <div
            className={cn(
              "relative shrink-0",
              variant === "default" && professional.coverUrl && "-mt-10 ml-4"
            )}
          >
            <div className="relative h-14 w-14 overflow-hidden rounded-full border-4 border-card shadow-md">
              <Image
                src={professional.avatarUrl}
                alt={professional.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            {professional.isVerified && variant === "compact" && (
              <span className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white p-0.5 shadow-sm">
                <BadgeCheck className="h-4 w-4 text-blue-600" />
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate font-semibold text-foreground group-hover:text-emerald-700 transition-colors">
                    {professional.name}
                  </h3>
                  {professional.isVerified && variant === "default" && (
                    <VerifiedBadge compact />
                  )}
                </div>
                <p className="truncate text-sm text-muted-foreground">
                  {professional.title}
                </p>
              </div>
              <TrustScore
                score={professional.trustScore}
                size="sm"
                showLabel={false}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <RatingStars rating={professional.rating} size="sm" showValue />
              <span>({formatCount(professional.reviewCount)})</span>
              <span className="flex items-center gap-0.5">
                <MapPin className="h-3 w-3" />
                {professional.neighborhood}
              </span>
              <span className="flex items-center gap-0.5">
                <Clock className="h-3 w-3" />
                {professional.responseTime}
              </span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <p className="text-sm">
                <span className="text-muted-foreground">A partir de </span>
                <span className="font-semibold text-foreground">
                  R$ {professional.priceFrom}
                </span>
              </p>
              <span className="text-xs font-medium text-emerald-600">
                {formatCount(professional.verifiedReviewCount)} avaliações verificadas
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
