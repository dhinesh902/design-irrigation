import { HeroSection } from "@/components/home/HeroSection";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { SmartIrrigationSection } from "@/components/home/SmartIrrigationSection";
import { AboutSummarySection } from "@/components/home/AboutSummarySection";
import { StatisticsSection } from "@/components/home/StatisticsSection";
import { LatestResourcesSection } from "@/components/home/LatestResourcesSection";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SolutionsGrid />
      <FeaturedProducts />
      <WhyChooseSection />
      <IndustriesSection />
      <SmartIrrigationSection />
      <AboutSummarySection />
      <StatisticsSection />
      <LatestResourcesSection />
      <CtaBanner />
    </>
  );
}
