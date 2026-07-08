import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function ProcessTeaser() {
  return (
    <section className="section-y bg-navy-950">
      <div className="container-section">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Our Process"
            title="A simple, fully traceable six-stage journey"
            align="center"
            className="mx-auto"
          />
        </ScrollReveal>

        <div className="mt-16">
          <ProcessTimeline condensed />
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/process" variant="secondary" withArrow>
            See the Full Process
          </Button>
        </div>
      </div>
    </section>
  );
}
