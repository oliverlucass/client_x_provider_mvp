import Link from "next/link";

import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="px-4 py-12">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl gradient-hero px-6 py-10 text-center text-white md:px-12 md:py-14">
          <div className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl" />
          <h2 className="text-2xl font-bold md:text-3xl">
            Pronto para contratar com confiança?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/80 md:text-base">
            Milhares de profissionais verificados esperando o seu próximo projeto.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="trust" size="lg" className="w-full sm:w-auto bg-white text-emerald-800 hover:bg-white/90" asChild>
              <Link href="/busca">Encontrar profissional</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 sm:w-auto"
              asChild
            >
              <Link href="/para-profissionais">Sou profissional</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
