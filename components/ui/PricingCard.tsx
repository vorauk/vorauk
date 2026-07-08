import { CheckIcon } from "@/components/graphics/IconSet";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { PricingTier } from "@/lib/data/pricing";

export function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-2xl p-8",
        tier.highlighted
          ? "glass-card border-green-400/40"
          : "border border-white/10 bg-white/[0.02]",
      )}
    >
      {tier.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-green px-4 py-1 text-xs font-semibold text-navy-950">
          Most Popular
        </span>
      )}
      <p className="font-display text-lg font-semibold text-white">
        {tier.name}
      </p>
      <p className="mt-2 text-sm text-navy-200">{tier.description}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold text-white">
          {tier.price}
        </span>
        {tier.period && (
          <span className="text-sm text-navy-300">{tier.period}</span>
        )}
      </div>

      <ul className="mt-8 flex-1 space-y-4">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-400/20 text-green-400">
              <CheckIcon className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm text-navy-100">{f}</span>
          </li>
        ))}
      </ul>

      <Button
        href="/contact"
        variant={tier.highlighted ? "primary" : "secondary"}
        withArrow
        className="mt-8 w-full"
      >
        {tier.ctaLabel}
      </Button>
    </div>
  );
}
