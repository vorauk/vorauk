import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowRightIcon } from "@/components/graphics/IconSet";
import type { IconKey } from "@/lib/data/services";
import {
  StorefrontIcon,
  BuildingIcon,
  TruckIcon,
  RecycleIcon,
  ShieldCheckIcon,
  WarehouseIcon,
} from "@/components/graphics/IconSet";

const iconMap: Record<IconKey, typeof StorefrontIcon> = {
  storefront: StorefrontIcon,
  building: BuildingIcon,
  truck: TruckIcon,
  recycle: RecycleIcon,
  shield: ShieldCheckIcon,
  warehouse: WarehouseIcon,
};

interface ServiceCardProps {
  title: string;
  summary: string;
  icon: IconKey;
  href: string;
}

export function ServiceCard({ title, summary, icon, href }: ServiceCardProps) {
  const Icon = iconMap[icon];
  return (
    <Link href={href} className="group block h-full">
      <GlassCard className="flex h-full flex-col">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-green text-navy-950">
          <Icon className="h-6 w-6" />
        </div>
        <p className="mt-5 font-display text-xl font-semibold text-white">
          {title}
        </p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-200">
          {summary}
        </p>
        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-400 transition-transform group-hover:translate-x-1">
          Learn more
          <ArrowRightIcon className="h-4 w-4" />
        </div>
      </GlassCard>
    </Link>
  );
}
