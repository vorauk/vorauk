"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { journeyStages } from "@/lib/data/journey";
import { JourneyStageCard } from "@/components/journey/JourneyStageCard";

export function VapeJourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.3,
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Track line */}
      <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-green-100 md:left-1/2 md:-translate-x-1/2" />
      {/* Animated progress line */}
      <motion.div
        style={{ scaleY: progress }}
        className="absolute left-10 top-0 bottom-0 w-0.5 origin-top bg-gradient-green md:left-1/2 md:-translate-x-1/2"
      />

      <div className="space-y-14 md:space-y-20">
        {journeyStages.map((stage, i) => {
          const align: "left" | "right" = i % 2 === 0 ? "left" : "right";
          return (
            <div
              key={stage.id}
              className="relative grid grid-cols-1 md:grid-cols-2 md:gap-x-16"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute left-10 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-green font-display text-xs font-bold text-navy-950 shadow-md shadow-green-900/30 md:left-1/2"
              >
                {stage.number}
              </motion.div>

              {align === "left" ? (
                <>
                  <div className="pl-20 md:col-start-1 md:pl-0 md:pr-10">
                    <JourneyStageCard stage={stage} align="right" />
                  </div>
                  <div className="hidden md:col-start-2 md:block" />
                </>
              ) : (
                <>
                  <div className="hidden md:col-start-1 md:block" />
                  <div className="pl-20 md:col-start-2 md:pl-10">
                    <JourneyStageCard stage={stage} align="left" />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
