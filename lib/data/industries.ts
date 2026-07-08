import type { IconKey } from "@/lib/data/services";

export interface Industry {
  slug: string;
  title: string;
  icon: IconKey;
  summary: string;
  intro: string;
  points: string[];
  ctaHref?: string;
  ctaLabel?: string;
}

export const industries: Industry[] = [
  {
    slug: "retailers",
    title: "Retailers",
    icon: "storefront",
    summary:
      "Compliant, hassle-free vape take-back collections for convenience stores, vape shops and supermarkets.",
    intro:
      "Retailers are on the frontline of vape waste. VORA gives you scheduled or on-demand collections, full compliance documentation and digital records — without disrupting your day-to-day operations.",
    points: [
      "Scheduled or on-demand collections",
      "Compliance documentation & certificates",
      "Digital records for every visit",
      "Nationwide retail network support",
    ],
    ctaHref: "/retail-subscription",
    ctaLabel: "View Retail Subscription",
  },
  {
    slug: "manufacturers",
    title: "Manufacturers",
    icon: "shield",
    summary:
      "National take-back schemes, recall support and reverse logistics for vape manufacturers and brand owners.",
    intro:
      "VORA partners with manufacturers to manage the full lifecycle of product returns — from retail take-back schemes to national recalls — with sustainability reporting built in.",
    points: [
      "Retail take-back schemes",
      "National collection programmes",
      "Product recall support",
      "Sustainability reporting",
    ],
    ctaHref: "/services/manufacturer-services",
    ctaLabel: "View Manufacturer Services",
  },
  {
    slug: "wholesalers",
    title: "Wholesalers",
    icon: "building",
    summary:
      "Fast, compliant collection of damaged, returned and obsolete stock from wholesale operations.",
    intro:
      "We help wholesalers and distributors clear damaged stock, returns and end-of-line inventory quickly — freeing up warehouse space while staying fully compliant.",
    points: [
      "Damaged & returned stock collection",
      "End-of-line inventory clearance",
      "Obsolete product removal",
      "Full documentation",
    ],
    ctaHref: "/services/wholesaler-services",
    ctaLabel: "View Wholesaler Services",
  },
  {
    slug: "environmental-companies",
    title: "Environmental Companies",
    icon: "recycle",
    summary:
      "White-label vape collection infrastructure for environmental service providers.",
    intro:
      "VORA becomes your specialist vape collection arm — nationwide field operations, customer onboarding and compliance reporting delivered under your brand.",
    points: [
      "White-label operation",
      "Nationwide field network",
      "Digital CRM access",
      "Collection audits",
    ],
    ctaHref: "/environmental-partnerships",
    ctaLabel: "Explore Environmental Partnerships",
  },
  {
    slug: "compliance-schemes",
    title: "Compliance Schemes",
    icon: "shield",
    summary:
      "A specialist collection partner for producer compliance schemes managing vape waste obligations.",
    intro:
      "VORA supports compliance schemes with the nationwide collection infrastructure and reporting needed to meet extended producer responsibility obligations for vape waste.",
    points: [
      "Nationwide collection network",
      "Producer responsibility reporting",
      "Full traceability",
      "Scheme member onboarding support",
    ],
    ctaHref: "/compliance",
    ctaLabel: "View Compliance",
  },
  {
    slug: "local-authorities",
    title: "Local Authorities",
    icon: "building",
    summary:
      "Nationwide vape collection support for council-run recycling centres and public sites.",
    intro:
      "VORA works with local authorities to provide compliant vape waste collection at recycling centres, civic amenity sites and public buildings.",
    points: [
      "Recycling centre collections",
      "Public site collections",
      "Compliance documentation",
      "Community reporting",
    ],
    ctaHref: "/services/commercial-collections",
    ctaLabel: "View Commercial Collections",
  },
  {
    slug: "universities",
    title: "Universities",
    icon: "building",
    summary:
      "Campus-wide vape waste collection for universities and student accommodation providers.",
    intro:
      "From student unions to halls of residence, VORA provides consistent, compliant collection across multi-site university campuses.",
    points: [
      "Multi-site campus collections",
      "Student union & halls coverage",
      "Scheduled collection programmes",
      "Sustainability reporting",
    ],
    ctaHref: "/services/commercial-collections",
    ctaLabel: "View Commercial Collections",
  },
  {
    slug: "commercial-businesses",
    title: "Commercial Businesses",
    icon: "building",
    summary:
      "Flexible collection solutions for offices, hospitality venues and commercial premises.",
    intro:
      "VORA provides tailored commercial collection solutions for offices, warehouses, distribution centres and hospitality venues nationwide.",
    points: [
      "Offices & workplaces",
      "Hospitality venues",
      "Warehouses & distribution centres",
      "Flexible scheduling",
    ],
    ctaHref: "/services/commercial-collections",
    ctaLabel: "View Commercial Collections",
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((i) => i.slug === slug);
}
