import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Retail collection, manufacturer services, wholesaler services, commercial collections, reverse logistics and product recall support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageShell
        eyebrow="Services"
        title="Specialist collection services for every part of the supply chain"
        subtitle="Whichever part of the vape supply chain you sit in, VORA has a dedicated service built around your compliance and operational needs."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      </section>
    </>
  );
}
