import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  light?: boolean;
  as?: "div" | "article";
}

export function GlassCard({
  children,
  className,
  light = false,
  as: Component = "div",
}: GlassCardProps) {
  return (
    <Component
      className={cn(
        light ? "glass-card-light" : "glass-card",
        "rounded-2xl p-6 md:p-8",
        className,
      )}
    >
      {children}
    </Component>
  );
}
