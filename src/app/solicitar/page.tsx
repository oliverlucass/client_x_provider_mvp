import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function SolicitarPage() {
  return (
    <div className="container mx-auto px-4 py-8 text-center">
      <h1 className="text-2xl font-bold">Solicitar serviço</h1>
      <p className="mt-2 text-muted-foreground">Em breve</p>
      <Button variant="trust" className="mt-6" asChild>
        <Link href="/">Voltar ao início</Link>
      </Button>
    </div>
  );
}
