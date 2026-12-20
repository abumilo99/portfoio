const items = [
  "Bespoke websites",
  "Web development",
  "Maintenance & care",
  "Security review",
  "Performance by default",
  "Nigeria · International",
] as const;

/**
 * A slow editorial ticker between the hero and the introduction. Decorative:
 * hidden from assistive tech because every phrase is repeated elsewhere.
 */
export function Marquee() {
  return (
    <div className="marquee bg-surface" aria-hidden="true">
      <div className="marquee__track py-4 md:py-5">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={item} className="flex items-center">
                <span className="whitespace-nowrap px-6 text-label uppercase tracking-[0.24em] text-muted md:px-8">
                  {item}
                </span>
                <span className="h-1 w-1 rotate-45 bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
