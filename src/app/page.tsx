import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { SmartIrrigationSection } from "@/components/home/SmartIrrigationSection";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { StatisticsSection } from "@/components/home/StatisticsSection";
import { CtaBanner } from "@/components/home/CtaBanner";
import { BrandsSection } from "@/components/home/BrandsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { VideosSection } from "@/components/home/VideosSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <SmartIrrigationSection />
      <SolutionsGrid />
      <WhyChooseSection />
      <StatisticsSection />
      <CtaBanner />
      <BrandsSection />
      <TestimonialsSection />
      <VideosSection />
    </>
  );
}
