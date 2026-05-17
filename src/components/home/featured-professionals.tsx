import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { ProfessionalCard } from "@/components/professionals/professional-card";
import { featuredProfessionals } from "@/data/mock/professionals";

export function FeaturedProfessionals() {
  return (
    <section className="bg-secondary/30 px-4 py-10">
      <div className="container mx-auto">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight md:text-2xl">
              Top profissionais perto de você
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Selecionados por reputação, avaliações verificadas e score de confiança
            </p>
          </div>
          <Link
            href="/busca"
            className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            Ver todos
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide snap-x snap-mandatory md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-2">
          {featuredProfessionals.map((professional) => (
            <div
              key={professional.id}
              className="w-[min(85vw,320px)] shrink-0 snap-start md:w-auto"
            >
              <ProfessionalCard professional={professional} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
