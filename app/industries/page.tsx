import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { industries } from "@/lib/data/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "VORA serves retailers, manufacturers, wholesalers, environmental companies, compliance schemes, local authorities, universities and commercial businesses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageShell
        eyebrow="Industries We Serve"
        title="Specialist vape collection for every industry"
        subtitle="From retail shop floors to national compliance schemes, VORA tailors its collection infrastructure to the specific needs of every sector we serve."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, i) => (
            <ScrollReveal key={industry.slug} delay={i * 0.05}>
              <ServiceCard
                title={industry.title}
                summary={industry.summary}
                icon={industry.icon}
                href={`/industries/${industry.slug}`}
              />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
