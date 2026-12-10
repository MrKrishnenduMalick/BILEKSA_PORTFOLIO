import { HeroVideoShowcase } from "@/components/HeroVideoShowcase";
import { FloatingReviewWall } from "@/components/FloatingReviewWall";
import {
  BusinessProblemSection,
  CapabilitiesSection,
  FinalCtaSection,
  IndustrySolutionsSection,
  OurProcessSection,
  SelectedWorkSection,
} from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroVideoShowcase />
      <BusinessProblemSection />
      <CapabilitiesSection />
      <IndustrySolutionsSection />
      <SelectedWorkSection />
      <FloatingReviewWall />
      <OurProcessSection />
      <FinalCtaSection />
    </>
  );
}
