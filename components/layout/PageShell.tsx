import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PageShellProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageShell({ eyebrow, title, subtitle, children }: PageShellProps) {
  return (
    <>
      <div className="bg-gradient-mesh bg-noise border-b border-white/10">
        <div className="container-section pb-16 pt-20 md:pb-24 md:pt-28">
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </div>
      </div>
      {children}
    </>
  );
}
