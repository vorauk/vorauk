"use client";

import { motion } from "framer-motion";
import {
  MonitorIcon,
  TruckIcon,
  DocumentIcon,
  ChartIcon,
  CalendarIcon,
  CameraIcon,
} from "@/components/graphics/IconSet";
import { cn } from "@/lib/utils";

const sidebarIcons = [MonitorIcon, TruckIcon, CalendarIcon, DocumentIcon, CameraIcon, ChartIcon];

const rows = [
  { id: "#4821", location: "Manchester", status: "Completed" },
  { id: "#4822", location: "Leeds", status: "In transit" },
  { id: "#4823", location: "Bristol", status: "Scheduled" },
];

const statusColor: Record<string, string> = {
  Completed: "text-green-400 bg-green-400/10",
  "In transit": "text-navy-100 bg-white/10",
  Scheduled: "text-navy-200 bg-white/5",
};

export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "glass-card overflow-hidden rounded-2xl p-0 md:rounded-3xl",
        className,
      )}
    >
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-14 flex-col items-center gap-4 border-r border-white/10 py-5 sm:flex md:w-16">
          {sidebarIcons.map((Icon, i) => (
            <div
              key={i}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg",
                i === 0 ? "bg-gradient-green text-navy-950" : "text-navy-200",
              )}
            >
              <Icon className="h-4.5 w-4.5" />
            </div>
          ))}
        </div>

        <div className="flex-1 p-5 md:p-7">
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-sm font-semibold text-white">
                Collection Dashboard
              </p>
              <p className="text-xs text-navy-300">Live &middot; Updated just now</p>
            </div>
            <div className="h-8 w-8 rounded-full bg-gradient-navy" />
          </div>

          {/* Chart */}
          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-end gap-2" style={{ height: 80 }}>
              {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="flex-1 rounded-t-sm bg-gradient-green"
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-navy-300">
              Collections completed &middot; last 7 days
            </p>
          </div>

          {/* Table */}
          <div className="mt-5 space-y-2">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs"
              >
                <span className="text-navy-100">
                  {row.id} &middot; {row.location}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 font-semibold",
                    statusColor[row.status],
                  )}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          {/* Live tracking */}
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-400/20 bg-green-400/5 p-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>
            <p className="text-xs text-navy-100">
              Vehicle VR-14 en route &middot; ETA 24 mins
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
