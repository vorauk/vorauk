"use client";

import { motion } from "framer-motion";
import { JourneyIcon } from "@/components/graphics/JourneyIcons";
import type { JourneyStage } from "@/lib/data/journey";
import { cn } from "@/lib/utils";

export function JourneyStageCard({
  stage,
  align,
}: {
  stage: JourneyStage;
  align: "left" | "right";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "relative rounded-3xl border border-navy-100 bg-white p-7 shadow-xl shadow-navy-900/5 md:p-8",
        align === "right" && "md:text-right",
      )}
    >
      <div
        className={cn(
          "flex items-start gap-5",
          align === "right" && "md:flex-row-reverse",
        )}
      >
        <JourneyIcon icon={stage.icon} className="flex-none" />
        <div className="flex-1 pt-1">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-green-600">
            {stage.stageLabel}
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-navy-900">
            {stage.title}
          </p>
        </div>
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-navy-500">
        {stage.description}
      </p>

      <div
        className={cn(
          "mt-6 flex flex-wrap gap-2",
          align === "right" && "md:justify-end",
        )}
      >
        {stage.badges.map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-green-200 bg-green-50 px-3.5 py-1.5 text-xs font-semibold text-green-700"
          >
            {badge}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
