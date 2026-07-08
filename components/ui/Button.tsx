import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/graphics/IconSet";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-green text-navy-950 hover:brightness-110 hover:-translate-y-0.5 shadow-lg shadow-green-900/30",
  secondary:
    "glass-card text-white hover:border-green-400/50",
  ghost:
    "text-white/80 hover:text-white underline-offset-4 hover:underline",
};

interface BaseProps {
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsLink = BaseProps &
  ComponentPropsWithoutRef<typeof Link> & { href: string };
type ButtonAsButton = BaseProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    variant = "primary",
    withArrow = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-semibold tracking-wide transition-all duration-300",
    variantClasses[variant],
    className,
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest as ComponentPropsWithoutRef<
      typeof Link
    >;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
        {withArrow && <ArrowRightIcon className="h-4 w-4" />}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
      {withArrow && <ArrowRightIcon className="h-4 w-4" />}
    </button>
  );
}
