import {
  BadgeCheck,
  History,
  ImageIcon,
  Shield,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const pillars = [
  {
    icon: BadgeCheck,
    title: "Avaliações verificadas",
    description:
      "Cada avaliação é vinculada a um serviço real concluído na plataforma.",
  },
  {
    icon: History,
    title: "Histórico de serviços",
    description:
      "Veja quantos trabalhos o profissional realizou e em quais categorias.",
  },
  {
    icon: Shield,
    title: "Score de confiança",
    description:
      "Algoritmo que combina avaliações, tempo de resposta e taxa de recomendação.",
  },
  {
    icon: ImageIcon,
    title: "Portfólio com fotos",
    description:
      "Antes e depois reais dos trabalhos executados pelo profissional.",
  },
];

export function TrustPillars() {
  return (
    <section className="px-4 py-10">
      <div className="container mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-xl font-bold tracking-tight md:text-2xl">
            Por que confiar na Confia?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground md:text-base">
            Reputação transparente para você contratar sem surpresas
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <Card
              key={pillar.title}
              className="flex gap-4 border-emerald-100/80 p-5 transition-shadow hover:shadow-premium"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-trust text-white">
                <pillar.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold">{pillar.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
