import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { UKCoverageMap } from "@/components/graphics/UKCoverageMap";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ClockIcon, GlobeIcon, CalendarIcon } from "@/components/graphics/IconSet";

const points = [
  { icon: GlobeIcon, label: "National coverage", desc: "England, Scotland, Wales & Northern Ireland" },
  { icon: ClockIcon, label: "Rapid response", desc: "Priority collections when you need them" },
  { icon: CalendarIcon, label: "Flexible scheduling", desc: "Scheduled or on-demand collection slots" },
];

export function CoverageTeaser() {
  return (
    <section className="section-y bg-navy-900">
      <div className="container-section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Nationwide Coverage"
            title="We operate nationwide throughout England, Scotland, Wales and Northern Ireland"
            subtitle="A dedicated field network gives us the reach to serve single retailers and multi-site national programmes alike, with the same compliance standard everywhere."
          />
          <div className="mt-8 space-y-5">
            {points.map((p) => (
              <div key={p.label} className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-white/5 text-green-400">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {p.label}
                  </p>
                  <p className="text-sm text-navy-200">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/coverage" variant="secondary" withArrow>
              Explore Coverage
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <UKCoverageMap className="mx-auto max-w-md" />
        </ScrollReveal>
      </div>
    </section>
  );
}
