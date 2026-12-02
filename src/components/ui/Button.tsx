import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold" | "onDark";

interface BaseProps {
  children: ReactNode;
  className?: string;
  variant?: Variant;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-charcoal text-ivory hover:bg-charcoal-soft border border-transparent",
  secondary:
    "bg-transparent text-charcoal border border-charcoal/25 hover:border-charcoal/50 hover:bg-charcoal/[0.03]",
  ghost: "bg-transparent text-charcoal hover:text-gold-deep",
  gold: "bg-gold-deep text-ivory hover:bg-gold border border-transparent",
  onDark:
    "bg-transparent text-ivory border border-ivory/50 hover:border-ivory hover:bg-ivory/10",
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, className, variant = "primary" } = props;
  const classes = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 focus-ring disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes} target={props.target} rel={props.rel}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...rest } = props as ButtonAsButton;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
