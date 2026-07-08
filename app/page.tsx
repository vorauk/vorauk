import { GradientHero } from "@/components/sections/GradientHero";
import { StatBand } from "@/components/ui/StatBand";
import { ServiceOverviewGrid } from "@/components/sections/ServiceOverviewGrid";
import { JourneySection } from "@/components/sections/JourneySection";
import { CoverageTeaser } from "@/components/sections/CoverageTeaser";
import { OperationsShowcase } from "@/components/sections/OperationsShowcase";
import { TechPlatformTeaser } from "@/components/sections/TechPlatformTeaser";
import { WhyVoraTeaser } from "@/components/sections/WhyVoraTeaser";
import { ProcessTeaser } from "@/components/sections/ProcessTeaser";
import { AudienceCTABand } from "@/components/sections/AudienceCTABand";

export default function Home() {
  return (
    <main className="flex-1">
      <GradientHero />
      <StatBand />
      <ServiceOverviewGrid />
      <JourneySection />
      <CoverageTeaser />
      <OperationsShowcase />
      <TechPlatformTeaser />
      <WhyVoraTeaser />
      <ProcessTeaser />
      <AudienceCTABand />
    </main>
  );
}
