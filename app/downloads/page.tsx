import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DownloadCard } from "@/components/ui/DownloadCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { getDownloadsByCategory } from "@/lib/data/downloads";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Company brochure, partnership brochure, licences, policies and guides — the VORA download centre.",
};

const brochures = getDownloadsByCategory("brochure");
const compliance = getDownloadsByCategory("compliance");

export default function DownloadsPage() {
  return (
    <>
      <PageShell
        eyebrow="Download Centre"
        title="Brochures, licences and policy documents"
        subtitle="Everything you need to evaluate VORA as a collection partner — company information, partnership details and full compliance documentation."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading eyebrow="Brochures & Guides" title="Company information" />
          </ScrollReveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brochures.map((doc, i) => (
              <ScrollReveal key={doc.slug} delay={i * 0.04}>
                <DownloadCard doc={doc} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading eyebrow="Compliance" title="Licences & policy documents" />
          </ScrollReveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {compliance.map((doc, i) => (
              <ScrollReveal key={doc.slug} delay={i * 0.04}>
                <DownloadCard doc={doc} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
