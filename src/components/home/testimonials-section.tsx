import { BadgeCheck } from "lucide-react";

import { RatingStars } from "@/components/reviews/rating-stars";
import { Card } from "@/components/ui/card";
import { sampleReviews } from "@/data/mock/reviews";

export function TestimonialsSection() {
  return (
    <section className="bg-secondary/30 px-4 py-10">
      <div className="container mx-auto">
        <h2 className="mb-6 text-xl font-bold tracking-tight md:text-2xl">
          O que dizem nossos clientes
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x md:grid md:grid-cols-3 md:overflow-visible">
          {sampleReviews.map((review) => (
            <Card
              key={review.id}
              className="w-[min(85vw,300px)] shrink-0 snap-start p-5 md:w-auto"
            >
              <RatingStars rating={review.rating} size="sm" />
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                &ldquo;{review.comment}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{review.authorName}</p>
                  <p className="text-xs text-muted-foreground">
                    {review.serviceType}
                  </p>
                </div>
                {review.isVerified && (
                  <span className="flex items-center gap-1 text-[10px] font-medium text-blue-600">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verificada
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
