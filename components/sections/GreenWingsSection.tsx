import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GreenWingsLogo } from "@/components/graphics/GreenWingsLogo";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CheckIcon } from "@/components/graphics/IconSet";

const features = [
  "Branded in-store collection unit, ready to place at the counter",
  "Secure, sealed window — staff never handle used units directly",
  "Simple swap-and-go process on every scheduled visit",
  "Every unit linked to a digital collection & compliance record",
];

export function GreenWingsSection() {
  return (
    <section className="section-y bg-navy-900">
      <div className="container-section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <ScrollReveal className="order-2 lg:order-1">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40">
            <Image
              src="/images/green-wings-bin.png"
              alt="A courier carrying a Green Wings branded vape collection unit"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/5 to-transparent" />
            <p className="absolute bottom-5 left-5 font-display text-sm font-semibold text-white">
              The Green Wings collection unit
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="order-1 lg:order-2">
          <GreenWingsLogo />
          <SectionHeading
            eyebrow="Our Retailer Programme"
            title="Retail collection is delivered through Green Wings"
            subtitle="Green Wings is VORA's dedicated retailer take-back scheme — a branded in-store collection unit that gives customers a simple, recognisable way to return used disposable vapes, backed by the same compliance and reporting standard as every VORA collection."
            className="mt-6"
          />
          <ul className="mt-8 space-y-4">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-400/20 text-green-400">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-navy-100">{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/retail-subscription" variant="primary" withArrow>
              View Retail Subscription
            </Button>
            <Button href="/contact" variant="secondary">
              Request a Unit
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
