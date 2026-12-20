import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { StepList } from "@/components/ui/step-list";
import { approach } from "@/lib/content/home";

export function ApproachSection() {
  return (
    <section id="approach" className="section border-b border-line">
      <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal variant="fade">
            <Eyebrow withRule>Working approach</Eyebrow>
          </Reveal>
          <MaskReveal as="h2" className="mt-6 text-h2 text-foreground">
            Six stages, each with something you can hold me to.
          </MaskReveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-prose text-copy text-muted">
              Scope is agreed in writing before work begins. Anything outside that scope is a
              conversation, not a surprise invoice. Communication is direct, documented and in
              plain language.
            </p>
            <ul className="mt-8 space-y-2 text-copy-sm text-faint">
              <li>Confidentiality and NDA available on request.</li>
              <li>Client information is never shared or resold.</li>
              <li>Work is delivered with documentation, not dependency.</li>
            </ul>

            <Link
              href="/approach"
              className="mt-8 inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
            >
              Read the full approach{" "}
              <span aria-hidden="true" className="link-arrow">
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <StepList steps={approach} />
      </div>
    </section>
  );
}
