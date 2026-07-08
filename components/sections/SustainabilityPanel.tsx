"use client";

import { motion } from "framer-motion";
import { sustainabilityStats } from "@/lib/data/journey";
import { JourneyIcon } from "@/components/graphics/JourneyIcons";

export function SustainabilityPanel() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-green-100 bg-gradient-to-br from-green-50 via-white to-green-50 px-6 py-16 md:px-16 md:py-20">
      <motion.div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-200/40 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-green-300/30 blur-3xl"
        animate={{ x: [0, -25, 0], y: [0, -15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-green-600"
        >
          The Bigger Picture
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 font-display text-3xl font-semibold text-navy-900 md:text-5xl"
        >
          Creating a Circular Future for Disposable Vapes
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-navy-500"
        >
          Every vape collected through our network follows a fully traceable
          journey — from collection in the UK to specialist recycling in
          Denmark — helping recover valuable materials, reduce waste and
          support a more sustainable circular economy.
        </motion.p>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {sustainabilityStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col items-center rounded-2xl border border-green-100 bg-white/80 p-6 text-center shadow-lg shadow-green-900/5 backdrop-blur"
          >
            <JourneyIcon icon={stat.icon} className="h-14 w-14" />
            <p className="mt-4 font-display text-xl font-bold text-navy-900">
              {stat.value}
            </p>
            <p className="mt-1 text-xs leading-snug text-navy-500">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
