import { Eyebrow } from "@/components/ui/eyebrow";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { clientCategories } from "@/lib/content/home";

export function ClientsSection() {
  return (
    <section className="section border-b border-line">
      <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal variant="fade">
            <Eyebrow withRule>Who this is for</Eyebrow>
          </Reveal>
          <MaskReveal as="h2" className="mt-6 text-h2 text-foreground">
            Built for people whose reputation arrives before they do.
          </MaskReveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-prose text-copy text-muted">
              These are the contexts the practice is built for, not a list of past clients.
              Real engagements are shown below; everything else is a statement of intent.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {clientCategories.map((client, index) => (
            <Reveal
              as="li"
              key={client.title}
              delay={index * 0.05}
              className="group relative border-t border-line pt-5"
            >
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-hover:scale-x-100"
              />
              <h3 className="font-display text-h4 text-foreground transition-colors duration-500 group-hover:text-accent">
                {client.title}
              </h3>
              <p className="mt-2 text-copy-sm text-muted">{client.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
