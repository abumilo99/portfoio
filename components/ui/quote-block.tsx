import { cn } from "@/lib/utils";

/**
 * Consent is enforced here, not left to editorial discipline: a testimonial
 * without written consent cannot render, even if it exists in the CMS.
 */
export function QuoteBlock({
  quote,
  name,
  role,
  consent,
  className,
}: {
  quote: string;
  name: string;
  role?: string;
  consent: boolean;
  className?: string;
}) {
  if (!consent) return null;

  return (
    <figure className={cn("border-t border-line pt-10", className)}>
      <blockquote className="font-display text-h3 font-light italic leading-[1.35] text-foreground">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 text-label uppercase tracking-[0.18em] text-faint">
        {name}
        {role ? <span className="text-muted"> · {role}</span> : null}
      </figcaption>
    </figure>
  );
}
