import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { DownloadCard } from "@/components/ui/DownloadCard";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ShieldCheckIcon } from "@/components/graphics/IconSet";
import { getDownloadsByCategory } from "@/lib/data/downloads";

export const metadata: Metadata = {
  title: "Compliance",
  description:
    "Waste Carrier Licence, ADR Transport, Duty of Care, full traceability and digital reporting — VORA's complete compliance framework.",
};

const credentials = [
  { title: "Waste Carrier Licence", desc: "Registered upper-tier waste carrier licence for controlled waste across the UK." },
  { title: "ADR Transport", desc: "Compliant transport of dangerous goods, covering the lithium battery content of vapes." },
  { title: "Duty of Care", desc: "A formal duty of care statement tracking responsibility from collection to disposal." },
  { title: "Waste Transfer Notes", desc: "A signed waste transfer note issued for every single collection." },
  { title: "Full Traceability", desc: "Every item logged and traceable from collection to approved recycling partner." },
  { title: "Digital Reporting", desc: "Compliance documentation available digitally through the VORA platform." },
  { title: "Environmental Policy", desc: "A formal policy governing how VORA and its partner network minimise impact." },
  { title: "Health & Safety", desc: "Rigorous standards protecting field teams and client staff on every visit." },
  { title: "Risk Assessments", desc: "Site-specific and generic risk assessments carried out and available on request." },
  { title: "GDPR", desc: "Customer and partner data handled in line with UK GDPR requirements." },
  { title: "Insurance", desc: "Full public liability, employer's liability and goods-in-transit insurance." },
];

const complianceDocs = getDownloadsByCategory("compliance");

export default function CompliancePage() {
  return (
    <>
      <PageShell
        eyebrow="Compliance"
        title="A complete compliance framework, built in from day one"
        subtitle="Every VORA collection is backed by full licensing, insurance, documentation and digital traceability — so you never have to worry about audit readiness."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading eyebrow="Our Credentials" title="What we cover" />
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {credentials.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.03}>
                <GlassCard className="h-full">
                  <ShieldCheckIcon className="h-6 w-6 text-green-400" />
                  <p className="mt-4 font-display text-base font-semibold text-white">
                    {c.title}
                  </p>
                  <p className="mt-2 text-sm text-navy-200">{c.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-section grid grid-cols-1 gap-14 lg:grid-cols-2">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Downloads"
              title="Compliance documents"
              subtitle="Download our licences, policies and certificates directly."
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {complianceDocs.map((doc) => (
                <DownloadCard key={doc.slug} doc={doc} />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <SectionHeading eyebrow="In Detail" title="How each area works" />
            <div className="mt-6">
              {credentials.map((c) => (
                <AccordionItem key={c.title} title={c.title}>
                  {c.desc}
                </AccordionItem>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
