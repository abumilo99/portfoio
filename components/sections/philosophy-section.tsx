import Link from "next/link";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";

export function PhilosophySection() {
  return (
    <section className="bg-invert py-section text-on-invert">
      <div className="container-editorial">
        <Reveal variant="fade">
          <p className="text-label uppercase tracking-[0.18em] text-on-invert-muted">
            Security &amp; performance
          </p>
        </Reveal>
        <MaskReveal as="h2" className="mt-6 max-w-[22ch] text-h2 text-on-invert">
          Trust is a technical property.
        </MaskReveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div className="border-t border-invert-line pt-6">
              <h3 className="font-display text-h3 text-on-invert">Security</h3>
              <p className="mt-4 text-copy text-on-invert-muted">
                Assessments are authorised and scoped in writing before anything is tested. The
                output is a set of findings you can act on, ranked by what actually matters,
                followed by remediation guidance rather than a thirty-page export nobody reads.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border-t border-invert-line pt-6">
              <h3 className="font-display text-h3 text-on-invert">Performance</h3>
              <p className="mt-4 text-copy text-on-invert-muted">
                Weight is a design decision. Pages are built to be fast by default, then measured,
                not decorated with effects and excused afterwards. Speed is part of how a brand
                feels.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 border-t border-invert-line pt-6">
            <p className="max-w-prose text-[0.8125rem] leading-relaxed text-on-invert-muted">
              No website can be guaranteed completely secure. What can be guaranteed is a clear
              process, honest findings and a written scope, and the discipline to say so.
            </p>
            <Link
              href="/services/security"
              className="mt-5 inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent-invert transition-colors duration-300 hover:text-on-invert"
            >
              How a security review works{" "}
              <span aria-hidden="true" className="link-arrow">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
