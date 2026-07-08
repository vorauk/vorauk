import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "A simple, fully traceable six-stage journey: Book Collection, Schedule, Collect, Transport, Approved Recycling Partner, Digital Reporting.",
};

export default function ProcessPage() {
  return (
    <>
      <PageShell
        eyebrow="Our Process"
        title="A simple, fully traceable six-stage journey"
        subtitle="From the moment you book a collection to the moment your certificate lands in your inbox, every step is tracked, documented and fully compliant."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section">
          <ScrollReveal>
            <ProcessTimeline />
          </ScrollReveal>

          <div className="mt-16 flex justify-center">
            <Button href="/contact" variant="primary" withArrow>
              Book Your First Collection
            </Button>
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-section text-center">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Beyond Booking"
              title="What actually happens to the vape?"
              subtitle="See the full end-to-end journey — from UK collection through export, certified European logistics and specialist recycling in Denmark — on our homepage."
              align="center"
              className="mx-auto"
            />
            <div className="mt-8 flex justify-center">
              <Button href="/#journey" variant="secondary" withArrow>
                See the Full Journey
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
