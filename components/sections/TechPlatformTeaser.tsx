import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { DashboardMockup } from "@/components/graphics/DashboardMockup";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { MonitorIcon, CameraIcon, DocumentIcon } from "@/components/graphics/IconSet";

const features = [
  { icon: MonitorIcon, label: "Live collection tracking" },
  { icon: CameraIcon, label: "Photo proof on every collection" },
  { icon: DocumentIcon, label: "Digital paperwork & certificates" },
];

export function TechPlatformTeaser() {
  return (
    <section className="section-y bg-navy-950">
      <div className="container-section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <ScrollReveal>
          <DashboardMockup />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <SectionHeading
            eyebrow="The VORA Platform"
            title="Built like a technology company, not a waste company"
            subtitle="Every collection is tracked, photographed and documented through the VORA platform — giving retailers, manufacturers and environmental partners full visibility and compliance-ready reporting in real time."
          />
          <div className="mt-8 space-y-4">
            {features.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-green-400">
                  <f.icon className="h-4.5 w-4.5" />
                </div>
                <p className="text-sm text-navy-100">{f.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/technology" variant="secondary" withArrow>
              Explore the Platform
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
