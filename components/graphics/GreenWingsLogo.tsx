import Image from "next/image";
import { cn } from "@/lib/utils";

interface GreenWingsLogoProps {
  className?: string;
}

export function GreenWingsLogo({ className }: GreenWingsLogoProps) {
  return (
    <div
      className={cn(
        "inline-flex w-fit items-center rounded-xl bg-white px-4 py-2 shadow-lg",
        className,
      )}
    >
      <div className="relative h-10 w-24">
        <Image
          src="/images/green-wings-logo.png"
          alt="Green Wings Retail Project"
          fill
          className="object-contain object-left"
        />
      </div>
    </div>
  );
}
