"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ShieldCheckIcon, GlobeIcon, MonitorIcon } from "@/components/graphics/IconSet";

const blobs = [
  { className: "left-[-10%] top-[10%] h-96 w-96 bg-green-500/30", x: [0, 40, -20, 0], y: [0, -30, 20, 0], duration: 22 },
  { className: "right-[-15%] top-[-5%] h-[28rem] w-[28rem] bg-navy-500/50", x: [0, -30, 20, 0], y: [0, 40, -10, 0], duration: 26 },
  { className: "bottom-[-15%] left-[25%] h-96 w-96 bg-green-400/20", x: [0, 25, -35, 0], y: [0, -20, 30, 0], duration: 30 },
];

export function GradientHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-20" />
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute rounded-full blur-[90px] ${b.className}`}
          animate={{ x: b.x, y: b.y, scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="bg-noise absolute inset-0" />

      <div className="container-section relative grid min-h-[92vh] grid-cols-1 items-center gap-16 py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-green-400"
          >
            Nationwide &middot; Specialist &middot; Compliant
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-white md:text-7xl"
          >
            The UK&apos;s Specialist{" "}
            <span className="text-gradient-green">Vape Collection</span>{" "}
            &amp; Compliance Partner
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-100 md:text-xl"
          >
            Nationwide collections, complete compliance, reverse logistics and
            fully traceable reporting for retailers, producers, wholesalers and
            environmental companies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="/contact" variant="primary" withArrow>
              Book a Collection
            </Button>
            <Button href="/environmental-partnerships" variant="secondary">
              Partner With VORA
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 flex flex-wrap gap-8 border-t border-white/10 pt-8"
          >
            <div className="flex items-center gap-3">
              <GlobeIcon className="h-6 w-6 text-green-400" />
              <span className="text-sm text-navy-100">
                England, Scotland, Wales &amp; NI
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheckIcon className="h-6 w-6 text-green-400" />
              <span className="text-sm text-navy-100">Fully licensed &amp; compliant</span>
            </div>
            <div className="flex items-center gap-3">
              <MonitorIcon className="h-6 w-6 text-green-400" />
              <span className="text-sm text-navy-100">Live digital reporting</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50"
          >
            <Image
              src="/images/vora-warehouse.png"
              alt="Inside a VORA nationwide processing depot"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/10 to-transparent" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/70 px-3.5 py-1.5 backdrop-blur">
              <ShieldCheckIcon className="h-4 w-4 text-green-400" />
              <span className="text-xs font-semibold text-white">
                Licensed &amp; Operational
              </span>
            </div>
            <p className="absolute bottom-5 right-5 font-display text-sm font-semibold text-white">
              Our UK Processing Depot
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-8 -left-8 aspect-video w-3/5 overflow-hidden rounded-2xl border-4 border-navy-950 shadow-2xl shadow-black/50 sm:-left-10"
          >
            <Image
              src="/images/vora-fleet-van.png"
              alt="A VORA liveried collection vehicle"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
            <p className="absolute bottom-2 left-3 font-display text-xs font-semibold text-white">
              Our Fleet
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
