import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const panels = [
  {
    src: "/images/vora-fleet-van.png",
    alt: "A VORA liveried collection vehicle outside a depot",
    title: "Our Fleet",
    desc: "A dedicated, branded collection fleet on the road nationwide.",
  },
  {
    src: "/images/vora-warehouse.png",
    alt: "Inside a VORA consolidation warehouse with palletised collection crates",
    title: "Our Facilities",
    desc: "Purpose-built consolidation sites ahead of approved recycling partners.",
  },
];

export function OperationsShowcase() {
  return (
    <section className="section-y border-y border-white/10 bg-navy-950">
      <div className="container-section">
        <ScrollReveal>
          <SectionHeading
            eyebrow="On The Ground"
            title="Real infrastructure, running nationwide"
            align="center"
            className="mx-auto"
          />
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {panels.map((panel, i) => (
            <ScrollReveal key={panel.title} delay={i * 0.1}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/10">
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  width={1200}
                  height={800}
                  className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[380px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-display text-lg font-semibold text-white">
                    {panel.title}
                  </p>
                  <p className="mt-1 text-sm text-navy-100">{panel.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
