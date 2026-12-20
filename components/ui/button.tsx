import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  variant?: "solid" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
  withArrow?: boolean;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

const base =
  "group relative inline-flex items-center justify-center gap-3 whitespace-nowrap font-sans uppercase transition-colors duration-500 ease-editorial focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-40";

const variants = {
  solid:
    "overflow-hidden bg-accent text-[color:var(--accent-contrast)] hover:bg-accent-hover before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:-translate-x-[140%] before:skew-x-[-18deg] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-[900ms] before:ease-editorial group-hover:before:translate-x-[280%]",
  outline:
    "border border-line-strong text-foreground hover:border-accent hover:text-accent",
  text: "px-0 text-accent hover:text-foreground",
} as const;

const sizes = {
  sm: "px-5 py-3 text-[0.6875rem] tracking-[0.18em]",
  md: "px-7 py-4 text-[0.75rem] tracking-[0.16em]",
  lg: "px-9 py-[1.1rem] text-[0.8125rem] tracking-[0.16em]",
} as const;

const textSizes = {
  sm: "text-[0.6875rem] tracking-[0.18em]",
  md: "text-[0.75rem] tracking-[0.16em]",
  lg: "text-[0.8125rem] tracking-[0.16em]",
} as const;

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="relative z-10 inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-1"
    >
      &rarr;
    </span>
  );
}

export function Button({
  variant = "solid",
  size = "md",
  className,
  children,
  withArrow = false,
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
}: Props) {
  const classes = cn(
    base,
    variants[variant],
    variant === "text" ? textSizes[size] : sizes[size],
    className,
  );

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {withArrow ? <Arrow /> : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
