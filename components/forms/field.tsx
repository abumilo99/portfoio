import { cn } from "@/lib/utils";

export const controlClass =
  "w-full appearance-none rounded-none border-0 border-b border-line bg-transparent px-0 py-3 font-sans text-copy text-foreground transition-colors duration-300 placeholder:text-faint hover:border-line-strong focus:border-accent focus:outline-none focus:ring-0";

export function Field({
  id,
  label,
  hint,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="text-label uppercase tracking-[0.18em] text-faint"
      >
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-[0.8125rem] leading-relaxed text-faint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SelectWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-faint"
      >
        &darr;
      </span>
    </div>
  );
}
