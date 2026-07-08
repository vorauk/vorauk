import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CheckIcon } from "@/components/graphics/IconSet";
import { GreenWingsSection } from "@/components/sections/GreenWingsSection";
import { services, getServiceBySlug } from "@/lib/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageShell eyebrow="Services" title={service.title} subtitle={service.summary} />

      <section className="section-y bg-navy-950">
        <div className="container-section grid grid-cols-1 gap-14 lg:grid-cols-2">
          <ScrollReveal>
            <SectionHeading eyebrow="Overview" title="How it works" />
            <p className="mt-6 text-lg leading-relaxed text-navy-100">
              {service.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {service.audiences.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-navy-100"
                >
                  {a}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/contact" variant="primary" withArrow>
                Enquire About This Service
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <GlassCard>
              <p className="font-display text-lg font-semibold text-white">
                What&apos;s included
              </p>
              <ul className="mt-5 space-y-4">
                {service.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-400/20 text-green-400">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm text-navy-100">{c}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      {service.slug === "retail-collection" && <GreenWingsSection />}
    </>
  );
}
