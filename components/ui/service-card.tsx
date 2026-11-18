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
        "flex h-full flex-col border-t border-line pt-8",
        className,
      )}
    >
      <div className="flex items-baseline justify-between">
        <span aria-hidden="true" className="font-display text-numeral numeral text-accent-faint">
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
            <span aria-hidden="true" className="mt-[0.55em] h-px w-4 shrink-0 bg-accent-faint" />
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
