export type DownloadCategory = "brochure" | "compliance";

export interface DownloadDoc {
  slug: string;
  title: string;
  description: string;
  categories: DownloadCategory[];
  size: string;
}

export const downloads: DownloadDoc[] = [
  {
    slug: "company-brochure",
    title: "Company Brochure",
    description: "An overview of VORA's services, coverage and compliance credentials.",
    categories: ["brochure"],
    size: "1.4 MB",
  },
  {
    slug: "partnership-brochure",
    title: "Partnership Brochure",
    description: "How environmental companies can integrate VORA as a white-label collection partner.",
    categories: ["brochure"],
    size: "1.1 MB",
  },
  {
    slug: "collection-guide",
    title: "Collection Guide",
    description: "A step-by-step guide to booking, scheduling and preparing for a VORA collection.",
    categories: ["brochure"],
    size: "820 KB",
  },
  {
    slug: "waste-carrier-licence",
    title: "Waste Carrier Licence",
    description: "VORA's registered waste carrier licence for the transport of controlled waste.",
    categories: ["compliance", "brochure"],
    size: "410 KB",
  },
  {
    slug: "adr-transport-certificate",
    title: "ADR Transport Certificate",
    description: "Certification for the compliant transport of dangerous goods by road.",
    categories: ["compliance"],
    size: "390 KB",
  },
  {
    slug: "duty-of-care-statement",
    title: "Duty of Care Statement",
    description: "Our statement of duty of care covering the handling and transfer of waste.",
    categories: ["compliance", "brochure"],
    size: "310 KB",
  },
  {
    slug: "waste-transfer-notes-guide",
    title: "Waste Transfer Notes",
    description: "How VORA issues and manages waste transfer notes for every collection.",
    categories: ["compliance"],
    size: "280 KB",
  },
  {
    slug: "traceability-reporting-overview",
    title: "Traceability & Digital Reporting",
    description: "An overview of how every collection is tracked, reported and made fully traceable.",
    categories: ["compliance"],
    size: "540 KB",
  },
  {
    slug: "environmental-policy",
    title: "Environmental Policy",
    description: "VORA's environmental policy governing our operations and partner network.",
    categories: ["compliance", "brochure"],
    size: "300 KB",
  },
  {
    slug: "health-safety-policy",
    title: "Health & Safety Policy",
    description: "Our health and safety policy for field collections and site visits.",
    categories: ["compliance", "brochure"],
    size: "360 KB",
  },
  {
    slug: "risk-assessments-summary",
    title: "Risk Assessments Summary",
    description: "A summary of the risk assessments carried out for vape waste collection and transport.",
    categories: ["compliance"],
    size: "250 KB",
  },
  {
    slug: "gdpr-data-protection-policy",
    title: "GDPR & Data Protection Policy",
    description: "How VORA handles customer and partner data in line with UK GDPR.",
    categories: ["compliance"],
    size: "270 KB",
  },
  {
    slug: "insurance-certificate",
    title: "Insurance Certificate",
    description: "Certificate of insurance covering VORA's collection and transport operations.",
    categories: ["compliance", "brochure"],
    size: "330 KB",
  },
];

export function getDownloadsByCategory(category: DownloadCategory) {
  return downloads.filter((d) => d.categories.includes(category));
}
