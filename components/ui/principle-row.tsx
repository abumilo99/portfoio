import { cn } from "@/lib/utils";

export function PrincipleRow({
  number,
  title,
  children,
  className,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-4 border-t border-line py-9 md:grid-cols-[7rem_1fr] md:gap-12 md:py-11",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="font-display text-numeral numeral leading-none text-accent-faint"
      >
        {number}
      </span>
      <div>
        <h3 className="text-h4 text-foreground">{title}</h3>
        <p className="mt-3 max-w-prose text-copy text-muted">{children}</p>
      </div>
    </div>
  );
}
