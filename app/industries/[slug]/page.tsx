import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CheckIcon } from "@/components/graphics/IconSet";
import { industries, getIndustryBySlug } from "@/lib/data/industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return { title: industry.title, description: industry.summary };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <>
      <PageShell
        eyebrow="Industries We Serve"
        title={industry.title}
        subtitle={industry.summary}
      />

      <section className="section-y bg-navy-950">
        <div className="container-section grid grid-cols-1 gap-14 lg:grid-cols-2">
          <ScrollReveal>
            <SectionHeading eyebrow="Overview" title="How VORA helps" />
            <p className="mt-6 text-lg leading-relaxed text-navy-100">
              {industry.intro}
            </p>
            {industry.ctaHref && (
              <div className="mt-8">
                <Button href={industry.ctaHref} variant="primary" withArrow>
                  {industry.ctaLabel}
                </Button>
              </div>
            )}
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <GlassCard>
              <p className="font-display text-lg font-semibold text-white">
                Key capabilities
              </p>
              <ul className="mt-5 space-y-4">
                {industry.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-400/20 text-green-400">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm text-navy-100">{point}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
