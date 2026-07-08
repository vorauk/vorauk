import { services } from "@/lib/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function ServiceOverviewGrid() {
  return (
    <section className="section-y bg-navy-950">
      <div className="container-section">
        <ScrollReveal>
          <SectionHeading
            eyebrow="What We Do"
            title="Specialist collection services for every part of the supply chain"
            subtitle="From single-store retail collections to nationwide manufacturer take-back programmes, VORA is built specifically for vape waste — not general commercial waste."
          />
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ScrollReveal key={service.slug} delay={i * 0.06}>
              <ServiceCard
                title={service.title}
                summary={service.summary}
                icon={service.icon}
                href={`/services/${service.slug}`}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
