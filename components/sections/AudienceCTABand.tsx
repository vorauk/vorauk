import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StorefrontIcon, ShieldCheckIcon, RecycleIcon } from "@/components/graphics/IconSet";

const audiences = [
  {
    icon: StorefrontIcon,
    title: "For Retailers",
    desc: "Compliant take-back and scheduled collections for your stores.",
    href: "/industries/retailers",
    cta: "Retailer Solutions",
  },
  {
    icon: ShieldCheckIcon,
    title: "For Manufacturers & Wholesalers",
    desc: "National take-back, recall and reverse logistics programmes.",
    href: "/industries/manufacturers",
    cta: "Manufacturer Solutions",
  },
  {
    icon: RecycleIcon,
    title: "For Environmental Companies",
    desc: "White-label collection infrastructure to extend your service offering.",
    href: "/environmental-partnerships",
    cta: "Partner With VORA",
  },
];

export function AudienceCTABand() {
  return (
    <section className="section-y bg-navy-900">
      <div className="container-section grid grid-cols-1 gap-6 md:grid-cols-3">
        {audiences.map((a, i) => (
          <ScrollReveal key={a.title} delay={i * 0.08}>
            <GlassCard className="flex h-full flex-col">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-green-400">
                <a.icon className="h-6 w-6" />
              </div>
              <p className="mt-5 font-display text-lg font-semibold text-white">
                {a.title}
              </p>
              <p className="mt-2 flex-1 text-sm text-navy-200">{a.desc}</p>
              <Button href={a.href} variant="secondary" withArrow className="mt-6 w-full">
                {a.cta}
              </Button>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
