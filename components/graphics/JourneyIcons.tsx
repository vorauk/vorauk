import type { JourneyIconKey } from "@/lib/data/journey";
import { cn } from "@/lib/utils";

const backdropGradients: Record<string, [string, string]> = {
  collection: ["#e8f7e0", "#c9edb8"],
  processing: ["#e3f4fb", "#c3e6f5"],
  export: ["#fdf3df", "#f8e2ae"],
  regulatory: ["#e8f7e0", "#c9edb8"],
  logistics: ["#e3f4fb", "#c3e6f5"],
  recycling: ["#e8f7e0", "#c9edb8"],
  reuse: ["#fdf3df", "#f8e2ae"],
  check: ["#e8f7e0", "#c9edb8"],
};

function Backdrop({ id, children }: { id: string; children: React.ReactNode }) {
  const [from, to] = backdropGradients[id] ?? backdropGradients.collection;
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full">
      <defs>
        <radialGradient id={`bg-${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </radialGradient>
        <filter id={`shadow-${id}`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f2536" floodOpacity="0.18" />
        </filter>
      </defs>
      <circle cx="60" cy="60" r="56" fill={`url(#bg-${id})`} filter={`url(#shadow-${id})`} />
      {children}
    </svg>
  );
}

function CollectionIcon() {
  return (
    <Backdrop id="collection">
      <rect x="42" y="52" width="36" height="42" rx="6" fill="#5da432" />
      <rect x="46" y="44" width="28" height="10" rx="4" fill="#3a7a1f" />
      <rect x="50" y="34" width="20" height="10" rx="3" fill="#8fd95f" />
      <path d="M50 66h20M50 76h20M50 86h14" stroke="#eafbe0" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="86" cy="40" r="12" fill="#0f2536" />
      <path d="M81 40.5 85 44.5 92 35.5" stroke="#8fd95f" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Backdrop>
  );
}

function ProcessingIcon() {
  return (
    <Backdrop id="processing">
      <path d="M28 58 60 34 92 58" fill="none" stroke="#2c7fb0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="34" y="58" width="52" height="34" rx="6" fill="#1c6591" />
      <rect x="40" y="66" width="14" height="10" rx="2" fill="#bfe4f7" />
      <rect x="58" y="66" width="14" height="10" rx="2" fill="#bfe4f7" />
      <rect x="40" y="80" width="32" height="6" rx="3" fill="#bfe4f7" />
      <circle cx="86" cy="82" r="10" fill="#0f2536" />
      <path d="M82 78h8M82 82h8M82 86h5" stroke="#7fd0f2" strokeWidth="2" strokeLinecap="round" />
    </Backdrop>
  );
}

function ExportIcon() {
  return (
    <Backdrop id="export">
      <rect x="32" y="46" width="56" height="44" rx="6" fill="#c99a2e" />
      <path d="M32 60h56M60 46v44" stroke="#8a6a1e" strokeWidth="3" />
      <rect x="66" y="66" width="16" height="16" rx="2" fill="#fff6e0" />
      <rect x="70" y="70" width="3" height="3" fill="#8a6a1e" />
      <rect x="76" y="70" width="3" height="3" fill="#8a6a1e" />
      <rect x="70" y="76" width="3" height="3" fill="#8a6a1e" />
      <rect x="76" y="76" width="3" height="3" fill="#8a6a1e" />
      <rect x="38" y="66" width="20" height="7" rx="2" fill="#fff6e0" />
      <rect x="38" y="76" width="20" height="7" rx="2" fill="#fff6e0" />
    </Backdrop>
  );
}

function RegulatoryIcon() {
  return (
    <Backdrop id="regulatory">
      <rect x="38" y="30" width="44" height="58" rx="6" fill="#ffffff" stroke="#5da432" strokeWidth="2" />
      <path d="M46 42h28M46 50h28M46 58h18" stroke="#a7c99a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="80" r="18" fill="#5da432" />
      <path d="M72 80 78 86 90 72" stroke="white" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Backdrop>
  );
}

function LogisticsIcon() {
  return (
    <Backdrop id="logistics">
      <path d="M24 78 Q50 50 60 78 T96 78" fill="none" stroke="#2c7fb0" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
      <rect x="30" y="66" width="34" height="20" rx="4" fill="#1c6591" />
      <path d="M64 72h14l8 8v6h-22z" fill="#2c7fb0" />
      <circle cx="42" cy="88" r="6" fill="#0f2536" />
      <circle cx="76" cy="88" r="6" fill="#0f2536" />
      <circle cx="90" cy="40" r="10" fill="#c94f4f" />
      <path d="M90 34v8l5 3" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </Backdrop>
  );
}

function RecyclingIcon() {
  return (
    <Backdrop id="recycling">
      <rect x="30" y="56" width="60" height="34" rx="6" fill="#3a7a1f" />
      <rect x="38" y="40" width="14" height="18" rx="3" fill="#5da432" />
      <rect x="58" y="34" width="14" height="24" rx="3" fill="#5da432" />
      <circle cx="46" cy="74" r="7" fill="#eafbe0" />
      <circle cx="66" cy="74" r="7" fill="#eafbe0" />
      <circle cx="46" cy="74" r="2.5" fill="#3a7a1f" />
      <circle cx="66" cy="74" r="2.5" fill="#3a7a1f" />
      <rect x="76" y="66" width="10" height="14" rx="2" fill="#eafbe0" />
    </Backdrop>
  );
}

function ReuseIcon() {
  return (
    <Backdrop id="reuse">
      <path
        d="M60 34a26 26 0 0 1 22 38"
        fill="none"
        stroke="#5da432"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M82 66 88 78 74 78Z" fill="#5da432" />
      <path
        d="M60 86a26 26 0 0 1-22-38"
        fill="none"
        stroke="#c99a2e"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M38 54 32 42 46 42Z" fill="#c99a2e" />
      <rect x="50" y="52" width="20" height="16" rx="3" fill="#0f2536" />
      <circle cx="60" cy="60" r="4" fill="#8fd95f" />
    </Backdrop>
  );
}

function CheckIcon2() {
  return (
    <Backdrop id="check">
      <circle cx="60" cy="60" r="30" fill="#5da432" />
      <path d="M46 60 56 70 76 48" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Backdrop>
  );
}

const iconMap: Record<JourneyIconKey | "check", () => React.ReactElement> = {
  collection: CollectionIcon,
  processing: ProcessingIcon,
  export: ExportIcon,
  regulatory: RegulatoryIcon,
  logistics: LogisticsIcon,
  recycling: RecyclingIcon,
  reuse: ReuseIcon,
  check: CheckIcon2,
};

export function JourneyIcon({
  icon,
  className,
}: {
  icon: JourneyIconKey | "check";
  className?: string;
}) {
  const Component = iconMap[icon];
  return <div className={cn("h-20 w-20", className)}>{Component()}</div>;
}
