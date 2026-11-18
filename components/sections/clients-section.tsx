import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { clientCategories } from "@/lib/content/home";

export function ClientsSection() {
  return (
    <section className="section border-b border-line">
      <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow withRule>Who this is for</Eyebrow>
          <h2 className="mt-6 text-h2 text-foreground">
            Built for people whose reputation arrives before they do.
          </h2>
          <p className="mt-6 max-w-prose text-copy text-muted">
            These are the contexts the practice is built for — not a list of past clients. Real
            engagements are shown below; everything else is a statement of intent.
          </p>
        </div>

        <Reveal>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {clientCategories.map((client) => (
              <li key={client.title} className="border-t border-line pt-5">
                <h3 className="font-display text-h4 text-foreground">{client.title}</h3>
                <p className="mt-2 text-copy-sm text-muted">{client.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
