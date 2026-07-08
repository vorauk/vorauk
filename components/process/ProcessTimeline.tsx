"use client";

import { motion } from "framer-motion";
import {
  CalendarIcon,
  ClockIcon,
  TruckIcon,
  GlobeIcon,
  RecycleIcon,
  ChartIcon,
} from "@/components/graphics/IconSet";
import { cn } from "@/lib/utils";

const stages = [
  { title: "Book Collection", desc: "Submit a request via the portal, phone or account manager.", icon: CalendarIcon },
  { title: "Schedule", desc: "We confirm a scheduled or on-demand collection slot.", icon: ClockIcon },
  { title: "Collect", desc: "Our field team collects on-site with photo proof.", icon: TruckIcon },
  { title: "Transport", desc: "Secure, compliant transport with full chain of custody.", icon: GlobeIcon },
  { title: "Approved Recycling Partner", desc: "Handover to an approved recycling facility.", icon: RecycleIcon },
  { title: "Digital Reporting", desc: "Certificates and compliance reporting delivered digitally.", icon: ChartIcon },
];

export function ProcessTimeline({ condensed = false }: { condensed?: boolean }) {
  return (
    <div className="relative">
      <div
        className={cn(
          "grid grid-cols-1 gap-8 md:grid-cols-3",
          !condensed && "lg:grid-cols-6",
        )}
      >
        {stages.map((stage, i) => (
          <motion.div
            key={stage.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-green text-navy-950 shadow-lg shadow-green-900/30">
              <stage.icon className="h-7 w-7" />
              <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-navy-950 text-xs font-bold text-green-400 ring-2 ring-navy-950">
                {i + 1}
              </span>
            </div>
            <p className="mt-4 font-display text-sm font-semibold text-white">
              {stage.title}
            </p>
            {!condensed && (
              <p className="mt-2 text-xs leading-relaxed text-navy-200">
                {stage.desc}
              </p>
            )}
            {i < stages.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.2 }}
                className="absolute right-[-2.5rem] top-8 hidden h-px w-20 origin-left bg-gradient-to-r from-green-500/70 to-transparent lg:block"
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
