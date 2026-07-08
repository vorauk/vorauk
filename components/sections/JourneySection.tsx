"use client";

import { motion } from "framer-motion";
import { VapeJourneyTimeline } from "@/components/journey/VapeJourneyTimeline";
import { SustainabilityPanel } from "@/components/sections/SustainabilityPanel";

export function JourneySection() {
  return (
    <section id="journey" className="relative overflow-hidden bg-white py-20 md:py-28 scroll-mt-20 md:scroll-mt-32">
      {/* Subtle green gradient wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(118,192,67,0.08),transparent_60%),radial-gradient(ellipse_at_bottom,_rgba(118,192,67,0.06),transparent_55%)]" />

      <div className="container-section relative">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-green-600"
          >
            From Collection To Circular Economy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-semibold text-navy-900 md:text-6xl"
          >
            The Journey of Every Vape
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-navy-500"
          >
            From the moment a disposable vape is collected to the moment its
            materials are given a second life — a fully traceable journey
            across the UK and Europe.
          </motion.p>
        </div>

        <div className="mx-auto mt-20 max-w-4xl md:mt-28">
          <VapeJourneyTimeline />
        </div>

        <div className="mx-auto mt-20 max-w-6xl md:mt-28">
          <SustainabilityPanel />
        </div>
      </div>
    </section>
  );
}
