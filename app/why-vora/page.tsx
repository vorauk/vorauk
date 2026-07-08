import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ComparisonCard } from "@/components/ui/ComparisonCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ShieldCheckIcon,
  MonitorIcon,
  TruckIcon,
  GlobeIcon,
} from "@/components/graphics/IconSet";

export const metadata: Metadata = {
  title: "Why VORA",
  description:
    "See how VORA compares to a traditional waste company — specialist vape expertise, digital reporting and complete traceability.",
};

const traditional = [
  "General waste collections",
  "Standard paperwork",
  "Generic reporting",
  "No vape-specific expertise",
  "Limited retail experience",
  "Manual, paper-based processes",
];

const vora = [
  "Specialist vape expertise",
  "Retail-focused operations",
  "Digital reporting",
  "Complete traceability",
  "Reverse logistics specialists",
  "Nationwide collection network",
  "Environmental partnerships",
  "Photo proof on every collection",
];

const differentiators = [
  { icon: ShieldCheckIcon, title: "Specialist Compliance", desc: "Built around vape-specific regulation, not generic waste licensing." },
  { icon: MonitorIcon, title: "Technology-First", desc: "A live platform, not a filing cabinet of paperwork." },
  { icon: TruckIcon, title: "Reverse Logistics Expertise", desc: "Purpose-built for products moving back through the supply chain." },
  { icon: GlobeIcon, title: "True Nationwide Reach", desc: "One partner, every nation — England, Scotland, Wales & NI." },
];

export default function WhyVoraPage() {
  return (
    <>
      <PageShell
        eyebrow="Why VORA"
        title="Not just another waste company"
        subtitle="VORA was built specifically around the unique compliance, safety and logistics requirements of vape waste — not adapted from a general waste model."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What Makes Us Different"
              title="Purpose-built for vape waste"
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((d, i) => (
              <ScrollReveal key={d.title} delay={i * 0.06}>
                <GlassCard className="h-full text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-green text-navy-950">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-white">
                    {d.title}
                  </p>
                  <p className="mt-2 text-sm text-navy-200">{d.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-950 text-center">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              title="See the difference for yourself"
              align="center"
              className="mx-auto"
            />
            <div className="mt-8 flex justify-center">
              <Button href="/contact" variant="primary" withArrow>
                Get in Touch
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
