export type IconKey =
  | "storefront"
  | "building"
  | "truck"
  | "recycle"
  | "shield"
  | "warehouse";

export interface Service {
  slug: string;
  title: string;
  summary: string;
  icon: IconKey;
  intro: string;
  capabilities: string[];
  audiences: string[];
}

export const services: Service[] = [
  {
    slug: "retail-collection",
    title: "Retail Collection",
    icon: "storefront",
    summary:
      "Scheduled and on-demand collection of used disposable vapes from stores across the UK.",
    intro:
      "VORA collects used disposable vapes directly from the retail frontline — convenience stores, vape stores, supermarkets, petrol stations and independent retailers — with fully documented, compliant collections every time.",
    capabilities: [
      "Scheduled collections",
      "On-demand collections",
      "Compliance documentation",
      "Digital records",
      "Collection certificates",
    ],
    audiences: [
      "Convenience stores",
      "Vape stores",
      "Supermarkets",
      "Petrol stations",
      "Independent retailers",
    ],
  },
  {
    slug: "manufacturer-services",
    title: "Manufacturer Services",
    icon: "shield",
    summary:
      "Retail take-back schemes, national collection programmes and recall support for vape manufacturers.",
    intro:
      "Designed for vape manufacturers who need a specialist partner to manage the full lifecycle of product returns, take-back schemes and compliance reporting across the retail supply chain.",
    capabilities: [
      "Retail take-back schemes",
      "National collection programmes",
      "Reverse logistics",
      "Product recalls",
      "Overstock collections",
      "Compliance support",
      "Sustainability reporting",
    ],
    audiences: ["Manufacturers", "Brand owners", "Importers"],
  },
  {
    slug: "wholesaler-services",
    title: "Wholesaler Services",
    icon: "building",
    summary:
      "Collection of damaged, returned and obsolete stock direct from wholesale operations.",
    intro:
      "VORA works with wholesalers and distributors to clear damaged stock, returns, unsold products, end-of-line inventory and obsolete products — quickly, compliantly and with full documentation.",
    capabilities: [
      "Damaged stock collection",
      "Returns processing",
      "Unsold product collection",
      "End-of-line inventory clearance",
      "Obsolete product removal",
    ],
    audiences: ["Wholesalers", "Distributors"],
  },
  {
    slug: "commercial-collections",
    title: "Commercial Collections",
    icon: "building",
    summary:
      "Flexible collection solutions for offices, universities, hospitals and public sector sites.",
    intro:
      "From single-site offices to multi-campus universities and hospital trusts, VORA provides tailored commercial collection solutions with the same nationwide reliability and compliance standard.",
    capabilities: [
      "Offices",
      "Universities",
      "Hospitals",
      "Warehouses",
      "Distribution centres",
      "Hospitality",
      "Public sector",
    ],
    audiences: [
      "Offices",
      "Universities",
      "Hospitals",
      "Warehouses & distribution centres",
      "Hospitality",
      "Public sector",
    ],
  },
  {
    slug: "reverse-logistics",
    title: "Reverse Logistics",
    icon: "truck",
    summary:
      "End-to-end reverse logistics for products returning from the retail supply chain.",
    intro:
      "VORA manages reverse logistics for products returning from the retail supply chain — from initial collection through consolidation, secure transport and final delivery to an approved recycling partner.",
    capabilities: [
      "Product returns",
      "Retail collections",
      "Consolidation",
      "Transportation",
      "Secure handling",
      "Delivery to approved recycling partners",
    ],
    audiences: ["Manufacturers", "Wholesalers", "Environmental companies"],
  },
  {
    slug: "product-recall-support",
    title: "Product Recall Support",
    icon: "recycle",
    summary:
      "National recall collection services with full chain of custody for manufacturers, distributors and importers.",
    intro:
      "When a recall happens, speed and traceability matter. VORA provides national recall collection services with rigorous chain of custody, secure transport and transparent reporting throughout.",
    capabilities: [
      "Collection scheduling",
      "Chain of custody",
      "Secure transport",
      "Reporting",
      "Customer communication",
      "Compliance",
    ],
    audiences: ["Manufacturers", "Distributors", "Importers"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
