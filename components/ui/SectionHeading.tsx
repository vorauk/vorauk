import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-green-500">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl",
          light ? "text-navy-950" : "text-white",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            light ? "text-navy-600" : "text-navy-100",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
