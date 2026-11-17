import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  withRule = false,
}: {
  children: React.ReactNode;
  className?: string;
  withRule?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-4", className)}>
      {withRule ? (
        <span aria-hidden="true" className="h-px w-8 bg-accent-faint" />
      ) : null}
      <span className="text-label font-sans uppercase tracking-[0.18em] text-accent">
        {children}
      </span>
    </span>
  );
}
