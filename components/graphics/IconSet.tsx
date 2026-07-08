import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function TruckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M1.5 6.75h12v9h-12z" />
      <path d="M13.5 10.5h4.06a1.5 1.5 0 0 1 1.19.585l2.44 3.165h.31v3H19.5" />
      <path d="M1.5 15.75h1.5" />
      <circle cx="6" cy="17.25" r="1.75" />
      <circle cx="17" cy="17.25" r="1.75" />
    </svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2.75 5 5.5v5.25c0 4.6 2.98 8.63 7 9.75 4.02-1.12 7-5.15 7-9.75V5.5z" />
      <path d="m9 12 2 2 4-4.25" />
    </svg>
  );
}

export function DocumentIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 2.75h7.44L18.5 8v12.5a.75.75 0 0 1-.75.75H6.5a.75.75 0 0 1-.75-.75V3.5a.75.75 0 0 1 .75-.75Z" />
      <path d="M13.5 2.75V8h5" />
      <path d="M8.5 12.5h7M8.5 15.5h7M8.5 18.5h4" />
    </svg>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8.25A1.25 1.25 0 0 1 4.25 7h2.1l1-1.75h5.3l1 1.75h2.1A1.25 1.25 0 0 1 17 8.25v9.5A1.25 1.25 0 0 1 15.75 19H4.25A1.25 1.25 0 0 1 3 17.75Z" />
      <circle cx="10" cy="12.5" r="3.25" />
      <path d="M21 9v8" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21.25s-6.75-6.02-6.75-11.25a6.75 6.75 0 0 1 13.5 0c0 5.23-6.75 11.25-6.75 11.25Z" />
      <circle cx="12" cy="10" r="2.25" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.25" y="4.75" width="17.5" height="16" rx="1.5" />
      <path d="M3.25 9.75h17.5M8 2.75v4M16 2.75v4" />
    </svg>
  );
}

export function ChartIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20V9M11 20V4M18 20v-6.5" />
      <path d="M2.5 20h19" />
    </svg>
  );
}

export function RecycleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m9.5 3.75-3.4 5.9M13.6 4.4l3.4 5.9-2.3 1.35M18.9 15.6l-3.4 1.95.4 2.65M5.4 17.55h5.5l-1.35 2.4M4.3 12.75 2 16.7l2.35 1.35" />
    </svg>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 21.25V4.75a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16.5" />
      <path d="M17.5 10.75h2a1 1 0 0 1 1 1v9.5" />
      <path d="M2.5 21.25h19" />
      <path d="M7.75 7.75h1.5M7.75 11.75h1.5M7.75 15.75h1.5M11.75 7.75h1.5M11.75 11.75h1.5M11.75 15.75h1.5" />
    </svg>
  );
}

export function StorefrontIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.25 8.5 4.5 3.75h15l1.25 4.75" />
      <path d="M3.25 8.5a2 2 0 0 0 4 .3 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4-.3" />
      <path d="M4.5 9v11.25h15V9" />
      <path d="M9.75 20.25v-5.5h4.5v5.5" />
    </svg>
  );
}

export function MonitorIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="2.75" y="4.25" width="18.5" height="12.5" rx="1.25" />
      <path d="M8 20.25h8M12 16.75v3.5" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m5 8 7 8 7-8" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4 12.5 5.5 5.5L20 6.5" />
    </svg>
  );
}

export function DroneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9.5 10.5 4 5M14.5 10.5 20 5M9.5 13.5 4 19M14.5 13.5 20 19" />
      <circle cx="4" cy="5" r="1.85" />
      <circle cx="20" cy="5" r="1.85" />
      <circle cx="4" cy="19" r="1.85" />
      <circle cx="20" cy="19" r="1.85" />
    </svg>
  );
}

export function WarehouseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.5 10.5 12 3.25l9.5 7.25" />
      <path d="M4 9.5v11.5h16V9.5" />
      <path d="M9.5 21V13.5h5V21" />
      <path d="M4 21h16" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M2.75 12h18.5M12 2.75c2.6 2.5 4 5.75 4 9.25s-1.4 6.75-4 9.25c-2.6-2.5-4-5.75-4-9.25s1.4-6.75 4-9.25Z" />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5v11.5M7.5 11l4.5 4.5L16.5 11" />
      <path d="M4.5 17.5v2a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2" />
    </svg>
  );
}
