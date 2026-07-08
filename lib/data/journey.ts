export type JourneyIconKey =
  | "collection"
  | "processing"
  | "export"
  | "regulatory"
  | "logistics"
  | "recycling"
  | "reuse";

export interface JourneyStage {
  number: number;
  id: string;
  stageLabel: string;
  title: string;
  description: string;
  badges: string[];
  icon: JourneyIconKey;
}

export const journeyStages: JourneyStage[] = [
  {
    number: 1,
    id: "collection",
    stageLabel: "Stage 1 — Collection",
    title: "Nationwide Collection",
    description:
      "Used disposable vapes are collected from businesses across the UK through retail take-back schemes, business-to-business collections and scheduled nationwide collection services.",
    badges: ["Licensed Collection", "Nationwide Coverage", "Scheduled Collections"],
    icon: "collection",
  },
  {
    number: 2,
    id: "processing",
    stageLabel: "Stage 2 — UK Processing Centre",
    title: "Sorting & Quality Control",
    description:
      "All collected vapes arrive at our UK processing facility where every shipment is checked, categorised, sorted, filtered and prepared for export.",
    badges: ["Secure Storage", "Fully Tracked", "Material Separation"],
    icon: "processing",
  },
  {
    number: 3,
    id: "export",
    stageLabel: "Stage 3 — Export Preparation",
    title: "Compliant Export Packaging",
    description:
      "Before export, vapes are carefully packed into compliant transport packaging that meets international transport requirements. Every shipment is documented and prepared for regulatory approval before leaving the UK.",
    badges: ["Compliant Packaging", "Export Documentation", "Traceable Shipments"],
    icon: "export",
  },
  {
    number: 4,
    id: "regulatory",
    stageLabel: "Stage 4 — Regulatory Notification",
    title: "Approved Before Every Shipment",
    description:
      "Prior to export, each shipment follows the required notification process and receives the necessary approvals before international transport begins.",
    badges: ["Regulatory Approval", "Documented Process", "Fully Traceable"],
    icon: "regulatory",
  },
  {
    number: 5,
    id: "logistics",
    stageLabel: "Stage 5 — Certified European Logistics",
    title: "Secure International Transport",
    description:
      "Following approval, our specialist logistics partners transport the shipment using certified transport routes across Europe. Every shipment remains fully tracked throughout its journey until it reaches our recycling facility in Denmark.",
    badges: ["Certified Logistics", "Live Tracking", "European Transport"],
    icon: "logistics",
  },
  {
    number: 6,
    id: "recycling",
    stageLabel: "Stage 6 — Recycling Facility",
    title: "Advanced Material Recovery",
    description:
      "At our recycling partner's specialist facility in Denmark, each vape is dismantled using advanced recycling processes.",
    badges: ["Specialist Facility", "Advanced Recycling", "Sustainable Processing"],
    icon: "recycling",
  },
  {
    number: 7,
    id: "reuse",
    stageLabel: "Stage 7 — New Life for Materials",
    title: "Giving Materials a Second Life",
    description:
      "Recovered materials are separated into individual resource streams. Precious metals are extracted for reuse within manufacturing supply chains, while plastics are processed and repurposed into durable new products including plastic pallets, industrial crates, storage containers and other recycled plastic products.",
    badges: ["Circular Economy", "Precious Metal Recovery", "Plastic Repurposing"],
    icon: "reuse",
  },
];

export interface SustainabilityStat {
  label: string;
  value: string;
  icon: JourneyIconKey | "check";
}

export const sustainabilityStats: SustainabilityStat[] = [
  { label: "Fully Traceable Process", value: "100%", icon: "check" },
  { label: "Nationwide UK Collections", value: "4/4", icon: "collection" },
  { label: "Specialist European Recycling Partner", value: "1", icon: "recycling" },
  { label: "Precious Metals Recovered", value: "Recovered", icon: "reuse" },
  { label: "Plastic Repurposed into New Products", value: "Repurposed", icon: "export" },
];
