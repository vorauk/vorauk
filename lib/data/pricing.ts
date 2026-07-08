export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Essential",
    price: "£149",
    period: "/month",
    description: "For single or small independent retail sites.",
    features: [
      "Monthly scheduled collection",
      "Compliance documentation",
      "Digital reporting",
      "Collection certificates",
      "Standard support",
    ],
    ctaLabel: "Get Started",
  },
  {
    name: "Professional",
    price: "£349",
    period: "/month",
    description: "For multi-site retailers needing more frequent collections.",
    features: [
      "Fortnightly scheduled collections",
      "Everything in Essential",
      "Dedicated account manager",
      "Priority on-demand collections",
      "Nationwide support",
    ],
    highlighted: true,
    ctaLabel: "Get Started",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For national retail chains and multi-site programmes.",
    features: [
      "Weekly or custom-frequency collections",
      "Everything in Professional",
      "Multi-site programme management",
      "Custom reporting & KPIs",
      "National rollout support",
    ],
    ctaLabel: "Talk to Sales",
  },
];
