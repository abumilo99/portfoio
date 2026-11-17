import { cn } from "@/lib/utils";

export function Divider({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  if (!label) {
    return <div aria-hidden="true" className={cn("h-px w-full bg-line", className)} />;
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="text-label uppercase tracking-[0.18em] text-faint">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </div>
  );
}
