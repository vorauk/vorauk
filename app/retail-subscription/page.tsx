import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingCard } from "@/components/ui/PricingCard";
import { GreenWingsLogo } from "@/components/graphics/GreenWingsLogo";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { pricingTiers } from "@/lib/data/pricing";

export const metadata: Metadata = {
  title: "Retail Subscription",
  description:
    "A monthly compliance membership for retailers — unlimited scheduled collections, compliance documentation, certificates and digital reporting.",
};

export default function RetailSubscriptionPage() {
  return (
    <>
      <PageShell
        eyebrow="Retail Subscription"
        title="A monthly compliance membership, built for retail"
        subtitle="One simple monthly plan covers scheduled collections, compliance documentation, certificates and digital reporting — with nationwide support and a dedicated account manager as you grow."
      />

      <section className="border-b border-white/10 bg-navy-900 py-8">
        <div className="container-section flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:text-left">
          <GreenWingsLogo />
          <p className="max-w-md text-sm text-navy-200">
            Every subscription includes a{" "}
            <Link href="/services/retail-collection" className="text-green-400 underline">
              Green Wings
            </Link>{" "}
            branded in-store collection unit — VORA&apos;s retailer take-back scheme.
          </p>
        </div>
      </section>

      <section className="section-y bg-navy-950">
        <div className="container-section">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Plans"
              title="Choose the plan that fits your estate"
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier, i) => (
              <ScrollReveal key={tier.name} delay={i * 0.08}>
                <PricingCard tier={tier} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-navy-300">
              All plans include compliance documentation, collection
              certificates and full digital reporting through the VORA
              platform. Need a custom collection frequency or multi-brand
              programme?{" "}
              <a href="/contact" className="text-green-400 underline">
                Talk to our team
              </a>
              .
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
