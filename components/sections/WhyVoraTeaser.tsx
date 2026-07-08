import { SectionHeading } from "@/components/ui/SectionHeading";
import { ComparisonCard } from "@/components/ui/ComparisonCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const traditional = [
  "General waste collections",
  "Standard paperwork",
  "Generic reporting",
  "No vape-specific expertise",
];

const vora = [
  "Specialist vape expertise",
  "Retail-focused operations",
  "Digital reporting",
  "Complete traceability",
  "Reverse logistics specialists",
  "Nationwide collection network",
];

export function WhyVoraTeaser() {
  return (
    <section className="section-y bg-navy-900">
      <div className="container-section">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Why VORA"
            title="Not just another waste company"
            subtitle="VORA was built specifically around the unique compliance, safety and logistics requirements of vape waste."
            align="center"
            className="mx-auto"
          />
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ScrollReveal>
            <ComparisonCard
              title="Traditional Waste Company"
              points={traditional}
              variant="traditional"
            />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <ComparisonCard title="VORA" points={vora} variant="vora" />
          </ScrollReveal>
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/why-vora" variant="secondary" withArrow>
            See the Full Comparison
          </Button>
        </div>
      </div>
    </section>
  );
}
