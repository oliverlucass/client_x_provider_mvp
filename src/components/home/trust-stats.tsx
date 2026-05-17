import { ShieldCheck, Star, Users, MapPin } from "lucide-react";

import { platformStats } from "@/data/mock/professionals";
import { formatCount } from "@/lib/utils";

const stats = [
  {
    icon: Users,
    value: formatCount(platformStats.professionals),
    label: "Profissionais ativos",
  },
  {
    icon: Star,
    value: formatCount(platformStats.verifiedReviews),
    label: "Avaliações verificadas",
  },
  {
    icon: ShieldCheck,
    value: `${platformStats.averageTrustScore}%`,
    label: "Score médio de confiança",
  },
  {
    icon: MapPin,
    value: String(platformStats.cities),
    label: "Cidades atendidas",
  },
];

export function TrustStats() {
  return (
    <section className="border-b bg-white px-4 py-8">
      <div className="container mx-auto grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center rounded-xl bg-secondary/50 p-4 text-center transition-colors hover:bg-secondary"
          >
            <stat.icon className="mb-2 h-5 w-5 text-emerald-600" />
            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
            <span className="mt-1 text-xs text-muted-foreground md:text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
