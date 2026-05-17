export interface Review {
  id: string;
  professionalId: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  comment: string;
  serviceType: string;
  createdAt: string;
  isVerified: boolean;
  photos?: string[];
}
