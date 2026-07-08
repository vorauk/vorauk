import { CheckIcon, CloseIcon } from "@/components/graphics/IconSet";
import { cn } from "@/lib/utils";

interface ComparisonCardProps {
  title: string;
  points: string[];
  variant: "traditional" | "vora";
}

export function ComparisonCard({ title, points, variant }: ComparisonCardProps) {
  const isVora = variant === "vora";
  return (
    <div
      className={cn(
        "rounded-2xl p-8",
        isVora
          ? "glass-card border-green-400/30"
          : "border border-white/10 bg-white/[0.02]",
      )}
    >
      <p
        className={cn(
          "font-display text-xl font-semibold",
          isVora ? "text-gradient-green" : "text-navy-300",
        )}
      >
        {title}
      </p>
      <ul className="mt-6 space-y-4">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full",
                isVora ? "bg-green-400/20 text-green-400" : "bg-white/5 text-navy-400",
              )}
            >
              {isVora ? (
                <CheckIcon className="h-3.5 w-3.5" />
              ) : (
                <CloseIcon className="h-3.5 w-3.5" />
              )}
            </span>
            <span className={cn("text-sm", isVora ? "text-navy-100" : "text-navy-300")}>
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
