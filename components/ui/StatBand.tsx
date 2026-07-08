import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface Stat {
  value: string;
  label: string;
}

const defaultStats: Stat[] = [
  { value: "4/4", label: "Nations covered — England, Scotland, Wales & NI" },
  { value: "100%", label: "Collections traceable & digitally reported" },
  { value: "24/7", label: "Digital portal access for partners" },
  { value: "0", label: "Compromises on compliance" },
];

export function StatBand({ stats = defaultStats }: { stats?: Stat[] }) {
  return (
    <section className="border-y border-white/10 bg-navy-900">
      <div className="container-section grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 0.05} className="text-center">
            <p className="font-display text-4xl font-bold text-gradient-green md:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-xs leading-snug text-navy-200 md:text-sm">
              {stat.label}
            </p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
