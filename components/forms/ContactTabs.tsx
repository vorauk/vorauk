"use client";

import { useState } from "react";
import { EnquiryForm, type EnquiryFormConfig } from "@/components/forms/EnquiryForm";
import { cn } from "@/lib/utils";

const tabs: EnquiryFormConfig[] = [
  {
    audience: "Retailers",
    extraFieldLabel: "Number of sites",
    extraFieldPlaceholder: "e.g. 12",
    messagePlaceholder: "Tell us about your stores and collection needs...",
  },
  {
    audience: "Manufacturers",
    extraFieldLabel: "Estimated monthly volume",
    extraFieldPlaceholder: "e.g. 5,000 units",
    messagePlaceholder: "Tell us about your take-back scheme or recall needs...",
  },
  {
    audience: "Environmental Companies",
    extraFieldLabel: "Current service offering",
    extraFieldPlaceholder: "e.g. General waste, WEEE, hazardous waste",
    messagePlaceholder: "Tell us about your customer base and rollout goals...",
  },
  {
    audience: "Partnership Enquiries",
    extraFieldLabel: "Partnership type",
    extraFieldPlaceholder: "e.g. White-label, referral, joint venture",
    messagePlaceholder: "Tell us more about the partnership you have in mind...",
  },
];

export function ContactTabs() {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab, i) => (
          <button
            key={tab.audience}
            onClick={() => setActive(i)}
            className={cn(
              "rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors",
              active === i
                ? "bg-gradient-green text-navy-950"
                : "border border-white/10 bg-white/5 text-navy-100 hover:text-white",
            )}
          >
            {tab.audience}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <EnquiryForm key={tabs[active].audience} config={tabs[active]} />
      </div>
    </div>
  );
}
