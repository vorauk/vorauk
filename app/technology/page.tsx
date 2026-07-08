import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { DashboardMockup } from "@/components/graphics/DashboardMockup";
import { StatBand } from "@/components/ui/StatBand";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  MapPinIcon,
  CalendarIcon,
  MonitorIcon,
  CameraIcon,
  ClockIcon,
  DocumentIcon,
  ChartIcon,
  ShieldCheckIcon,
  RecycleIcon,
} from "@/components/graphics/IconSet";

export const metadata: Metadata = {
  title: "Technology Platform",
  description:
    "Live collection tracking, digital paperwork, compliance dashboards and KPI reporting — the VORA platform.",
};

const features = [
  { icon: MapPinIcon, title: "Live Collection Tracking", desc: "Track every vehicle and collection in real time." },
  { icon: CalendarIcon, title: "Collection Scheduling", desc: "Book scheduled or on-demand collections in seconds." },
  { icon: MonitorIcon, title: "Customer Portal", desc: "A dedicated portal for retailers, manufacturers and partners." },
  { icon: CameraIcon, title: "Photo Proof", desc: "Photographic evidence attached to every collection." },
  { icon: ClockIcon, title: "Collection History", desc: "A full, searchable history of every collection made." },
  { icon: DocumentIcon, title: "Digital Paperwork", desc: "Waste transfer notes and documentation, fully digital." },
  { icon: ChartIcon, title: "Waste Reporting", desc: "Detailed reporting on volumes, sites and trends." },
  { icon: ShieldCheckIcon, title: "Compliance Dashboard", desc: "A single view of licences, policies and audit status." },
  { icon: RecycleIcon, title: "Collection Certificates", desc: "Certificates generated automatically for every collection." },
  { icon: ChartIcon, title: "KPI Reporting", desc: "Performance reporting against your agreed service levels." },
];

export default function TechnologyPage() {
  return (
    <>
      <PageShell
        eyebrow="The VORA Platform"
        title="A technology platform built for total visibility"
        subtitle="VORA is built like a technology company — every collection, document and compliance record lives in one connected platform, accessible whenever you need it."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <DashboardMockup />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionHeading
              eyebrow="Live Right Now"
              title="See every collection, in real time"
              subtitle="From the moment a collection is booked to the moment a certificate is issued, the VORA platform gives you complete visibility — no phone calls, no chasing paperwork."
            />
            <div className="mt-8">
              <Button href="/contact" variant="primary" withArrow>
                Request Platform Access
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <StatBand
        stats={[
          { value: "10+", label: "Platform features covering the full collection lifecycle" },
          { value: "100%", label: "Digital paperwork — no lost transfer notes" },
          { value: "24/7", label: "Portal access for customers & partners" },
          { value: "Live", label: "Collection tracking, end to end" },
        ]}
      />

      <section className="section-y bg-navy-950">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Platform Features"
              title="Everything you need, in one place"
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.04}>
                <GlassCard className="h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-green text-navy-950">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-white">
                    {f.title}
                  </p>
                  <p className="mt-2 text-sm text-navy-200">{f.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
