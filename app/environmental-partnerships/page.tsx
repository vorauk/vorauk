import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { StatBand } from "@/components/ui/StatBand";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ArrowRightIcon } from "@/components/graphics/IconSet";
import {
  ShieldCheckIcon,
  GlobeIcon,
  StorefrontIcon,
  BuildingIcon,
  TruckIcon,
  DocumentIcon,
  CalendarIcon,
  ChartIcon,
  MonitorIcon,
  CameraIcon,
  RecycleIcon,
  ClockIcon,
} from "@/components/graphics/IconSet";

export const metadata: Metadata = {
  title: "Environmental Partnerships",
  description:
    "VORA becomes the specialist vape collection arm for environmental service providers — white-label operations, nationwide collections and full compliance reporting.",
};

const offerings = [
  { icon: ShieldCheckIcon, title: "White-Label Operation", desc: "Delivered under your brand, fully integrated into your service offering." },
  { icon: GlobeIcon, title: "Nationwide Collections", desc: "A field network covering England, Scotland, Wales & Northern Ireland." },
  { icon: StorefrontIcon, title: "Customer Onboarding", desc: "We onboard your retail and commercial customers directly." },
  { icon: BuildingIcon, title: "Retail Engagement", desc: "Direct engagement with retail sites on your behalf." },
  { icon: TruckIcon, title: "Reverse Logistics", desc: "Consolidation, transport and handling to approved recycling partners." },
  { icon: DocumentIcon, title: "Compliance Reporting", desc: "Full compliance documentation, delivered digitally." },
  { icon: CalendarIcon, title: "Collection Scheduling", desc: "Scheduled and on-demand collections, managed end to end." },
  { icon: ChartIcon, title: "National Rollout Programmes", desc: "Structured rollout across new regions and customer bases." },
  { icon: MonitorIcon, title: "Digital CRM Access", desc: "Full visibility of every customer and collection in one system." },
  { icon: CameraIcon, title: "Photo Proof", desc: "Photographic evidence attached to every single collection." },
  { icon: RecycleIcon, title: "Waste Documentation", desc: "Complete waste transfer and traceability documentation." },
  { icon: ClockIcon, title: "Collection Audits", desc: "Regular audits to maintain service quality and compliance." },
];

const steps = [
  { title: "Your Brand", desc: "You retain the customer relationship and commercial terms." },
  { title: "VORA Infrastructure", desc: "We deliver the field operations, compliance and reporting." },
  { title: "Your Customer", desc: "A seamless, fully compliant collection experience." },
];

export default function EnvironmentalPartnershipsPage() {
  return (
    <>
      <PageShell
        eyebrow="For Environmental Companies"
        title="Powering Environmental Companies With Specialist Vape Collection Infrastructure"
        subtitle="VORA becomes the specialist vape collection arm for environmental service providers — giving you nationwide reach and deep category expertise without building it yourself."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Seamless Integration"
              title="Integrate VORA into your existing service offering"
              subtitle="Whether you're a national environmental services provider or a regional waste management company, VORA plugs directly into your existing operation — so vape collection becomes another line on your service sheet, not a new business unit to build."
            />
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {steps.map((step, i) => (
              <div key={step.title} className="contents">
                <ScrollReveal delay={i * 0.1}>
                  <GlassCard className="text-center">
                    <p className="font-display text-lg font-semibold text-white">
                      {step.title}
                    </p>
                    <p className="mt-2 text-sm text-navy-200">{step.desc}</p>
                  </GlassCard>
                </ScrollReveal>
                {i < steps.length - 1 && (
                  <ArrowRightIcon className="mx-auto hidden h-6 w-6 rotate-90 text-green-400 md:block md:rotate-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-navy-900">
        <div className="relative h-[320px] w-full overflow-hidden md:h-[420px]">
          <Image
            src="/images/vora-warehouse.png"
            alt="VORA consolidation warehouse with palletised collection crates ready for approved recycling partners"
            fill
            className="object-cover"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
          <div className="container-section absolute bottom-0 left-1/2 -translate-x-1/2 pb-8">
            <p className="font-display text-lg font-semibold text-white md:text-xl">
              Existing consolidation infrastructure, ready to plug into your network
            </p>
          </div>
        </div>
      </section>

      <StatBand
        stats={[
          { value: "White-label", label: "Delivered under your brand, end to end" },
          { value: "4/4", label: "Nations covered nationwide" },
          { value: "100%", label: "Digitally reported & fully traceable" },
          { value: "1", label: "Single specialist partner, zero build cost" },
        ]}
      />

      <section className="section-y bg-navy-900">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What We Offer"
              title="A complete collection infrastructure, ready to deploy"
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o, i) => (
              <ScrollReveal key={o.title} delay={i * 0.03}>
                <GlassCard className="h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-green text-navy-950">
                    <o.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-display text-base font-semibold text-white">
                    {o.title}
                  </p>
                  <p className="mt-2 text-sm text-navy-200">{o.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-950">
        <div className="container-section text-center">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Partner With Us"
              title="Ready to extend your service offering?"
              subtitle="Talk to us about becoming a VORA environmental partner."
              align="center"
              className="mx-auto"
            />
            <div className="mt-8 flex justify-center">
              <Button href="/contact" variant="primary" withArrow>
                Start a Partnership Enquiry
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
