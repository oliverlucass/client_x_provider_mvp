import Link from "next/link";
import {
  Droplets,
  Zap,
  Hammer,
  KeyRound,
  Wrench,
  Car,
  Paintbrush,
  Ruler,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

import { categories } from "@/data/mock/categories";
import { formatCount } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Droplets,
  Zap,
  Hammer,
  KeyRound,
  Wrench,
  Car,
  Paintbrush,
  Ruler,
};

export function CategoriesSection() {
  return (
    <section className="px-4 py-10">
      <div className="container mx-auto">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight md:text-2xl">
              Categorias populares
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Encontre o profissional certo para cada necessidade
            </p>
          </div>
          <Link
            href="/busca"
            className="hidden items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 sm:flex"
          >
            Ver todas
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-3 sm:grid-cols-4 md:gap-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon] ?? Wrench;
            return (
              <Link
                key={category.id}
                href={`/busca?categoria=${category.id}`}
                className="group flex flex-col items-center rounded-2xl border bg-card p-3 text-center shadow-sm transition-all hover:border-emerald-200 hover:shadow-premium md:p-4"
              >
                <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100 md:h-12 md:w-12">
                  <Icon className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <span className="text-xs font-semibold text-foreground md:text-sm">
                  {category.label}
                </span>
                <span className="mt-0.5 text-[10px] text-muted-foreground md:text-xs">
                  {formatCount(category.count)}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
