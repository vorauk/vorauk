import type { NavEntry } from "@/lib/types";

export const primaryNav: NavEntry[] = [
  {
    label: "Services",
    href: "/services",
    items: [
      { label: "Retail Collection", href: "/services/retail-collection", description: "Scheduled & on-demand collections from stores" },
      { label: "Manufacturer Services", href: "/services/manufacturer-services", description: "Take-back schemes, recalls, reverse logistics" },
      { label: "Wholesaler Services", href: "/services/wholesaler-services", description: "Damaged, returned & obsolete stock collection" },
      { label: "Commercial Collections", href: "/services/commercial-collections", description: "Offices, universities, hospitals & more" },
      { label: "Reverse Logistics", href: "/services/reverse-logistics", description: "Consolidation, transport & secure handling" },
      { label: "Product Recall Support", href: "/services/product-recall-support", description: "National recall collection & chain of custody" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    items: [
      { label: "Retailers", href: "/industries/retailers" },
      { label: "Manufacturers", href: "/industries/manufacturers" },
      { label: "Wholesalers", href: "/industries/wholesalers" },
      { label: "Environmental Companies", href: "/industries/environmental-companies" },
      { label: "Compliance Schemes", href: "/industries/compliance-schemes" },
      { label: "Local Authorities", href: "/industries/local-authorities" },
      { label: "Universities", href: "/industries/universities" },
      { label: "Commercial Businesses", href: "/industries/commercial-businesses" },
    ],
  },
  { label: "Environmental Partners", href: "/environmental-partnerships" },
  { label: "Technology", href: "/technology" },
  { label: "Compliance", href: "/compliance" },
  { label: "Coverage", href: "/coverage" },
  {
    label: "Resources",
    href: "/why-vora",
    items: [
      { label: "Why VORA", href: "/why-vora", description: "How we compare to traditional waste companies" },
      { label: "Our Process", href: "/process", description: "The six-stage collection journey" },
      { label: "Retail Subscription", href: "/retail-subscription", description: "Monthly compliance membership plans" },
      { label: "Downloads", href: "/downloads", description: "Brochures, licences & policy documents" },
    ],
  },
];

export const footerNav = {
  services: primaryNav.find((n) => n.label === "Services") as Extract<
    NavEntry,
    { items: unknown }
  >,
  industries: primaryNav.find((n) => n.label === "Industries") as Extract<
    NavEntry,
    { items: unknown }
  >,
  company: [
    { label: "Environmental Partners", href: "/environmental-partnerships" },
    { label: "Technology Platform", href: "/technology" },
    { label: "Compliance", href: "/compliance" },
    { label: "Nationwide Coverage", href: "/coverage" },
    { label: "Our Process", href: "/process" },
    { label: "Why VORA", href: "/why-vora" },
  ],
  resources: [
    { label: "Retail Subscription", href: "/retail-subscription" },
    { label: "Downloads", href: "/downloads" },
    { label: "Contact", href: "/contact" },
  ],
};
