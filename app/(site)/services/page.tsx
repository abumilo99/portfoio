import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { serviceDetails } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Bespoke website design and build, ongoing maintenance, and authorised security review for people and businesses that value reliability.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        label="Services"
        title="Three disciplines. One accountable professional."
        standfirst="Most studios hand you to a project manager after launch. The relationship continues here, because a website is infrastructure, not a delivery."
        meta={[
          { label: "Engagement", value: "Project or monthly retainer" },
          { label: "Scope", value: "Agreed in writing, before work" },
          { label: "Based", value: "Nigeria · working internationally" },
        ]}
      />

      <section className="section">
        <div className="container-editorial">
          <div className="border-t border-line">
            {serviceDetails.map((service) => (
              <Reveal key={service.slug}>
                <article className="group relative grid gap-8 border-b border-line py-12 lg:grid-cols-[5rem_1.1fr_1fr] lg:gap-12 lg:py-16">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-hover:scale-x-100"
                  />
                  <div className="flex items-baseline gap-4 lg:block">
                    <span className="numeral font-display text-h3 text-accent transition-transform duration-500 ease-editorial group-hover:translate-x-1 lg:inline-block">
                      {service.index}
                    </span>
                    <span className="text-label uppercase tracking-[0.18em] text-faint lg:mt-3 lg:block">
                      {service.title === "Design & Build"
                        ? "Build"
                        : service.title === "Maintain"
                          ? "Care"
                          : "Review"}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-h2 text-foreground transition-colors duration-500 group-hover:text-accent">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-prose text-body-lg font-light text-muted">
                      {service.headline}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
                    >
                      Explore {service.navLabel.toLowerCase()}{" "}
                      <span aria-hidden="true" className="link-arrow">
                        →
                      </span>
                    </Link>
                  </div>

                  <div>
                    <p className="max-w-prose text-copy-sm text-muted">{service.standfirst}</p>
                    <ul className="mt-6 space-y-2 border-t border-line pt-5">
                      {service.includes.slice(0, 3).map((item) => (
                        <li key={item.title} className="text-copy-sm text-faint">
                          {item.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 max-w-prose text-copy-sm text-faint">
            Every engagement begins with a written scope: what is included, what is not, what it
            costs and when it will be finished. No open-ended arrangements.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-invert text-on-invert">
        <div className="container-editorial section">
          <Eyebrow tone="invert">Combined engagements</Eyebrow>
          <MaskReveal as="h2" className="mt-6 max-w-[24ch] text-h2 text-on-invert">
            Build it once, then keep it worth having.
          </MaskReveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-prose text-copy text-on-invert-muted">
              Most clients start with a design and build, then continue on a care plan. Security
              review can sit alongside either: a single assessment, or a periodic check as the
              site changes.
            </p>
          </Reveal>
          <Reveal delay={0.14} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href="/services/design"
              className="inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent-invert transition-colors duration-300 hover:text-on-invert"
            >
              Commission a build{" "}
              <span aria-hidden="true" className="link-arrow">
                →
              </span>
            </Link>
            <Link
              href="/services/maintenance"
              className="inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent-invert transition-colors duration-300 hover:text-on-invert"
            >
              Discuss a care plan{" "}
              <span aria-hidden="true" className="link-arrow">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <ClosingCta
        label="Not sure which you need?"
        title="Describe the problem, not the service."
        copy="You do not need to know whether this is a build, a rescue or a review. Explain what is not working and I will tell you what I would do, including if the answer is nothing."
      />
    </main>
  );
}
