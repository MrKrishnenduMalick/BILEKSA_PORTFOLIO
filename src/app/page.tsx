import { CinematicScrollStory } from "@/components/CinematicScrollStory";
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
      <CinematicScrollStory />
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
