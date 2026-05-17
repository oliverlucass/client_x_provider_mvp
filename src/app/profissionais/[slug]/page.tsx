import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { featuredProfessionals } from "@/data/mock/professionals";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProfissionalPage({ params }: PageProps) {
  const { slug } = await params;
  const professional = featuredProfessionals.find((p) => p.slug === slug);

  if (!professional) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" size="sm" className="mb-4 -ml-2" asChild>
        <Link href="/busca">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="text-2xl font-bold">{professional.name}</h1>
      <p className="mt-2 text-muted-foreground">
        Perfil público em construção — portfólio, avaliações e histórico em breve.
      </p>
    </div>
  );
}
