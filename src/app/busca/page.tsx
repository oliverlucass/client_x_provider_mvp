import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function BuscaPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" size="sm" className="mb-4 -ml-2" asChild>
        <Link href="/">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="text-2xl font-bold">Buscar profissionais</h1>
      <p className="mt-2 text-muted-foreground">
        Página em construção — em breve com filtros, mapa e lista completa.
      </p>
    </div>
  );
}
