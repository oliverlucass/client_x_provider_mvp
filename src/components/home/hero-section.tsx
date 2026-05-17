import Link from "next/link";
import { Search, MapPin, ShieldCheck, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function HeroSection() {
  return (
    <section className="gradient-hero relative overflow-hidden px-4 pb-12 pt-8 text-white md:pb-20 md:pt-14">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-white/5 blur-2xl" />

      <div className="container relative mx-auto max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm animate-fade-in">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
          Avaliações 100% verificadas
        </div>

        <h1
          className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl md:leading-[1.1] animate-fade-up"
          style={{ animationDelay: "0.05s" }}
        >
          Contrate profissionais com{" "}
          <span className="text-emerald-300">reputação comprovada</span>
        </h1>

        <p
          className="mt-4 max-w-lg text-base text-white/80 md:text-lg animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Encanadores, eletricistas, pedreiros e mais — com histórico de
          serviços, score de confiança e portfólio real.
        </p>

        <div
          className="mt-8 space-y-3 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-premium-lg sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Qual serviço você precisa?"
                className="h-12 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
              />
            </div>
            <div className="relative flex-1 sm:max-w-[200px]">
              <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Sua cidade"
                defaultValue="São Paulo"
                className="h-12 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
              />
            </div>
            <Button variant="trust" size="lg" className="h-12 shrink-0" asChild>
              <Link href="/busca">Buscar</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              4.9 média geral
            </span>
            <span>·</span>
            <span>+284k avaliações verificadas</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">+12k profissionais</span>
          </div>
        </div>
      </div>
    </section>
  );
}
