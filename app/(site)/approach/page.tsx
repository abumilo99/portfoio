import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { StepList } from "@/components/ui/step-list";
import { approachDeliverables, approachNotes } from "@/lib/content/about";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "A written scope, reviewable stages and plain-language communication. How an Abumilo engagement runs from discovery to continued care.",
  alternates: { canonical: "/approach" },
};

const steps = approachDeliverables.map(({ output, ...step }) => ({
  ...step,
  duration: output,
}));

export default function ApproachPage() {
  return (
    <main id="main">
      <PageHero
        label="Working approach"
        title="Six stages, each with something you can hold me to."
        standfirst="Scope is agreed in writing before work begins. Anything outside that scope is a conversation, not a surprise invoice. Communication is direct, documented and in plain language."
        meta={[
          { label: "Proposal", value: "Written, before any payment" },
          { label: "Stages", value: "Reviewable as they finish" },
          { label: "Confidentiality", value: "NDA on request" },
        ]}
      />

      <section className="section border-b border-line">
        <div className="container-editorial grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal variant="fade">
              <Eyebrow withRule>The sequence</Eyebrow>
            </Reveal>
            <MaskReveal as="h2" className="mt-6 max-w-[16ch] text-h2 text-foreground">
              From first conversation to continued care.
            </MaskReveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-prose text-copy text-muted">
                Timelines depend on scope and on how quickly decisions can be made. What does not
                change is the order, or the fact that each stage produces something reviewable.
              </p>
            </Reveal>
          </div>

          <StepList steps={steps} />
        </div>
      </section>

      <section className="section border-b border-line">
        <div className="container-editorial">
          <Reveal variant="fade">
            <Eyebrow withRule>The working relationship</Eyebrow>
          </Reveal>
          <MaskReveal as="h2" className="mt-6 max-w-[22ch] text-h2 text-foreground">
            Fewer surprises, in both directions.
          </MaskReveal>

          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {approachNotes.map((note, index) => (
              <Reveal key={note.title} delay={index * 0.05} className="group">
                <div className="relative border-t border-line pt-5">
                  <span
                    aria-hidden="true"
                    className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-hover:scale-x-100"
                  />
                  <span className="numeral text-label uppercase tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-h4 text-foreground transition-colors duration-500 group-hover:text-accent">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-copy-sm text-muted">{note.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-invert text-on-invert">
        <div className="container-editorial section">
          <Eyebrow tone="invert">A standard, not a slogan</Eyebrow>
          <MaskReveal
            as="blockquote"
            className="mt-8 max-w-[26ch] font-display text-h2 font-light leading-[1.1] text-on-invert"
          >
            “You should understand what you are paying for before the invoice arrives.”
          </MaskReveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-prose border-t border-invert-line pt-6 text-copy text-on-invert-muted">
              That is not a promise of unlimited explanation. It is a commitment to written
              scope, written change requests and plain-language summaries, so a technical
              conversation does not become a negotiation about trust.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent-invert transition-colors duration-300 hover:text-on-invert"
            >
              See the services{" "}
              <span aria-hidden="true" className="link-arrow">
                →
              </span>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent-invert transition-colors duration-300 hover:text-on-invert"
            >
              About the practice{" "}
              <span aria-hidden="true" className="link-arrow">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <ClosingCta
        label="Begin"
        title="The first step is a written objective, not a deposit."
        copy="Send a short description of the business and the problem. If the fit is right, the next thing you receive is a proposal."
      />
    </main>
  );
}
