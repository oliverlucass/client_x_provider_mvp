import { CategoriesSection } from "@/components/home/categories-section";
import { CtaSection } from "@/components/home/cta-section";
import { FeaturedProfessionals } from "@/components/home/featured-professionals";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TrustPillars } from "@/components/home/trust-pillars";
import { TrustStats } from "@/components/home/trust-stats";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStats />
      <CategoriesSection />
      <FeaturedProfessionals />
      <TrustPillars />
      <HowItWorks />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
