export type ServiceCategory =
  | "encanador"
  | "eletricista"
  | "pedreiro"
  | "chaveiro"
  | "tecnico"
  | "mecanico"
  | "pintor"
  | "marceneiro";

export interface Professional {
  id: string;
  slug: string;
  name: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  avatarUrl: string;
  coverUrl?: string;
  city: string;
  neighborhood: string;
  rating: number;
  reviewCount: number;
  verifiedReviewCount: number;
  trustScore: number;
  completedJobs: number;
  responseTime: string;
  priceFrom: number;
  isVerified: boolean;
  isTopPro: boolean;
  badges: string[];
  specialties: string[];
  portfolioImages: string[];
}

export interface CategoryItem {
  id: ServiceCategory | "todos";
  label: string;
  icon: string;
  count: number;
}
