import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { StatBand } from "@/components/ui/StatBand";
import { UKCoverageMap } from "@/components/graphics/UKCoverageMap";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CalendarIcon, ClockIcon, GlobeIcon, ChartIcon } from "@/components/graphics/IconSet";

export const metadata: Metadata = {
  title: "Nationwide Coverage",
  description:
    "VORA operates nationwide throughout England, Scotland, Wales and Northern Ireland, with scheduled collections, rapid response and flexible scheduling.",
};

const features = [
  { icon: CalendarIcon, title: "Scheduled Collections", desc: "Regular, planned collections that fit your operational calendar." },
  { icon: ClockIcon, title: "Rapid Response", desc: "Priority collections when you need them, wherever you are." },
  { icon: GlobeIcon, title: "National Coverage", desc: "A single point of contact for collections across all four nations." },
  { icon: ChartIcon, title: "Flexible Scheduling", desc: "Scale collection frequency up or down as your needs change." },
];

const nations = [
  { name: "England", desc: "Full coverage across every region, from the South West to the North East." },
  { name: "Scotland", desc: "Central belt, Highlands & islands collection routes." },
  { name: "Wales", desc: "North and South Wales collection routes." },
  { name: "Northern Ireland", desc: "Belfast and nationwide Northern Ireland coverage." },
];

export default function CoveragePage() {
  return (
    <>
      <PageShell
        eyebrow="Nationwide Coverage"
        title="We operate nationwide throughout England, Scotland, Wales and Northern Ireland"
        subtitle="A dedicated field network gives VORA the reach to serve single retailers and multi-site national programmes alike, with the same compliance standard everywhere."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <UKCoverageMap className="mx-auto max-w-lg" />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionHeading eyebrow="Region by Region" title="Coverage across all four nations" />
            <div className="mt-8 space-y-5">
              {nations.map((n) => (
                <div key={n.name} className="border-b border-white/10 pb-5 last:border-0">
                  <p className="font-display text-base font-semibold text-white">
                    {n.name}
                  </p>
                  <p className="mt-1 text-sm text-navy-200">{n.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <StatBand />

      <section className="border-y border-white/10 bg-navy-950">
        <div className="relative h-[320px] w-full overflow-hidden md:h-[420px]">
          <Image
            src="/images/vora-fleet-van.png"
            alt="A VORA liveried collection vehicle outside a depot, ready for nationwide collections"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
          <div className="container-section absolute bottom-0 left-1/2 -translate-x-1/2 pb-8">
            <p className="font-display text-lg font-semibold text-white md:text-xl">
              Our branded fleet, on the road across all four nations
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              eyebrow="How We Cover The UK"
              title="Built for national scale"
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.05}>
                <GlassCard className="h-full text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-green text-navy-950">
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

      <section className="section-y bg-navy-950 text-center">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              title="Ready to book a collection anywhere in the UK?"
              align="center"
              className="mx-auto"
            />
            <div className="mt-8 flex justify-center">
              <Button href="/contact" variant="primary" withArrow>
                Book a Collection
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
