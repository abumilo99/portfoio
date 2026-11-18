import { Eyebrow } from "@/components/ui/eyebrow";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

export function LegalBody({ sections }: { sections: readonly LegalSection[] }) {
  return (
    <section className="section">
      <div className="container-editorial grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow withRule>On this page</Eyebrow>
          <ol className="mt-6 space-y-3">
            {sections.map((section, index) => (
              <li key={section.id} className="flex gap-4">
                <span className="numeral text-label uppercase tracking-[0.18em] text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <a
                  href={`#${section.id}`}
                  className="text-copy-sm text-muted transition-colors duration-300 hover:text-accent"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="border-t border-line pt-6">
              <h2 className="font-display text-h3 text-foreground">{section.title}</h2>

              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-prose text-copy text-muted">
                  {paragraph}
                </p>
              ))}

              {section.bullets?.length ? (
                <ul className="mt-4 max-w-prose space-y-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-copy-sm text-muted">
                      <span aria-hidden="true" className="mt-[0.55em] h-px w-3 shrink-0 bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
