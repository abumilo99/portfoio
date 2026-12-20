import { cn } from "@/lib/utils";
import { Button } from "./button";

type Props = {
  index: string;
  title: string;
  headline: string;
  copy: string;
  deliverables: readonly string[];
  href: string;
  ctaLabel?: string;
  className?: string;
};

export function ServiceCard({
  index,
  title,
  headline,
  copy,
  deliverables,
  href,
  ctaLabel,
  className,
}: Props) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col border-t border-line pt-8 transition-transform duration-500 ease-editorial hover:-translate-y-1",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-hover:scale-x-100"
      />

      <div className="flex items-baseline justify-between">
        <span
          aria-hidden="true"
          className="font-display text-numeral numeral text-accent-faint transition-colors duration-500 group-hover:text-accent"
        >
          {index}
        </span>
        <span className="text-label uppercase tracking-[0.18em] text-faint">Service</span>
      </div>

      <h3 className="mt-6 text-h3 text-foreground">{title}</h3>
      <p className="mt-3 font-display text-h4 italic text-accent">{headline}</p>
      <p className="mt-5 text-copy text-muted">{copy}</p>

      <ul className="mt-6 space-y-2">
        {deliverables.map((item) => (
          <li key={item} className="flex gap-3 text-copy-sm text-muted">
            <span
              aria-hidden="true"
              className="mt-[0.55em] h-px w-4 shrink-0 bg-accent-faint transition-all duration-500 ease-editorial group-hover:w-7 group-hover:bg-accent"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <Button href={href} variant="text" size="sm" withArrow>
          {ctaLabel ?? `Explore ${title.toLowerCase()}`}
        </Button>
      </div>
    </article>
  );
}
