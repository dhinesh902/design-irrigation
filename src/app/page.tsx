import { HeroSection } from "@/components/home/HeroSection";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { SmartIrrigationSection } from "@/components/home/SmartIrrigationSection";
import { StatisticsSection } from "@/components/home/StatisticsSection";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SolutionsGrid />
      <FeaturedProducts />
      <WhyChooseSection />
      <SmartIrrigationSection />
      <StatisticsSection />
      <CtaBanner />
    </>
  );
}
