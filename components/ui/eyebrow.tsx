import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  withRule = false,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  withRule?: boolean;
  tone?: "default" | "invert";
}) {
  return (
    <span className={cn("inline-flex items-center gap-4", className)}>
      {withRule ? (
        <span
          aria-hidden="true"
          className={cn(
            "eyebrow-rule h-px w-8",
            tone === "invert" ? "bg-[color:var(--accent-invert-faint)]" : "bg-accent-faint",
          )}
        />
      ) : null}
      <span
        className={cn(
          "text-label font-sans uppercase tracking-[0.18em]",
          tone === "invert" ? "text-accent-invert" : "text-accent",
        )}
      >
        {children}
      </span>
    </span>
  );
}
