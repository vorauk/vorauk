"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Hotspot {
  id: string;
  name: string;
  left: string;
  top: string;
  width: string;
  height: string;
}

const hotspots: Hotspot[] = [
  { id: "scotland", name: "Scotland", left: "30%", top: "7%", width: "42%", height: "34%" },
  { id: "northern-ireland", name: "Northern Ireland", left: "24%", top: "42%", width: "15%", height: "15%" },
  { id: "wales", name: "Wales", left: "39%", top: "58%", width: "13%", height: "20%" },
  { id: "england", name: "England", left: "47%", top: "42%", width: "34%", height: "48%" },
];

interface CityPin {
  name: string;
  left: string;
  top: string;
}

const cities: CityPin[] = [
  { name: "Glasgow", left: "43%", top: "34%" },
  { name: "Belfast", left: "33%", top: "46%" },
  { name: "Manchester", left: "52%", top: "63%" },
  { name: "Birmingham", left: "54%", top: "68%" },
  { name: "London", left: "61%", top: "78%" },
  { name: "Cardiff", left: "47%", top: "74%" },
];

export function UKCoverageMap({ className }: { className?: string }) {
  const [active, setActive] = useState<Hotspot | null>(null);

  return (
    <div className={cn("relative aspect-square", className)}>
      <Image
        src="/images/uk-gradient-map.png"
        alt="Map of the UK showing VORA's nationwide coverage across England, Scotland, Wales and Northern Ireland"
        fill
        className="object-contain"
      />

      {hotspots.map((h) => (
        <div
          key={h.id}
          className="absolute cursor-pointer"
          style={{ left: h.left, top: h.top, width: h.width, height: h.height }}
          onMouseEnter={() => setActive(h)}
          onMouseLeave={() => setActive(null)}
        />
      ))}

      {cities.map((city) => (
        <div
          key={city.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: city.left, top: city.top }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-300 shadow-[0_0_8px_2px_rgba(143,217,95,0.6)]" />
          </span>
        </div>
      ))}

      <div className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 rounded-full border border-white/10 bg-navy-900/90 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur">
        {active ? active.name : "Hover a region"}
      </div>
    </div>
  );
}
