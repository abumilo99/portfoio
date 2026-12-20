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
        "group relative grid gap-4 border-t border-line py-9 md:grid-cols-[7rem_1fr] md:gap-12 md:py-11",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-hover:scale-x-100"
      />
      <span
        aria-hidden="true"
        className="font-display text-numeral numeral leading-none text-accent-faint transition-colors duration-500 group-hover:text-accent"
      >
        {number}
      </span>
      <div>
        <h3 className="text-h4 text-foreground transition-transform duration-500 ease-editorial group-hover:translate-x-1.5">
          {title}
        </h3>
        <p className="mt-3 max-w-prose text-copy text-muted">{children}</p>
      </div>
    </div>
  );
}
