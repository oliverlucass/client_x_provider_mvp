import type { Review } from "@/types/review";

export const sampleReviews: Review[] = [
  {
    id: "r1",
    professionalId: "1",
    authorName: "Fernanda L.",
    authorAvatar: "https://i.pravatar.cc/80?u=fernanda",
    rating: 5,
    comment:
      "Resolveu o vazamento no mesmo dia. Chegou no horário, explicou tudo e o preço foi exatamente o combinado.",
    serviceType: "Reparo de vazamento",
    createdAt: "2026-05-10",
    isVerified: true,
  },
  {
    id: "r2",
    professionalId: "2",
    authorName: "Paulo M.",
    rating: 5,
    comment:
      "Instalação impecável do quadro elétrico. Profissional educada e ambiente limpo ao final.",
    serviceType: "Quadro elétrico",
    createdAt: "2026-05-08",
    isVerified: true,
  },
  {
    id: "r3",
    professionalId: "3",
    authorName: "Juliana R.",
    authorAvatar: "https://i.pravatar.cc/80?u=juliana",
    rating: 5,
    comment:
      "Reforma do banheiro ficou perfeita. Mostrou fotos de trabalhos anteriores e cumpriu o prazo.",
    serviceType: "Reforma de banheiro",
    createdAt: "2026-05-05",
    isVerified: true,
  },
];
